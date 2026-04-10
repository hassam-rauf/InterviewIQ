from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import (
    access,
    admin,
    ai,
    auth,
    content,
    interviews,
    leaderboard,
    practice,
    premium,
    progress,
    users,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    from app.database import Base, engine
    from app.models.database import (  # noqa: F401 — ensure models are registered
        Achievement,
        AIDomainContent,
        FeatureFlag,
        Interview,
        InterviewAnswer,
        LeaderboardScore,
        User,
        UserResume,
        UserSkill,
        UserStreak,
    )
    from app.services.content import load_content

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    load_content()
    yield


app = FastAPI(
    title="InterviewIQ API",
    description="Session-based deterministic backend for InterviewIQ — Universal AI Interview Coach",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.all_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register all routers under /api/v1
API_PREFIX = "/api/v1"
app.include_router(auth.router, prefix=API_PREFIX)
app.include_router(users.router, prefix=API_PREFIX)
app.include_router(content.router, prefix=API_PREFIX)
app.include_router(interviews.router, prefix=API_PREFIX)
app.include_router(practice.router, prefix=API_PREFIX)
app.include_router(progress.router, prefix=API_PREFIX)
app.include_router(leaderboard.router, prefix=API_PREFIX)
app.include_router(access.router, prefix=API_PREFIX)
app.include_router(admin.router, prefix=API_PREFIX)
app.include_router(premium.router, prefix=API_PREFIX)
app.include_router(ai.router, prefix=API_PREFIX)


@app.get("/api/v1/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}
