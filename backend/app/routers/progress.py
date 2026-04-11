from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.models.database import User
from app.models.schemas import (
    AchievementResponse,
    HistoryResponse,
    NextStepsResponse,
    ProgressResponse,
    ReadinessResponse,
    SkillRadarResponse,
)
from app.services.progress import (
    calculate_readiness,
    get_achievements,
    get_history,
    get_next_steps,
    get_overall_progress,
    get_skill_radar,
)

router = APIRouter(prefix="/progress", tags=["Progress"])


@router.get("/{user_id}", response_model=ProgressResponse)
async def get_progress(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's progress")
    return await get_overall_progress(db, user_id)


@router.get("/{user_id}/skill-radar", response_model=SkillRadarResponse)
async def get_skill_radar_endpoint(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's skills")
    return await get_skill_radar(db, user_id)


@router.get("/{user_id}/history", response_model=HistoryResponse)
async def get_history_endpoint(
    user_id: int,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    domain: str | None = None,
    mode: str | None = None,
    sort_by: str = Query(default="started_at", pattern=r"^(started_at|score|domain)$"),
    order: str = Query(default="desc", pattern=r"^(asc|desc)$"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's history")
    return await get_history(db, user_id, page, page_size, domain, mode, sort_by, order)


@router.get("/{user_id}/achievements", response_model=list[AchievementResponse])
async def get_achievements_endpoint(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's achievements")
    return await get_achievements(db, user_id)


@router.get("/{user_id}/readiness", response_model=ReadinessResponse)
async def get_readiness_endpoint(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's readiness")
    return await calculate_readiness(db, user_id)


@router.get("/{user_id}/next-steps", response_model=NextStepsResponse)
async def get_next_steps_endpoint(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's next steps")
    return await get_next_steps(db, user_id)
