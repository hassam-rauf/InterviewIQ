from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.models.database import User, UserResume
from app.models.schemas import (
    OnboardRequest,
    ResumeResponse,
    ResumeUploadRequest,
    UserResponse,
    UserUpdateRequest,
)
from app.services.resume_parser import parse_resume

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user


@router.put("/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: int,
    request: UserUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot update other user's profile")
    update_data = request.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(current_user, key, value)
    await db.commit()
    await db.refresh(current_user)
    return current_user


@router.post("/onboard", response_model=UserResponse)
async def onboard(
    request: OnboardRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    current_user.field = request.field
    current_user.goal = request.goal.value
    current_user.level = request.level
    await db.commit()
    await db.refresh(current_user)
    return current_user


@router.post("/{user_id}/resume", response_model=ResumeResponse)
async def upload_resume(
    user_id: int,
    request: ResumeUploadRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot upload resume for another user")

    parsed = parse_resume(request.raw_text)

    result = await db.execute(select(UserResume).where(UserResume.user_id == user_id))
    existing = result.scalar_one_or_none()

    if existing:
        existing.raw_text = request.raw_text
        existing.parsed_skills = parsed["skills"]
        existing.parsed_experience = parsed["experience"]
        existing.parsed_education = parsed["education"]
        existing.target_roles = parsed["target_roles"]
        resume = existing
    else:
        resume = UserResume(
            user_id=user_id,
            raw_text=request.raw_text,
            parsed_skills=parsed["skills"],
            parsed_experience=parsed["experience"],
            parsed_education=parsed["education"],
            target_roles=parsed["target_roles"],
        )
        db.add(resume)

    await db.commit()
    await db.refresh(resume)
    return resume


@router.get("/{user_id}/resume", response_model=ResumeResponse)
async def get_resume(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(UserResume).where(UserResume.user_id == user_id))
    resume = result.scalar_one_or_none()
    if not resume:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No resume uploaded")
    return resume
