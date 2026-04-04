"""
Phase 2 Premium Routes — LLM-powered features.

IMPORTANT: This is the ONLY router file that calls LLM APIs.
All LLM code is isolated here and in services/premium.py.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.middleware.premium_gate import require_premium
from app.models.database import Interview, InterviewAnswer, User, UserSkill
from app.services.premium import evaluate_answer, generate_learning_path

router = APIRouter(prefix="/premium", tags=["Premium"])


# ── Request/Response Models ──


class EvaluateAnswerRequest(BaseModel):
    question_text: str = Field(min_length=1)
    answer_text: str = Field(min_length=1)
    domain: str = Field(default="general")
    difficulty: str = Field(default="medium")
    interview_id: int | None = None


class EvaluateAnswerResponse(BaseModel):
    score: int
    strengths: list[str]
    improvements: list[str]
    missing_concepts: list[str]
    ideal_answer: str
    assessment: str
    cost: dict


# ── Endpoints ──


@router.post(
    "/evaluate-answer",
    response_model=EvaluateAnswerResponse,
    summary="LLM-graded assessment of a free-form interview answer",
)
async def premium_evaluate_answer(
    body: EvaluateAnswerRequest,
    current_user: User = Depends(require_premium(min_tier="pro")),
):
    try:
        result = await evaluate_answer(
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
            detail=f"LLM service unavailable: {e}",
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="LLM evaluation failed. Please try again later.",
        )


@router.get(
    "/learning-path/{user_id}",
    summary="LLM-generated personalized learning path based on user progress",
)
async def premium_learning_path(
    user_id: int,
    current_user: User = Depends(require_premium(min_tier="pro")),
    db: AsyncSession = Depends(get_db),
):
    # Verify user is accessing their own data
    if current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only access your own learning path.",
        )

    # Fetch user's skills
    result = await db.execute(
        select(UserSkill).where(UserSkill.user_id == user_id)
    )
    skills = [
        {
            "skill_name": s.skill_name,
            "score": s.score,
            "interviews_count": s.interviews_count,
        }
        for s in result.scalars().all()
    ]

    # Fetch recent interview history
    result = await db.execute(
        select(Interview)
        .where(Interview.user_id == user_id, Interview.status == "completed")
        .order_by(Interview.completed_at.desc())
        .limit(10)
    )
    history = [
        {
            "domain": i.domain,
            "score": i.score,
            "question_count": i.question_count,
            "mode": i.mode,
            "completed_at": str(i.completed_at) if i.completed_at else None,
        }
        for i in result.scalars().all()
    ]

    try:
        path = await generate_learning_path(
            user_id=user_id,
            skills=skills,
            interview_history=history,
            user_field=current_user.field,
            user_goal=current_user.goal,
        )
        return path
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"LLM service unavailable: {e}",
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Learning path generation failed. Please try again later.",
        )
