import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_get_profile_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/users/{test_user.id}", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test User"
    assert data["email"] == "test@example.com"


@pytest.mark.asyncio
async def test_get_profile_not_found_404(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/users/99999", headers=auth_headers)
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_update_profile_200(client: AsyncClient, test_user, auth_headers):
    response = await client.put(
        f"/api/v1/users/{test_user.id}",
        headers=auth_headers,
        json={"name": "Updated Name", "field": "Frontend"},
    )
    assert response.status_code == 200
    assert response.json()["name"] == "Updated Name"
    assert response.json()["field"] == "Frontend"


@pytest.mark.asyncio
async def test_update_other_user_403(client: AsyncClient, test_user, auth_headers):
    response = await client.put(
        "/api/v1/users/99999",
        headers=auth_headers,
        json={"name": "Hacker"},
    )
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_onboard_success(client: AsyncClient, test_user, auth_headers):
    response = await client.post(
        "/api/v1/users/onboard",
        headers=auth_headers,
        json={"field": "Frontend Development", "goal": "interview_prep", "level": "intermediate"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["field"] == "Frontend Development"
    assert data["goal"] == "interview_prep"
    assert data["level"] == "intermediate"


@pytest.mark.asyncio
async def test_onboard_missing_fields_422(client: AsyncClient, test_user, auth_headers):
    response = await client.post(
        "/api/v1/users/onboard",
        headers=auth_headers,
        json={"field": "Frontend"},
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_upload_resume_success(client: AsyncClient, test_user, auth_headers):
    response = await client.post(
        f"/api/v1/users/{test_user.id}/resume",
        headers=auth_headers,
        json={"raw_text": "Skills:\nPython, JavaScript, React\nExperience:\nSoftware Engineer at Google 2020-2023"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["user_id"] == test_user.id
    assert len(data["parsed_skills"]) > 0


@pytest.mark.asyncio
async def test_upload_resume_parsed_skills(client: AsyncClient, test_user, auth_headers):
    response = await client.post(
        f"/api/v1/users/{test_user.id}/resume",
        headers=auth_headers,
        json={"raw_text": "Skills:\nPython, JavaScript, React, Node.js\nExperience:\nDev at Corp 2021-2023"},
    )
    data = response.json()
    skills = [s.lower() for s in data["parsed_skills"]]
    assert "python" in skills


@pytest.mark.asyncio
async def test_get_resume_200(client: AsyncClient, test_user, auth_headers):
    await client.post(
        f"/api/v1/users/{test_user.id}/resume",
        headers=auth_headers,
        json={"raw_text": "Skills: Python"},
    )
    response = await client.get(f"/api/v1/users/{test_user.id}/resume", headers=auth_headers)
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_get_resume_not_uploaded_404(client: AsyncClient, test_user, auth_headers):
    response = await client.get(f"/api/v1/users/{test_user.id}/resume", headers=auth_headers)
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_upload_empty_resume_stores_empty_parsed(client: AsyncClient, test_user, auth_headers):
    response = await client.post(
        f"/api/v1/users/{test_user.id}/resume",
        headers=auth_headers,
        json={"raw_text": "Just some random text without sections"},
    )
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data["parsed_skills"], list)
