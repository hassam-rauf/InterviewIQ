from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.admin_gate import require_admin
from app.models.database import FeatureFlag, Interview, User
from app.models.schemas import (
    AdminConceptRequest,
    AdminDomainRequest,
    AdminQuestionRequest,
    AnalyticsResponse,
    FeatureFlagResponse,
    FeatureFlagUpdateRequest,
    PopularDomain,
)

router = APIRouter(prefix="/admin", tags=["Admin"])

# In-memory store for admin-managed content (supplements JSON cache)
_admin_domains: dict[str, dict] = {}
_admin_concepts: dict[int, dict] = {}
_admin_questions: dict[int, dict] = {}
_next_concept_id = 1
_next_question_id = 1


@router.get("/domains", dependencies=[Depends(require_admin)])
async def list_domains():
    return list(_admin_domains.values())


@router.post("/domains", status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def create_domain(request: AdminDomainRequest):
    if request.id in _admin_domains:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Domain already exists")
    _admin_domains[request.id] = request.model_dump()
    return _admin_domains[request.id]


@router.put("/domains/{domain_id}", dependencies=[Depends(require_admin)])
async def update_domain(domain_id: str, request: AdminDomainRequest):
    if domain_id not in _admin_domains:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    _admin_domains[domain_id] = request.model_dump()
    return _admin_domains[domain_id]


@router.delete("/domains/{domain_id}", dependencies=[Depends(require_admin)])
async def delete_domain(domain_id: str):
    if domain_id not in _admin_domains:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    del _admin_domains[domain_id]
    return {"detail": "Domain deleted"}


@router.get("/concepts", dependencies=[Depends(require_admin)])
async def list_concepts():
    return list(_admin_concepts.values())


@router.post("/concepts", status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def create_concept(request: AdminConceptRequest):
    global _next_concept_id
    concept = {"id": _next_concept_id, **request.model_dump()}
    _admin_concepts[_next_concept_id] = concept
    _next_concept_id += 1
    return concept


@router.put("/concepts/{concept_id}", dependencies=[Depends(require_admin)])
async def update_concept(concept_id: int, request: AdminConceptRequest):
    if concept_id not in _admin_concepts:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Concept not found")
    _admin_concepts[concept_id] = {"id": concept_id, **request.model_dump()}
    return _admin_concepts[concept_id]


@router.delete("/concepts/{concept_id}", dependencies=[Depends(require_admin)])
async def delete_concept(concept_id: int):
    if concept_id not in _admin_concepts:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Concept not found")
    del _admin_concepts[concept_id]
    return {"detail": "Concept deleted"}


@router.get("/questions", dependencies=[Depends(require_admin)])
async def list_questions():
    return list(_admin_questions.values())


@router.post("/questions", status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def create_question(request: AdminQuestionRequest):
    global _next_question_id
    question = {"id": _next_question_id, **request.model_dump()}
    _admin_questions[_next_question_id] = question
    _next_question_id += 1
    return question


@router.put("/questions/{question_id}", dependencies=[Depends(require_admin)])
async def update_question(question_id: int, request: AdminQuestionRequest):
    if question_id not in _admin_questions:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found")
    _admin_questions[question_id] = {"id": question_id, **request.model_dump()}
    return _admin_questions[question_id]


@router.delete("/questions/{question_id}", dependencies=[Depends(require_admin)])
async def delete_question(question_id: int):
    if question_id not in _admin_questions:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found")
    del _admin_questions[question_id]
    return {"detail": "Question deleted"}


@router.get("/features", response_model=list[FeatureFlagResponse], dependencies=[Depends(require_admin)])
async def list_features(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(FeatureFlag).order_by(FeatureFlag.feature_name))
    return result.scalars().all()


@router.put("/features/{feature_id}", response_model=FeatureFlagResponse, dependencies=[Depends(require_admin)])
async def toggle_feature(
    feature_id: int,
    request: FeatureFlagUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(FeatureFlag).where(FeatureFlag.id == feature_id))
    flag = result.scalar_one_or_none()
    if not flag:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Feature flag not found")
    flag.enabled = request.enabled
    flag.updated_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(flag)
    return flag


@router.get("/analytics", response_model=AnalyticsResponse, dependencies=[Depends(require_admin)])
async def get_analytics(db: AsyncSession = Depends(get_db)):
    now = datetime.now(timezone.utc)
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    last_30_days = now - timedelta(days=30)

    # Total users
    total_result = await db.execute(select(func.count()).select_from(User))
    total_users = total_result.scalar() or 0

    # Active users (logged in last 30 days — approximated by created_at for now)
    active_result = await db.execute(
        select(func.count()).where(User.updated_at >= last_30_days)
    )
    active_users = active_result.scalar() or 0

    # Popular domains
    domain_result = await db.execute(
        select(Interview.domain, func.count().label("cnt"))
        .group_by(Interview.domain)
        .order_by(func.count().desc())
        .limit(5)
    )
    popular_domains = [
        PopularDomain(domain=row[0], interview_count=row[1]) for row in domain_result.all()
    ]

    # Interviews today
    today_result = await db.execute(
        select(func.count()).where(Interview.started_at >= today_start)
    )
    interviews_today = today_result.scalar() or 0

    # Average score
    avg_result = await db.execute(
        select(func.avg(Interview.score)).where(Interview.score.isnot(None))
    )
    average_score = round(avg_result.scalar() or 0, 1)

    # Conversion rate
    premium_result = await db.execute(
        select(func.count()).where(User.tier != "free")
    )
    premium_count = premium_result.scalar() or 0
    conversion_rate = round((premium_count / total_users * 100) if total_users > 0 else 0, 1)

    return AnalyticsResponse(
        active_users=active_users,
        total_users=total_users,
        popular_domains=popular_domains,
        interviews_today=interviews_today,
        average_score=average_score,
        conversion_rate=conversion_rate,
    )
