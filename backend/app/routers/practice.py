from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.models.database import User
from app.models.schemas import DailySubmitRequest
from app.services.practice import get_daily_challenge, submit_daily

router = APIRouter(prefix="/practice", tags=["Practice"])


@router.get("/daily/{user_id}")
async def get_daily(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access other user's practice")
    return await get_daily_challenge(db, user_id)


@router.post("/daily/{user_id}/submit")
async def submit_daily_practice(
    user_id: int,
    request: DailySubmitRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot submit for other user")
    answers = [a.model_dump() for a in request.answers]
    return await submit_daily(db, user_id, answers)
