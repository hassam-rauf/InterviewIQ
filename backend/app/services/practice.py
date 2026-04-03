import hashlib
from datetime import date

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.database import User, UserStreak
from app.services.content import get_questions
from app.services.grading import grade_mcq


def _get_daily_seed(user_id: int, today: date) -> int:
    raw = f"{user_id}-{today.isoformat()}"
    return int(hashlib.md5(raw.encode()).hexdigest(), 16)


async def get_daily_challenge(db: AsyncSession, user_id: int) -> dict:
    today = date.today()

    # Check if already completed today
    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()
    already_completed = streak is not None and streak.last_active_date == today

    # Get user's domain preference
    user_result = await db.execute(select(User).where(User.id == user_id))
    user = user_result.scalar_one_or_none()

    # Collect questions from free domains
    all_questions: list[dict] = []
    for domain_id in ["javascript", "html", "css"]:
        qs = get_questions(domain_id)
        if qs:
            all_questions.extend(qs)

    if not all_questions:
        return {
            "date": today,
            "questions": [],
            "already_completed": already_completed,
        }

    # Deterministic daily selection based on user + date
    seed = _get_daily_seed(user_id, today)
    indices = []
    for i in range(3):
        idx = (seed + i * 7919) % len(all_questions)
        while idx in indices and len(indices) < len(all_questions):
            idx = (idx + 1) % len(all_questions)
        indices.append(idx)

    selected = [all_questions[i] for i in indices[:3]]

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

    for domain_id in ["javascript", "html", "css", "react", "typescript", "system-design", "behavioral"]:
        qs = get_questions(domain_id)
        if qs:
            for q in qs:
                if q.get("id") == question_id:
                    return q.get("correct_answer")
    return None


def _find_explanation(question_id: str) -> str:
    from app.services.content import get_questions

    for domain_id in ["javascript", "html", "css", "react", "typescript", "system-design", "behavioral"]:
        qs = get_questions(domain_id)
        if qs:
            for q in qs:
                if q.get("id") == question_id:
                    return q.get("explanation", "")
    return ""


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
