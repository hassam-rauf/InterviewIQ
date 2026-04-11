"""
Phase 3 AI Routes — OpenAI-powered conversational interview engine.

These routes power the web app's AI features:
- POST /ai/chat       — Conversational interview turn
- POST /ai/evaluate   — Standalone answer evaluation
- GET  /ai/next-steps — Personalized dashboard recommendations
"""

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.models.database import AIDomainContent, Interview, InterviewAnswer, User, UserResume, UserSkill
from app.services.ai import analyze_career_switch, chat_interview, evaluate_single_answer, generate_domain_content, generate_next_steps, validate_domain

router = APIRouter(prefix="/ai", tags=["AI"])


# ── Request/Response Models ──


class ChatMessage(BaseModel):
    role: str = Field(description="'user' or 'assistant'")
    content: str


class AIChatRequest(BaseModel):
    interview_id: int
    conversation_history: list[ChatMessage] = Field(default_factory=list)
    user_answer: str | None = Field(
        default=None, description="The user's latest answer. None for the opening question."
    )


class AIChatResponse(BaseModel):
    message: str
    question: str | None = None
    evaluation: dict | None = None
    sub_skill: str | None = None
    difficulty_assessment: str | None = None
    interview_id: int


class AIEvaluateRequest(BaseModel):
    question_text: str = Field(min_length=1)
    answer_text: str = Field(min_length=1)
    domain: str = Field(default="general")
    difficulty: str = Field(default="medium")


class AINextStepsResponse(BaseModel):
    readiness_score: int = 0
    readiness_label: str = "getting started"
    focus_area: str = ""
    reason: str = ""
    actions: list[dict] = []
    strengths: list[str] = []
    weaknesses: list[str] = []
    motivational_message: str = ""


class AICareerAnalysisRequest(BaseModel):
    target_role: str = Field(min_length=1)


class ValidateDomainRequest(BaseModel):
    query: str = Field(min_length=2, max_length=200)


# ── Endpoints ──


@router.post(
    "/validate-domain",
    summary="Validate if a search query is a legitimate professional/academic field",
)
async def ai_validate_domain(
    body: ValidateDomainRequest,
    current_user: User = Depends(get_current_user),
):
    try:
        result = await validate_domain(body.query)
        return result
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"AI service unavailable: {e}",
        )


@router.get(
    "/domain-content/{domain_name}",
    summary="Get AI-generated concepts + quiz for any domain (cached after first generation)",
)
async def ai_domain_content(
    domain_name: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Normalize domain name for cache lookup
    cache_key = domain_name.strip().lower()

    # Check cache first
    result = await db.execute(
        select(AIDomainContent).where(AIDomainContent.domain_name == cache_key)
    )
    cached = result.scalar_one_or_none()

    if cached:
        return {
            "domain_name": domain_name,
            "concepts": cached.concepts,
            "questions": cached.questions,
            "cached": True,
            "generated_at": cached.generated_at.isoformat(),
        }

    # Not cached — generate via AI
    try:
        content = await generate_domain_content(domain_name)
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"AI service unavailable: {e}",
        )

    concepts = content.get("concepts", [])
    questions = content.get("questions", [])

    if not concepts and not questions:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="AI failed to generate content. Try again.",
        )

    # Store in cache
    new_cache = AIDomainContent(
        domain_name=cache_key,
        concepts=concepts,
        questions=questions,
    )
    db.add(new_cache)
    await db.commit()
    await db.refresh(new_cache)

    return {
        "domain_name": domain_name,
        "concepts": concepts,
        "questions": questions,
        "cached": False,
        "generated_at": new_cache.generated_at.isoformat(),
    }


@router.post(
    "/chat",
    summary="Conversational interview turn — send history, get AI's next response",
)
async def ai_chat(
    body: AIChatRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Fetch the interview
    result = await db.execute(
        select(Interview).where(Interview.id == body.interview_id)
    )
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not your interview")
    if interview.status != "active":
        raise HTTPException(status_code=400, detail="Interview is not active")

    # Build conversation history for OpenAI
    history = [{"role": m.role, "content": m.content} for m in body.conversation_history]

    # If user sent a new answer, append it
    if body.user_answer:
        history.append({"role": "user", "content": body.user_answer})

    # Fetch resume skills if interview is resume-based
    resume_skills = None
    if interview.resume_based:
        res = await db.execute(
            select(UserResume).where(UserResume.user_id == current_user.id)
        )
        resume = res.scalar_one_or_none()
        if resume and resume.parsed_skills:
            resume_skills = resume.parsed_skills if isinstance(resume.parsed_skills, list) else []

    try:
        ai_response = await chat_interview(
            user_id=current_user.id,
            interview_id=interview.id,
            domain=interview.domain,
            mode=interview.mode,
            personality=interview.personality or "technical",
            difficulty=interview.difficulty_level,
            conversation_history=history,
            user_field=current_user.field,
            user_level=current_user.level,
            resume_skills=resume_skills,
            company=interview.company,
            feedback_enabled=interview.feedback_enabled,
        )

        # If there's an evaluation with a score, store the answer in the DB
        evaluation = ai_response.get("evaluation", {})
        score = evaluation.get("score") if evaluation else None

        if body.user_answer and score is not None:
            # Count existing answers to determine question number
            ans_count = await db.execute(
                select(InterviewAnswer)
                .where(InterviewAnswer.interview_id == interview.id)
            )
            question_number = len(ans_count.scalars().all()) + 1

            # Get the previous question from history
            prev_question = ""
            for msg in reversed(history[:-1]):  # skip the user's answer we just added
                if msg["role"] == "assistant":
                    prev_question = msg["content"][:500]
                    break

            answer = InterviewAnswer(
                interview_id=interview.id,
                question_number=question_number,
                question_text=prev_question or ai_response.get("question", ""),
                answer_text=body.user_answer,
                score=score,
                score_source="ai",
                feedback={
                    "strengths": evaluation.get("strengths", []),
                    "improvements": evaluation.get("improvements", []),
                    "missing_concepts": evaluation.get("missing_concepts", []),
                    "ideal_answer": evaluation.get("ideal_answer"),
                },
                difficulty_at_time=interview.difficulty_level,
                sub_skill=ai_response.get("sub_skill"),
            )
            db.add(answer)

            # Update interview difficulty based on AI assessment
            diff_assessment = ai_response.get("difficulty_assessment", "").lower()
            if diff_assessment in ("easy", "medium", "hard"):
                # If candidate is doing well, increase difficulty
                if score and score >= 75 and interview.difficulty_level != "hard":
                    level_up = {"easy": "medium", "medium": "hard"}
                    interview.difficulty_level = level_up.get(interview.difficulty_level, interview.difficulty_level)
                elif score and score < 40 and interview.difficulty_level != "easy":
                    level_down = {"hard": "medium", "medium": "easy"}
                    interview.difficulty_level = level_down.get(interview.difficulty_level, interview.difficulty_level)

            await db.commit()

        return {
            "message": ai_response.get("message", ""),
            "question": ai_response.get("question"),
            "evaluation": evaluation if interview.feedback_enabled else None,
            "sub_skill": ai_response.get("sub_skill"),
            "difficulty_assessment": interview.difficulty_level,
            "interview_id": interview.id,
        }

    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"AI service unavailable: {e}",
        )


@router.post(
    "/evaluate",
    summary="Standalone answer evaluation — quick feedback on any answer",
)
async def ai_evaluate(
    body: AIEvaluateRequest,
    current_user: User = Depends(get_current_user),
):
    try:
        result = await evaluate_single_answer(
            user_id=current_user.id,
            question_text=body.question_text,
            answer_text=body.answer_text,
            domain=body.domain,
            difficulty=body.difficulty,
        )
        return result
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"AI service unavailable: {e}",
        )


@router.get(
    "/next-steps",
    summary="Personalized next-steps recommendations for the dashboard",
)
async def ai_next_steps(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Fetch skills
    result = await db.execute(
        select(UserSkill).where(UserSkill.user_id == current_user.id)
    )
    skills = [
        {"skill_name": s.skill_name, "score": s.score, "interviews_count": s.interviews_count}
        for s in result.scalars().all()
    ]

    # Fetch recent interviews
    result = await db.execute(
        select(Interview)
        .where(Interview.user_id == current_user.id, Interview.status == "completed")
        .order_by(Interview.completed_at.desc())
        .limit(10)
    )
    history = [
        {"domain": i.domain, "score": i.score, "mode": i.mode}
        for i in result.scalars().all()
    ]

    try:
        steps = await generate_next_steps(
            user_id=current_user.id,
            skills=skills,
            interview_history=history,
            user_field=current_user.field,
            user_goal=current_user.goal,
            target_role=current_user.target_role,
        )
        return steps
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"AI service unavailable: {e}",
        )


@router.post(
    "/career-analysis",
    summary="Analyze resume against target role for career switch users",
)
async def ai_career_analysis(
    body: AICareerAnalysisRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Fetch user's resume
    result = await db.execute(
        select(UserResume).where(UserResume.user_id == current_user.id)
    )
    resume = result.scalar_one_or_none()
    if not resume:
        raise HTTPException(status_code=404, detail="No resume found — upload your resume first")

    try:
        analysis = await analyze_career_switch(
            user_id=current_user.id,
            current_field=current_user.field or "Not specified",
            target_role=body.target_role,
            skills=resume.parsed_skills if isinstance(resume.parsed_skills, list) else [],
            experience=resume.parsed_experience if isinstance(resume.parsed_experience, list) else [],
            education=resume.parsed_education if isinstance(resume.parsed_education, list) else [],
            projects=resume.parsed_projects if isinstance(resume.parsed_projects, list) else [],
        )
        return analysis
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"AI service unavailable: {e}",
        )
