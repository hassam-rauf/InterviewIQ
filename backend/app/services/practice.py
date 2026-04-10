import hashlib
import logging
from datetime import date

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.database import AIDomainContent, User, UserStreak
from app.services.content import get_questions
from app.services.grading import grade_mcq

logger = logging.getLogger(__name__)

# Map user fields to relevant pre-stored domain IDs
FIELD_DOMAIN_MAP: dict[str, list[str]] = {
    "frontend development": ["html", "css", "javascript", "react", "typescript"],
    "backend development": ["javascript", "typescript", "system-design"],
    "full stack": ["html", "css", "javascript", "react", "typescript", "system-design"],
    "data science": ["javascript", "typescript"],  # limited pre-stored overlap
}

# Map user fields to AI domain keywords for fetching cached AI content
FIELD_AI_DOMAINS: dict[str, list[str]] = {
    "frontend development": ["html", "css", "javascript", "react", "typescript"],
    "backend development": ["node.js", "python", "sql & databases", "devops & ci/cd"],
    "full stack": ["node.js", "python", "sql & databases"],
    "data science": ["python", "data science", "machine learning", "sql & databases"],
    "mechanical engineering": ["thermodynamics", "fluid mechanics", "machine design", "manufacturing", "materials science"],
    "electrical engineering": ["circuits", "signals", "power systems", "electronics"],
    "civil engineering": ["structures", "materials", "surveying", "geotechnical"],
    "commerce & finance": ["accounting", "financial analysis", "economics", "banking & markets"],
    "medicine": ["clinical knowledge", "pharmacology", "diagnostics", "medical ethics"],
    "law": ["constitutional law", "contract law", "criminal law", "legal ethics"],
    "business & mba": ["business strategy", "marketing", "operations", "leadership"],
    "education": ["pedagogy", "curriculum design", "classroom management"],
    "design & ux": ["ui principles", "user research", "accessibility", "prototyping"],
}

FREE_DAILY_LIMIT = 5


def _get_daily_seed(user_id: int, today: date) -> int:
    raw = f"{user_id}-{today.isoformat()}"
    return int(hashlib.md5(raw.encode()).hexdigest(), 16)


async def get_daily_challenge(db: AsyncSession, user_id: int) -> dict:
    today = date.today()

    # Check if already completed today
    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()
    already_completed = streak is not None and streak.last_active_date == today

    # Get user info
    user_result = await db.execute(select(User).where(User.id == user_id))
    user = user_result.scalar_one_or_none()
    user_field = (user.field or "").lower() if user else ""

    # 1) Collect questions from pre-stored domains relevant to user's field
    all_questions: list[dict] = []
    pre_stored_domains = FIELD_DOMAIN_MAP.get(user_field, [])
    for domain_id in pre_stored_domains:
        qs = get_questions(domain_id)
        if qs:
            all_questions.extend(qs)

    # 2) Also pull from AI-cached content matching user's field
    #    Check both the field name itself AND its sub-domain keys
    ai_domain_keys = FIELD_AI_DOMAINS.get(user_field, [])
    ai_lookup_keys = [user_field] + ai_domain_keys if user_field else ai_domain_keys
    for ai_key in ai_lookup_keys:
        cache_key = ai_key.strip().lower()
        ai_result = await db.execute(
            select(AIDomainContent).where(AIDomainContent.domain_name == cache_key)
        )
        cached = ai_result.scalar_one_or_none()
        if cached and cached.questions:
            questions_list = cached.questions if isinstance(cached.questions, list) else []
            for q in questions_list:
                # Normalize AI-generated questions to match pre-stored format
                all_questions.append({
                    "id": q.get("id", f"ai-{cache_key}-{len(all_questions)}"),
                    "text": q.get("text", ""),
                    "options": q.get("options", []),
                    "correct_answer": q.get("correct_answer", 0),
                    "explanation": q.get("explanation", ""),
                    "difficulty": q.get("difficulty", "medium"),
                    "sub_skill": q.get("sub_skill", ai_key.title()),
                })

    # 3) If no questions found yet (non-tech field, no cached AI content),
    #    try to generate AI content for the user's field on the fly.
    if not all_questions and user_field:
        try:
            from app.services.ai import generate_domain_content

            # Generate content for the user's field directly
            gen_keys = [user_field] if user_field else ai_domain_keys[:2]
            for ai_key in gen_keys[:1]:  # limit to 1 to keep response fast
                cache_key = ai_key.strip().lower()
                content = await generate_domain_content(ai_key)
                questions_list = content.get("questions", [])
                if questions_list:
                    # Cache in DB for future use
                    new_cache = AIDomainContent(
                        domain_name=cache_key,
                        concepts=content.get("concepts", []),
                        questions=questions_list,
                    )
                    db.add(new_cache)
                    await db.commit()
                    await db.refresh(new_cache)

                    for q in questions_list:
                        all_questions.append({
                            "id": q.get("id", f"ai-{cache_key}-{len(all_questions)}"),
                            "text": q.get("text", ""),
                            "options": q.get("options", []),
                            "correct_answer": q.get("correct_answer", 0),
                            "explanation": q.get("explanation", ""),
                            "difficulty": q.get("difficulty", "medium"),
                            "sub_skill": q.get("sub_skill", ai_key.title()),
                        })
        except Exception as e:
            logger.warning("AI content generation failed for practice: %s", e)

    if not all_questions:
        return {
            "date": today,
            "questions": [],
            "already_completed": already_completed,
        }

    # Deterministic daily selection based on user + date
    seed = _get_daily_seed(user_id, today)
    count = FREE_DAILY_LIMIT
    indices = []
    for i in range(count):
        idx = (seed + i * 7919) % len(all_questions)
        while idx in indices and len(indices) < len(all_questions):
            idx = (idx + 1) % len(all_questions)
        indices.append(idx)

    selected = [all_questions[i] for i in indices[:count]]

    # Cache AI question answers for grading later
    for q in selected:
        qid = q.get("id", "")
        if qid.startswith("ai-"):
            _daily_ai_answer_cache[qid] = {
                "correct_answer": q.get("correct_answer"),
                "explanation": q.get("explanation", ""),
            }

    return {
        "date": today,
        "questions": selected,
        "already_completed": already_completed,
    }


async def submit_daily(db: AsyncSession, user_id: int, answers: list[dict]) -> dict:
    today = date.today()
    results = []
    correct_count = 0

    for ans in answers:
        question_id = ans["question_id"]
        selected = ans["selected_answer"]

        # Find the question in content
        correct_answer = _find_correct_answer(question_id)
        if correct_answer is not None:
            graded = grade_mcq(selected, correct_answer)
            is_correct = graded["correct"]
        else:
            is_correct = False

        if is_correct:
            correct_count += 1

        results.append({
            "question_id": question_id,
            "correct": is_correct,
            "correct_answer": correct_answer or 0,
            "explanation": _find_explanation(question_id),
        })

    # Update streak
    streak = await _update_daily_streak(db, user_id, today)

    return {
        "correct_count": correct_count,
        "total": len(answers),
        "results": results,
        "streak": {
            "current": streak.current_streak,
            "longest": streak.longest_streak,
        },
    }


def _find_correct_answer(question_id: str) -> int | None:
    from app.services.content import get_questions

    # Check pre-stored domains
    for domain_id in ["javascript", "html", "css", "react", "typescript", "system-design", "behavioral"]:
        qs = get_questions(domain_id)
        if qs:
            for q in qs:
                if q.get("id") == question_id:
                    return q.get("correct_answer")

    # Check AI-generated question IDs (stored in _daily_ai_cache during selection)
    if question_id in _daily_ai_answer_cache:
        return _daily_ai_answer_cache[question_id].get("correct_answer")

    return None


def _find_explanation(question_id: str) -> str:
    from app.services.content import get_questions

    # Check pre-stored domains
    for domain_id in ["javascript", "html", "css", "react", "typescript", "system-design", "behavioral"]:
        qs = get_questions(domain_id)
        if qs:
            for q in qs:
                if q.get("id") == question_id:
                    return q.get("explanation", "")

    # Check AI-generated questions cache
    if question_id in _daily_ai_answer_cache:
        return _daily_ai_answer_cache[question_id].get("explanation", "")

    return ""


# In-memory cache for AI question answers used in daily practice grading
_daily_ai_answer_cache: dict[str, dict] = {}


async def _update_daily_streak(db: AsyncSession, user_id: int, today: date) -> UserStreak:
    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()

    if not streak:
        streak = UserStreak(
            user_id=user_id,
            current_streak=1,
            longest_streak=1,
            last_active_date=today,
        )
        db.add(streak)
        await db.commit()
        await db.refresh(streak)
        return streak

    if streak.last_active_date == today:
        return streak

    if streak.last_active_date and (today - streak.last_active_date).days == 1:
        streak.current_streak += 1
    else:
        streak.current_streak = 1

    streak.longest_streak = max(streak.longest_streak, streak.current_streak)
    streak.last_active_date = today
    await db.commit()
    await db.refresh(streak)
    return streak
