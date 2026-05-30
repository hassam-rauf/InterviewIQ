import time

from fastapi import HTTPException, status

# In-memory store: {user_id: [timestamp1, timestamp2, ...]}
_rate_store: dict[int, list[float]] = {}

WINDOW_SECONDS = 3600  # 1 hour
FREE_TIER_LIMIT = 10


def check_rate_limit(user_id: int, tier: str) -> None:
    if tier != "free":
        return

    now = time.time()
    window_start = now - WINDOW_SECONDS

    timestamps = _rate_store.get(user_id, [])
    # Remove expired timestamps
    timestamps = [t for t in timestamps if t > window_start]

    if len(timestamps) >= FREE_TIER_LIMIT:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Rate limit exceeded. Free tier allows {FREE_TIER_LIMIT} interviews per hour.",
        )

    timestamps.append(now)
    _rate_store[user_id] = timestamps


def reset_rate_store() -> None:
    _rate_store.clear()
