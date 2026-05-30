from collections.abc import AsyncGenerator
from urllib.parse import urlparse, urlunparse

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from app.config import settings


def _normalize_db_url(url: str) -> tuple[str, dict]:
    """Normalize DATABASE_URL for SQLAlchemy + asyncpg.

    - Convert postgresql:// to postgresql+asyncpg://
    - Strip query params asyncpg doesn't support (sslmode, channel_binding)
    - Return (clean_url, connect_args) — SSL is enabled via connect_args for Neon/Postgres
    """
    connect_args: dict = {}

    if url.startswith("sqlite"):
        connect_args["check_same_thread"] = False
        return url, connect_args

    if url.startswith("postgresql://"):
        url = url.replace("postgresql://", "postgresql+asyncpg://", 1)
    elif url.startswith("postgres://"):
        url = url.replace("postgres://", "postgresql+asyncpg://", 1)

    if "postgresql+asyncpg" in url:
        parsed = urlparse(url)
        # asyncpg doesn't accept sslmode/channel_binding query params
        query_pairs = [
            kv
            for kv in parsed.query.split("&")
            if kv and not kv.startswith(("sslmode=", "channel_binding="))
        ]
        cleaned_query = "&".join(query_pairs)
        url = urlunparse(parsed._replace(query=cleaned_query))
        # Neon requires SSL — enable it via connect_args
        connect_args["ssl"] = True

    return url, connect_args


_db_url, _connect_args = _normalize_db_url(settings.DATABASE_URL)
_engine_kwargs: dict = {"connect_args": _connect_args} if _connect_args else {}

engine = create_async_engine(_db_url, echo=False, **_engine_kwargs)
async_session_factory = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with async_session_factory() as session:
        yield session
