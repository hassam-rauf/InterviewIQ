from fastapi import Depends, HTTPException, status

from app.middleware.auth import get_current_user
from app.models.database import User

TIER_HIERARCHY = {"free": 0, "premium": 1, "pro": 2}


def require_premium(min_tier: str = "premium"):
    async def _check(current_user: User = Depends(get_current_user)) -> User:
        user_level = TIER_HIERARCHY.get(current_user.tier, 0)
        required_level = TIER_HIERARCHY.get(min_tier, 1)
        if user_level < required_level:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"This feature requires {min_tier} tier or above. Upgrade to access.",
            )
        return current_user

    return _check
