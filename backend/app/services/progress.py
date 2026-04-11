from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.database import (
    Achievement,
    Interview,
    InterviewAnswer,
    User,
    UserSkill,
    UserStreak,
)


async def get_overall_progress(db: AsyncSession, user_id: int) -> dict:
    streak_result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = streak_result.scalar_one_or_none()

    total_result = await db.execute(
        select(func.count()).where(Interview.user_id == user_id)
    )
    total_interviews = total_result.scalar() or 0

    completed_result = await db.execute(
        select(func.count()).where(Interview.user_id == user_id, Interview.status == "completed")
    )
    completed_interviews = completed_result.scalar() or 0

    avg_result = await db.execute(
        select(func.avg(Interview.score)).where(
            Interview.user_id == user_id, Interview.status == "completed", Interview.score.isnot(None)
        )
    )
    average_score = round(avg_result.scalar() or 0, 1)

    answer_count = await db.execute(
        select(func.count())
        .select_from(InterviewAnswer)
        .join(Interview)
        .where(Interview.user_id == user_id)
    )
    total_answers = answer_count.scalar() or 0

    badge_count = await db.execute(
        select(func.count()).where(Achievement.user_id == user_id)
    )
    badges_earned = badge_count.scalar() or 0

    return {
        "user_id": user_id,
        "current_streak": streak.current_streak if streak else 0,
        "longest_streak": streak.longest_streak if streak else 0,
        "total_interviews": total_interviews,
        "completed_interviews": completed_interviews,
        "average_score": average_score,
        "total_answers": total_answers,
        "badges_earned": badges_earned,
    }


async def get_skill_radar(db: AsyncSession, user_id: int) -> dict:
    result = await db.execute(
        select(UserSkill).where(UserSkill.user_id == user_id).order_by(UserSkill.skill_name)
    )
    skills = result.scalars().all()

    return {
        "user_id": user_id,
        "skills": [
            {
                "skill_name": s.skill_name,
                "score": s.score,
                "interviews_count": s.interviews_count,
                "last_updated": s.last_updated,
            }
            for s in skills
        ],
    }


async def get_history(
    db: AsyncSession, user_id: int,
    page: int = 1, page_size: int = 20,
    domain: str | None = None, mode: str | None = None,
    sort_by: str = "started_at", order: str = "desc",
) -> dict:
    query = select(Interview).where(Interview.user_id == user_id)

    if domain:
        query = query.where(Interview.domain == domain)
    if mode:
        query = query.where(Interview.mode == mode)

    # Sort
    sort_col = getattr(Interview, sort_by, Interview.started_at)
    query = query.order_by(sort_col.desc() if order == "desc" else sort_col.asc())

    # Count
    count_query = select(func.count()).where(Interview.user_id == user_id)
    if domain:
        count_query = count_query.where(Interview.domain == domain)
    if mode:
        count_query = count_query.where(Interview.mode == mode)
    total_result = await db.execute(count_query)
    total = total_result.scalar() or 0

    # Paginate
    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size)
    result = await db.execute(query)
    interviews = result.scalars().all()

    total_pages = (total + page_size - 1) // page_size if total > 0 else 0

    return {
        "interviews": interviews,
        "pagination": {
            "page": page,
            "page_size": page_size,
            "total": total,
            "total_pages": total_pages,
        },
    }


async def get_achievements(db: AsyncSession, user_id: int) -> list:
    result = await db.execute(
        select(Achievement).where(Achievement.user_id == user_id).order_by(Achievement.earned_at.desc())
    )
    return result.scalars().all()


async def calculate_readiness(db: AsyncSession, user_id: int) -> dict:
    user_result = await db.execute(select(User).where(User.id == user_id))
    user = user_result.scalar_one_or_none()

    progress = await get_overall_progress(db, user_id)

    # Readiness formula: weighted combination
    interview_factor = min(progress["completed_interviews"] / 10, 1.0) * 30  # max 30 points
    score_factor = (progress["average_score"] / 100) * 40  # max 40 points
    streak_factor = min(progress["current_streak"] / 7, 1.0) * 15  # max 15 points
    badge_factor = min(progress["badges_earned"] / 5, 1.0) * 15  # max 15 points

    readiness = round(interview_factor + score_factor + streak_factor + badge_factor)
    readiness = max(0, min(100, readiness))

    recommendations = []
    if progress["completed_interviews"] < 5:
        recommendations.append("Complete more practice interviews to build confidence")
    if progress["average_score"] < 60:
        recommendations.append("Focus on improving answer quality in weak areas")
    if progress["current_streak"] < 3:
        recommendations.append("Build a daily practice streak for consistent improvement")
    if not recommendations:
        recommendations.append("You're on track! Keep up the great work.")

    return {
        "user_id": user_id,
        "readiness_score": readiness,
        "goal": user.goal if user else None,
        "recommendations": recommendations,
    }


async def get_next_steps(db: AsyncSession, user_id: int) -> dict:
    # Find weakest skill
    skill_result = await db.execute(
        select(UserSkill)
        .where(UserSkill.user_id == user_id)
        .order_by(UserSkill.score.asc())
        .limit(1)
    )
    weakest = skill_result.scalar_one_or_none()

    if weakest:
        focus_area = weakest.skill_name
        reason = f"Low score ({weakest.score}%) across {weakest.interviews_count} assessment(s)"
        actions = [
            f"Review {focus_area} concepts",
            f"Take a quiz focused on {focus_area}",
            f"Do a mock interview targeting {focus_area}",
        ]
        estimated = f"Expected +15% after focused practice"
    else:
        focus_area = "General Practice"
        reason = "No assessment data yet — start practicing to identify focus areas"
        actions = [
            "Complete your first mock interview",
            "Try the daily practice challenge",
            "Browse concepts in your domain of interest",
        ]
        estimated = "Complete 2-3 interviews to get personalized recommendations"

    return {
        "user_id": user_id,
        "focus_area": focus_area,
        "reason": reason,
        "actions": actions,
        "estimated_improvement": estimated,
    }
