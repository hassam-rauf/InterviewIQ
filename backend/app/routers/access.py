from fastapi import APIRouter, Depends

from app.middleware.auth import get_current_user
from app.models.database import User
from app.models.schemas import AccessCheckResponse, AccessLimits, PlanResponse
from app.services.content import DOMAIN_TIERS

router = APIRouter(prefix="/access", tags=["Access"])

PLANS = [
    PlanResponse(
        name="Free",
        price="$0/month",
        features=[
            "3 free tech domains (HTML, CSS, JavaScript)",
            "10 interviews per hour",
            "Daily practice challenges",
            "Basic progress tracking",
        ],
    ),
    PlanResponse(
        name="Premium",
        price="$9.99/month",
        features=[
            "All 7 tech domains",
            "Unlimited interviews",
            "All company modes",
            "Full progress tracking",
            "Leaderboard access",
        ],
    ),
    PlanResponse(
        name="Pro",
        price="$19.99/month",
        features=[
            "Everything in Premium",
            "LLM-graded assessments (Stress Mode)",
            "Adaptive learning path (Skill Radar)",
            "Priority support",
        ],
    ),
    PlanResponse(
        name="Team",
        price="$49.99/month",
        features=[
            "Everything in Pro",
            "Team analytics",
            "Multiple seats",
            "Admin panel access",
        ],
    ),
]


@router.get("/check", response_model=AccessCheckResponse)
async def check_access(current_user: User = Depends(get_current_user)):
    free_domains = sum(1 for t in DOMAIN_TIERS.values() if t == "free")
    all_domains = len(DOMAIN_TIERS)

    tier = current_user.tier
    if tier == "free":
        limits = AccessLimits(
            interviews_per_hour=10,
            domains_accessible=free_domains,
            premium_features=False,
        )
    elif tier == "premium":
        limits = AccessLimits(
            interviews_per_hour=999,
            domains_accessible=all_domains,
            premium_features=False,
        )
    else:  # pro
        limits = AccessLimits(
            interviews_per_hour=999,
            domains_accessible=all_domains,
            premium_features=True,
        )

    return AccessCheckResponse(
        user_id=current_user.id,
        tier=tier,
        limits=limits,
    )


@router.get("/plans", response_model=list[PlanResponse])
async def list_plans():
    return PLANS
