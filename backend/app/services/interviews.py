from datetime import datetime, timedelta, timezone

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.database import (
    Achievement,
    Interview,
    InterviewAnswer,
    LeaderboardScore,
    User,
    UserSkill,
    UserStreak,
)

INACTIVITY_THRESHOLD = timedelta(hours=2)
ABANDON_WINDOW = timedelta(hours=24)

ACHIEVEMENT_CATALOG = {
    "first_interview": lambda stats: stats["total_completed"] >= 1,
    "five_interviews": lambda stats: stats["total_completed"] >= 5,
    "ten_interviews": lambda stats: stats["total_completed"] >= 10,
    "perfect_score": lambda stats: stats.get("last_score") == 100,
    "stress_survivor": lambda stats: stats.get("last_mode") == "stress" and (stats.get("last_score") or 0) > 70,
    "multi_domain": lambda stats: stats["unique_domains"] >= 3,
}


async def check_active_session(db: AsyncSession, user_id: int) -> Interview | None:
    result = await db.execute(
        select(Interview).where(Interview.user_id == user_id, Interview.status == "active")
    )
    return result.scalar_one_or_none()


async def check_and_update_status(db: AsyncSession, interview: Interview) -> Interview:
    now = datetime.now(timezone.utc)

    if interview.status == "active":
        if (now - interview.last_activity_at.replace(tzinfo=timezone.utc if interview.last_activity_at.tzinfo is None else interview.last_activity_at.tzinfo)) > INACTIVITY_THRESHOLD:
            interview.status = "abandoned"
            interview.abandoned_at = now
            await db.commit()
            await db.refresh(interview)

    elif interview.status == "abandoned" and interview.abandoned_at:
        abandoned_at = interview.abandoned_at.replace(tzinfo=timezone.utc if interview.abandoned_at.tzinfo is None else interview.abandoned_at.tzinfo)
        if (now - abandoned_at) > ABANDON_WINDOW:
            interview.status = "closed"
            await db.commit()
            await db.refresh(interview)

    return interview


async def create_session(
    db: AsyncSession, user_id: int, domain: str, mode: str,
    company: str | None, personality: str | None, goal_type: str,
    feedback_enabled: bool, resume_based: bool, difficulty_level: str,
) -> Interview:
    interview = Interview(
        user_id=user_id,
        domain=domain,
        mode=mode,
        company=company,
        personality=personality,
        goal_type=goal_type,
        feedback_enabled=feedback_enabled,
        resume_based=resume_based,
        difficulty_level=difficulty_level,
    )
    db.add(interview)
    await db.commit()
    await db.refresh(interview)
    return interview


async def submit_answer(
    db: AsyncSession, interview: Interview, answer_data: dict
) -> InterviewAnswer:
    answer = InterviewAnswer(
        interview_id=interview.id,
        question_number=answer_data["question_number"],
        question_text=answer_data["question_text"],
        answer_text=answer_data["answer_text"],
        score=answer_data.get("score"),
        score_source=answer_data.get("score_source", "client"),
        feedback=answer_data.get("feedback"),
        difficulty_at_time=interview.difficulty_level,
        sub_skill=answer_data.get("sub_skill"),
        star_coverage=answer_data.get("star_coverage"),
    )
    db.add(answer)

    interview.question_count += 1
    interview.last_activity_at = datetime.now(timezone.utc)

    await db.commit()
    await db.refresh(answer)
    await db.refresh(interview)

    # Update adaptive difficulty
    await update_adaptive_difficulty(db, interview)

    return answer


async def update_adaptive_difficulty(db: AsyncSession, interview: Interview) -> None:
    result = await db.execute(
        select(InterviewAnswer)
        .where(InterviewAnswer.interview_id == interview.id)
        .order_by(InterviewAnswer.question_number.desc())
        .limit(2)
    )
    recent_answers = result.scalars().all()

    if len(recent_answers) < 2:
        return

    scores = [a.score for a in recent_answers if a.score is not None]
    if len(scores) < 2:
        return

    levels = ["easy", "medium", "hard"]
    current_idx = levels.index(interview.difficulty_level) if interview.difficulty_level in levels else 1

    if all(s > 75 for s in scores):
        new_idx = min(current_idx + 1, 2)
    elif all(s < 50 for s in scores):
        new_idx = max(current_idx - 1, 0)
    else:
        return

    if levels[new_idx] != interview.difficulty_level:
        interview.difficulty_level = levels[new_idx]
        await db.commit()


async def complete_session(db: AsyncSession, interview: Interview) -> dict:
    result = await db.execute(
        select(InterviewAnswer).where(InterviewAnswer.interview_id == interview.id)
    )
    answers = result.scalars().all()

    scores = [a.score for a in answers if a.score is not None]
    total_score = round(sum(scores) / len(scores)) if scores else 0

    strengths = []
    weaknesses = []
    for a in answers:
        if a.score is not None and a.score >= 70:
            label = a.sub_skill or f"Q{a.question_number}"
            if label not in strengths:
                strengths.append(label)
        elif a.score is not None and a.score < 50:
            label = a.sub_skill or f"Q{a.question_number}"
            if label not in weaknesses:
                weaknesses.append(label)

    interview.status = "completed"
    interview.score = total_score
    interview.completed_at = datetime.now(timezone.utc)

    # Update user skills
    await _update_user_skills(db, interview.user_id, answers)

    # Update streak
    await _update_streak(db, interview.user_id)

    # Check achievements
    new_achievements = await _check_achievements(db, interview)

    # Update leaderboard
    await _update_leaderboard(db, interview.user_id)

    await db.commit()

    return {
        "interview_id": interview.id,
        "status": "completed",
        "total_score": total_score,
        "question_count": len(answers),
        "strengths": strengths[:5],
        "weaknesses": weaknesses[:5],
        "new_achievements": new_achievements,
    }


async def get_debrief(db: AsyncSession, interview: Interview) -> dict:
    result = await db.execute(
        select(InterviewAnswer)
        .where(InterviewAnswer.interview_id == interview.id)
        .order_by(InterviewAnswer.question_number)
    )
    answers = result.scalars().all()

    scores = [a.score for a in answers if a.score is not None]
    total_score = round(sum(scores) / len(scores)) if scores else 0

    strengths = []
    weaknesses = []
    per_answer = []
    for a in answers:
        per_answer.append({
            "question_number": a.question_number,
            "question_text": a.question_text,
            "answer_text": a.answer_text,
            "score": a.score,
            "feedback": a.feedback,
            "sub_skill": a.sub_skill,
        })
        if a.score is not None and a.score >= 70:
            label = a.sub_skill or f"Q{a.question_number}"
            if label not in strengths:
                strengths.append(label)
        elif a.score is not None and a.score < 50:
            label = a.sub_skill or f"Q{a.question_number}"
            if label not in weaknesses:
                weaknesses.append(label)

    recommendations = []
    for w in weaknesses[:3]:
        recommendations.append(f"Review and practice: {w}")
    if not recommendations:
        recommendations.append("Great job! Keep practicing to maintain your skills.")

    return {
        "interview_id": interview.id,
        "domain": interview.domain,
        "mode": interview.mode,
        "total_score": total_score,
        "question_count": len(answers),
        "strengths": strengths,
        "weaknesses": weaknesses,
        "per_answer": per_answer,
        "recommendations": recommendations,
    }


async def get_replay(db: AsyncSession, interview: Interview) -> dict:
    result = await db.execute(
        select(InterviewAnswer)
        .where(InterviewAnswer.interview_id == interview.id)
        .order_by(InterviewAnswer.question_number)
    )
    answers = result.scalars().all()

    return {
        "interview_id": interview.id,
        "domain": interview.domain,
        "mode": interview.mode,
        "total_score": interview.score,
        "started_at": interview.started_at,
        "completed_at": interview.completed_at,
        "answers": [
            {
                "question_number": a.question_number,
                "question_text": a.question_text,
                "answer_text": a.answer_text,
                "score": a.score,
                "score_source": a.score_source,
                "feedback": a.feedback,
                "difficulty_at_time": a.difficulty_at_time,
                "sub_skill": a.sub_skill,
                "star_coverage": a.star_coverage,
            }
            for a in answers
        ],
    }


async def reactivate_session(db: AsyncSession, interview: Interview) -> Interview:
    interview.status = "active"
    interview.abandoned_at = None
    interview.last_activity_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(interview)
    return interview


async def _update_user_skills(db: AsyncSession, user_id: int, answers: list[InterviewAnswer]) -> None:
    for answer in answers:
        skill_name = answer.sub_skill
        if not skill_name or answer.score is None:
            continue

        result = await db.execute(
            select(UserSkill).where(UserSkill.user_id == user_id, UserSkill.skill_name == skill_name)
        )
        skill = result.scalar_one_or_none()

        if skill:
            # Running average
            total = skill.score * skill.interviews_count + answer.score
            skill.interviews_count += 1
            skill.score = round(total / skill.interviews_count)
            skill.last_updated = datetime.now(timezone.utc)
        else:
            skill = UserSkill(
                user_id=user_id,
                skill_name=skill_name,
                score=answer.score,
                interviews_count=1,
            )
            db.add(skill)


async def _update_streak(db: AsyncSession, user_id: int) -> None:
    from datetime import date

    today = date.today()

    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()

    if not streak:
        streak = UserStreak(user_id=user_id, current_streak=1, longest_streak=1, last_active_date=today)
        db.add(streak)
        return

    if streak.last_active_date == today:
        return

    if streak.last_active_date and (today - streak.last_active_date).days == 1:
        streak.current_streak += 1
    elif streak.last_active_date and (today - streak.last_active_date).days > 1:
        streak.current_streak = 1
    else:
        streak.current_streak = 1

    streak.longest_streak = max(streak.longest_streak, streak.current_streak)
    streak.last_active_date = today


async def _check_achievements(db: AsyncSession, interview: Interview) -> list[str]:
    user_id = interview.user_id
    new_badges: list[str] = []

    # Get stats
    completed_count = await db.execute(
        select(func.count()).where(Interview.user_id == user_id, Interview.status == "completed")
    )
    total_completed = completed_count.scalar() or 0

    domain_count = await db.execute(
        select(func.count(func.distinct(Interview.domain))).where(
            Interview.user_id == user_id, Interview.status == "completed"
        )
    )
    unique_domains = domain_count.scalar() or 0

    stats = {
        "total_completed": total_completed,
        "unique_domains": unique_domains,
        "last_score": interview.score,
        "last_mode": interview.mode,
    }

    # Check existing badges
    result = await db.execute(select(Achievement.badge_name).where(Achievement.user_id == user_id))
    existing_badges = {row[0] for row in result.all()}

    for badge_name, check_fn in ACHIEVEMENT_CATALOG.items():
        if badge_name not in existing_badges and check_fn(stats):
            achievement = Achievement(user_id=user_id, badge_name=badge_name)
            db.add(achievement)
            new_badges.append(badge_name)

    # Streak-based achievements
    streak_result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = streak_result.scalar_one_or_none()
    if streak:
        streak_badges = {
            "three_day_streak": 3,
            "five_day_streak": 5,
            "seven_day_streak": 7,
        }
        for badge, required_days in streak_badges.items():
            if badge not in existing_badges and streak.current_streak >= required_days:
                db.add(Achievement(user_id=user_id, badge_name=badge))
                new_badges.append(badge)

    return new_badges


async def _update_leaderboard(db: AsyncSession, user_id: int) -> None:
    from datetime import date

    today = date.today()
    # Monday of current week
    week_start = today - timedelta(days=today.weekday())

    # Get user info
    user_result = await db.execute(select(User).where(User.id == user_id))
    user = user_result.scalar_one_or_none()
    if not user:
        return

    # Calculate totals
    completed = await db.execute(
        select(func.count()).where(Interview.user_id == user_id, Interview.status == "completed")
    )
    total_completed = completed.scalar() or 0

    avg_score_result = await db.execute(
        select(func.avg(Interview.score)).where(
            Interview.user_id == user_id, Interview.status == "completed", Interview.score.isnot(None)
        )
    )
    avg_score = avg_score_result.scalar() or 0

    badge_count = await db.execute(select(func.count()).where(Achievement.user_id == user_id))
    badges = badge_count.scalar() or 0

    streak_result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = streak_result.scalar_one_or_none()
    streak_days = streak.current_streak if streak else 0

    # Composite score
    total_score = round(avg_score * 0.5 + total_completed * 5 + badges * 10 + streak_days * 2)

    # Most practiced domain
    domain_result = await db.execute(
        select(Interview.domain, func.count().label("cnt"))
        .where(Interview.user_id == user_id, Interview.status == "completed")
        .group_by(Interview.domain)
        .order_by(func.count().desc())
        .limit(1)
    )
    domain_row = domain_result.first()
    top_domain = domain_row[0] if domain_row else None

    # Upsert leaderboard entry
    result = await db.execute(
        select(LeaderboardScore).where(
            LeaderboardScore.user_id == user_id, LeaderboardScore.week_start == week_start
        )
    )
    entry = result.scalar_one_or_none()

    if entry:
        entry.total_score = total_score
        entry.interviews_completed = total_completed
        entry.badges_count = badges
        entry.streak_days = streak_days
        entry.field = user.field
        entry.domain = top_domain
        entry.updated_at = datetime.now(timezone.utc)
    else:
        entry = LeaderboardScore(
            user_id=user_id,
            field=user.field,
            domain=top_domain,
            total_score=total_score,
            interviews_completed=total_completed,
            badges_count=badges,
            streak_days=streak_days,
            week_start=week_start,
        )
        db.add(entry)
