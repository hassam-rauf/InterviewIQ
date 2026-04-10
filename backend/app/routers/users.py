from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.models.database import User, UserResume
from app.models.schemas import (
    OnboardRequest,
    ProfileBuilderRequest,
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
    if request.target_role:
        current_user.target_role = request.target_role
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


@router.post("/{user_id}/profile", response_model=ResumeResponse)
async def build_profile(
    user_id: int,
    request: ProfileBuilderRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Quick Profile Builder — structured form instead of raw text upload."""
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot create profile for another user")

    # Build raw_text from structured data for AI consumption
    parts = []
    if request.experience:
        parts.append("Experience:")
        for exp in request.experience:
            parts.append(f"  - {exp.get('role', '')} at {exp.get('company', '')} ({exp.get('duration', '')})")
    if request.skills:
        parts.append(f"Skills: {', '.join(request.skills)}")
    if request.education:
        parts.append("Education:")
        for edu in request.education:
            parts.append(f"  - {edu.get('degree', '')} from {edu.get('institution', '')} ({edu.get('year', '')})")
    if request.projects:
        parts.append("Projects:")
        for p in request.projects:
            parts.append(f"  - {p}")
    for section_name, entries in request.custom_sections.items():
        parts.append(f"{section_name}:")
        for entry in entries:
            parts.append(f"  - {entry}")

    raw_text = "\n".join(parts)

    result = await db.execute(select(UserResume).where(UserResume.user_id == user_id))
    existing = result.scalar_one_or_none()

    if existing:
        existing.raw_text = raw_text
        existing.parsed_skills = request.skills
        existing.parsed_experience = request.experience
        existing.parsed_education = request.education
        existing.parsed_projects = request.projects
        existing.target_roles = []
        existing.custom_sections = request.custom_sections
        existing.source = "builder"
        resume = existing
    else:
        resume = UserResume(
            user_id=user_id,
            raw_text=raw_text,
            parsed_skills=request.skills,
            parsed_experience=request.experience,
            parsed_education=request.education,
            parsed_projects=request.projects,
            target_roles=[],
            custom_sections=request.custom_sections,
            source="builder",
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
