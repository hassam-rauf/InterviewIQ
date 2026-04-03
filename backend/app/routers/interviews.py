from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.middleware.rate_limiter import check_rate_limit
from app.models.database import Interview, User
from app.models.schemas import (
    AnswerResponse,
    CreateInterviewRequest,
    DebriefResponse,
    DifficultyResponse,
    InterviewCompletionResponse,
    InterviewResponse,
    ReplayResponse,
    SubmitAnswerRequest,
)
from app.services.interviews import (
    check_active_session,
    check_and_update_status,
    complete_session,
    create_session,
    get_debrief,
    get_replay,
    reactivate_session,
    submit_answer,
)

router = APIRouter(prefix="/interviews", tags=["Interviews"])


@router.post("", response_model=InterviewResponse, status_code=status.HTTP_201_CREATED)
async def create_interview(
    request: CreateInterviewRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    check_rate_limit(current_user.id, current_user.tier)

    existing = await check_active_session(db, current_user.id)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have an active interview session",
        )

    # Determine starting difficulty based on user level
    level_to_difficulty = {"beginner": "easy", "intermediate": "medium", "advanced": "hard"}
    difficulty = level_to_difficulty.get(current_user.level or "", "medium")

    interview = await create_session(
        db=db,
        user_id=current_user.id,
        domain=request.domain,
        mode=request.mode.value,
        company=request.company.value if request.company else None,
        personality=request.personality.value if request.personality else None,
        goal_type=request.goal_type.value,
        feedback_enabled=request.feedback_enabled,
        resume_based=request.resume_based,
        difficulty_level=difficulty,
    )
    return interview


@router.get("/{interview_id}", response_model=InterviewResponse)
async def get_interview(
    interview_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your interview")

    interview = await check_and_update_status(db, interview)
    return interview


@router.post("/{interview_id}/answers", response_model=AnswerResponse, status_code=status.HTTP_201_CREATED)
async def submit_interview_answer(
    interview_id: int,
    request: SubmitAnswerRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your interview")

    interview = await check_and_update_status(db, interview)
    if interview.status != "active":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Session is not active")

    answer = await submit_answer(db, interview, request.model_dump())
    return answer


@router.put("/{interview_id}/complete", response_model=InterviewCompletionResponse)
async def complete_interview(
    interview_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your interview")
    if interview.status != "active":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Session is not active")

    completion = await complete_session(db, interview)
    return completion


@router.get("/{interview_id}/debrief", response_model=DebriefResponse)
async def get_interview_debrief(
    interview_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your interview")
    if interview.status not in ("completed", "closed"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Session not completed")

    debrief = await get_debrief(db, interview)
    return debrief


@router.get("/{interview_id}/replay", response_model=ReplayResponse)
async def get_interview_replay(
    interview_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your interview")

    replay = await get_replay(db, interview)
    return replay


@router.get("/{interview_id}/difficulty", response_model=DifficultyResponse)
async def get_interview_difficulty(
    interview_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalar_one_or_none()
    if not interview:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your interview")

    # Count answers since last difficulty change
    from sqlalchemy import func

    from app.models.database import InterviewAnswer

    count_result = await db.execute(
        select(func.count()).where(InterviewAnswer.interview_id == interview_id)
    )
    total_answers = count_result.scalar() or 0

    return DifficultyResponse(
        interview_id=interview.id,
        current_difficulty=interview.difficulty_level,
        answers_since_last_change=total_answers % 2,
    )
