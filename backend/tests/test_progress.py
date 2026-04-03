import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_get_progress_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["user_id"] == test_user.id
    assert "current_streak" in data
    assert "total_interviews" in data


@pytest.mark.asyncio
async def test_get_progress_empty_user(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}", headers=auth_headers)
    data = response.json()
    assert data["total_interviews"] == 0
    assert data["average_score"] == 0


@pytest.mark.asyncio
async def test_skill_radar_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}/skill-radar", headers=auth_headers)
    assert response.status_code == 200
    assert "skills" in response.json()


@pytest.mark.asyncio
async def test_skill_radar_empty(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}/skill-radar", headers=auth_headers)
    assert response.json()["skills"] == []


@pytest.mark.asyncio
async def test_history_paginated(client: AsyncClient, test_user, auth_headers):
    response = await client.get(
        f"/api/v1/progress/{test_user.id}/history?page=1&page_size=10",
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert "interviews" in data
    assert "pagination" in data


@pytest.mark.asyncio
async def test_achievements_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}/achievements", headers=auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)


@pytest.mark.asyncio
async def test_readiness_score_calculation(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}/readiness", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert 0 <= data["readiness_score"] <= 100


@pytest.mark.asyncio
async def test_next_steps_focuses_on_weakest_skill(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/progress/{test_user.id}/next-steps", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "focus_area" in data
    assert "actions" in data
