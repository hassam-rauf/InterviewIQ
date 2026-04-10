from datetime import date, timedelta

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.database import LeaderboardScore, User


def _get_initials(name: str) -> str:
    parts = name.strip().split()
    if len(parts) >= 2:
        return (parts[0][0] + parts[-1][0]).upper()
    elif parts:
        return parts[0][:2].upper()
    return "??"


async def get_global_leaderboard(
    db: AsyncSession, page: int = 1, page_size: int = 20, field_filter: str | None = None
) -> dict:
    query = (
        select(LeaderboardScore, User.name, User.field)
        .join(User, LeaderboardScore.user_id == User.id)
        .order_by(LeaderboardScore.total_score.desc())
    )
    count_query = select(func.count()).select_from(LeaderboardScore)

    if field_filter:
        query = query.where(LeaderboardScore.field == field_filter)
        count_query = count_query.where(LeaderboardScore.field == field_filter)

    total_result = await db.execute(count_query)
    total = total_result.scalar() or 0

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size)
    result = await db.execute(query)
    rows = result.all()

    entries = []
    for i, (score_entry, name, user_field) in enumerate(rows):
        entries.append({
            "rank": offset + i + 1,
            "display_name": name,
            "initials": _get_initials(name),
            "field": user_field,
            "total_score": score_entry.total_score,
            "interviews_completed": score_entry.interviews_completed,
            "streak_days": score_entry.streak_days,
            "badges_count": score_entry.badges_count,
        })

    total_pages = (total + page_size - 1) // page_size if total > 0 else 0

    return {
        "entries": entries,
        "pagination": {
            "page": page,
            "page_size": page_size,
            "total": total,
            "total_pages": total_pages,
        },
    }


async def get_weekly_leaderboard(db: AsyncSession, page: int = 1, page_size: int = 20) -> dict:
    today = date.today()
    week_start = today - timedelta(days=today.weekday())

    query = (
        select(LeaderboardScore, User.name, User.field)
        .join(User, LeaderboardScore.user_id == User.id)
        .where(LeaderboardScore.week_start == week_start)
        .order_by(LeaderboardScore.total_score.desc())
    )

    count_query = (
        select(func.count())
        .select_from(LeaderboardScore)
        .where(LeaderboardScore.week_start == week_start)
    )
    total_result = await db.execute(count_query)
    total = total_result.scalar() or 0

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size)
    result = await db.execute(query)
    rows = result.all()

    entries = []
    for i, (score_entry, name, user_field) in enumerate(rows):
        entries.append({
            "rank": offset + i + 1,
            "display_name": name,
            "initials": _get_initials(name),
            "field": user_field,
            "total_score": score_entry.total_score,
            "interviews_completed": score_entry.interviews_completed,
            "streak_days": score_entry.streak_days,
            "badges_count": score_entry.badges_count,
        })

    total_pages = (total + page_size - 1) // page_size if total > 0 else 0

    return {
        "entries": entries,
        "pagination": {
            "page": page,
            "page_size": page_size,
            "total": total,
            "total_pages": total_pages,
        },
    }
