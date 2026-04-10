from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.middleware.auth import get_current_user
from app.models.database import User
from app.services.content import (
    get_concepts,
    get_concepts_preview,
    get_domain,
    get_domain_tier,
    get_domains,
    get_questions,
    get_tips,
    search_content,
)

router = APIRouter(prefix="/content", tags=["Content"])


@router.get("/domains")
async def list_domains(current_user: User = Depends(get_current_user)):
    return get_domains()


@router.get("/domains/{domain_id}")
async def get_domain_detail(domain_id: str, current_user: User = Depends(get_current_user)):
    domain = get_domain(domain_id)
    if not domain:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    return domain


@router.get("/domains/{domain_id}/concepts/preview")
async def get_domain_concepts_preview(domain_id: str, current_user: User = Depends(get_current_user)):
    """Return concept titles + difficulty only (no full content). Available to all users for premium domain previews."""
    preview = get_concepts_preview(domain_id)
    if preview is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    return preview


@router.get("/domains/{domain_id}/concepts")
async def get_domain_concepts(domain_id: str, current_user: User = Depends(get_current_user)):
    tier_required = get_domain_tier(domain_id)
    if tier_required == "premium" and current_user.tier == "free":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Premium domain. Upgrade to access.",
        )
    concepts = get_concepts(domain_id)
    if concepts is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    return concepts


@router.get("/domains/{domain_id}/questions")
async def get_domain_questions(domain_id: str, current_user: User = Depends(get_current_user)):
    tier_required = get_domain_tier(domain_id)
    if tier_required == "premium" and current_user.tier == "free":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Premium domain. Upgrade to access.",
        )
    questions = get_questions(domain_id)
    if questions is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    return questions


@router.get("/domains/{domain_id}/tips")
async def get_domain_tips(domain_id: str, current_user: User = Depends(get_current_user)):
    tips = get_tips(domain_id)
    if tips is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found")
    return tips


@router.get("/search")
async def search(
    q: str = Query(min_length=2),
    current_user: User = Depends(get_current_user),
):
    return search_content(q)
