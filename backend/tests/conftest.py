import pytest
import pytest_asyncio
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.database import Base, get_db
from app.main import app
from app.models.database import User
from app.services.auth import create_access_token, hash_password

TEST_DATABASE_URL = "sqlite+aiosqlite://"

engine = create_async_engine(TEST_DATABASE_URL, echo=False)
TestSessionLocal = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


@pytest_asyncio.fixture(autouse=True)
async def setup_database():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)


async def override_get_db():
    async with TestSessionLocal() as session:
        yield session


app.dependency_overrides[get_db] = override_get_db


@pytest_asyncio.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


@pytest_asyncio.fixture
async def db_session():
    async with TestSessionLocal() as session:
        yield session


@pytest_asyncio.fixture
async def test_user(db_session: AsyncSession) -> User:
    user = User(
        name="Test User",
        email="test@example.com",
        password_hash=hash_password("testpass123"),
        tier="free",
        role="user",
    )
    db_session.add(user)
    await db_session.commit()
    await db_session.refresh(user)
    return user


@pytest_asyncio.fixture
async def auth_headers(test_user: User) -> dict[str, str]:
    token = create_access_token(test_user.id, test_user.role, test_user.tier)
    return {"Authorization": f"Bearer {token}"}


@pytest_asyncio.fixture
async def admin_user(db_session: AsyncSession) -> User:
    user = User(
        name="Admin User",
        email="admin@example.com",
        password_hash=hash_password("adminpass123"),
        tier="pro",
        role="admin",
    )
    db_session.add(user)
    await db_session.commit()
    await db_session.refresh(user)
    return user


@pytest_asyncio.fixture
async def admin_headers(admin_user: User) -> dict[str, str]:
    token = create_access_token(admin_user.id, admin_user.role, admin_user.tier)
    return {"Authorization": f"Bearer {token}"}


@pytest_asyncio.fixture
async def premium_user(db_session: AsyncSession) -> User:
    user = User(
        name="Premium User",
        email="premium@example.com",
        password_hash=hash_password("premiumpass123"),
        tier="premium",
        role="user",
    )
    db_session.add(user)
    await db_session.commit()
    await db_session.refresh(user)
    return user


@pytest_asyncio.fixture
async def premium_headers(premium_user: User) -> dict[str, str]:
    token = create_access_token(premium_user.id, premium_user.role, premium_user.tier)
    return {"Authorization": f"Bearer {token}"}


@pytest_asyncio.fixture
async def pro_user(db_session: AsyncSession) -> User:
    user = User(
        name="Pro User",
        email="pro@example.com",
        password_hash=hash_password("propass123"),
        tier="pro",
        role="user",
    )
    db_session.add(user)
    await db_session.commit()
    await db_session.refresh(user)
    return user


@pytest_asyncio.fixture
async def pro_headers(pro_user: User) -> dict[str, str]:
    token = create_access_token(pro_user.id, pro_user.role, pro_user.tier)
    return {"Authorization": f"Bearer {token}"}
