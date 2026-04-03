import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_get_daily_challenge_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/practice/daily/{test_user.id}", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "questions" in data
    assert "already_completed" in data
    assert data["already_completed"] is False


@pytest.mark.asyncio
async def test_daily_already_completed_returns_same(client: AsyncClient, test_user, auth_headers):
    r1 = await client.get(f"/api/v1/practice/daily/{test_user.id}", headers=auth_headers)
    r2 = await client.get(f"/api/v1/practice/daily/{test_user.id}", headers=auth_headers)
    assert r1.json()["date"] == r2.json()["date"]
