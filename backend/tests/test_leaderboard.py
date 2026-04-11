import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_global_leaderboard_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/leaderboard", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "entries" in data
    assert "pagination" in data


@pytest.mark.asyncio
async def test_weekly_leaderboard_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/leaderboard/weekly", headers=auth_headers)
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_leaderboard_empty(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/leaderboard", headers=auth_headers)
    assert response.json()["entries"] == []
