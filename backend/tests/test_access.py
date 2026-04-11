import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_check_access_free_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/access/check", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["tier"] == "free"
    assert data["limits"]["interviews_per_hour"] == 10
    assert data["limits"]["premium_features"] is False


@pytest.mark.asyncio
async def test_check_access_premium_200(client: AsyncClient, premium_user, premium_headers):
    response = await client.get("/api/v1/access/check", headers=premium_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["tier"] == "premium"
    assert data["limits"]["interviews_per_hour"] == 999


@pytest.mark.asyncio
async def test_plans_list_200(client: AsyncClient):
    response = await client.get("/api/v1/access/plans")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 4
    assert data[0]["name"] == "Free"
