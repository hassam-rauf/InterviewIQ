import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_non_admin_403(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/admin/domains", headers=auth_headers)
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_admin_list_domains_200(client: AsyncClient, admin_user, admin_headers):
    response = await client.get("/api/v1/admin/domains", headers=admin_headers)
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_admin_create_domain_201(client: AsyncClient, admin_user, admin_headers):
    response = await client.post("/api/v1/admin/domains", headers=admin_headers, json={
        "id": "python",
        "name": "Python",
        "description": "Python programming",
    })
    assert response.status_code == 201


@pytest.mark.asyncio
async def test_admin_update_domain_200(client: AsyncClient, admin_user, admin_headers):
    await client.post("/api/v1/admin/domains", headers=admin_headers, json={
        "id": "go",
        "name": "Go",
        "description": "Go programming",
    })
    response = await client.put("/api/v1/admin/domains/go", headers=admin_headers, json={
        "id": "go",
        "name": "Golang",
        "description": "Go programming language",
    })
    assert response.status_code == 200
    assert response.json()["name"] == "Golang"


@pytest.mark.asyncio
async def test_admin_soft_delete_domain_200(client: AsyncClient, admin_user, admin_headers):
    await client.post("/api/v1/admin/domains", headers=admin_headers, json={
        "id": "ruby",
        "name": "Ruby",
        "description": "Ruby programming",
    })
    response = await client.delete("/api/v1/admin/domains/ruby", headers=admin_headers)
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_admin_create_concept_201(client: AsyncClient, admin_user, admin_headers):
    response = await client.post("/api/v1/admin/concepts", headers=admin_headers, json={
        "domain_id": "python",
        "title": "Decorators",
        "explanation": "Python decorators wrap functions",
        "interview_relevance": "Common interview topic",
        "difficulty": "medium",
    })
    assert response.status_code == 201


@pytest.mark.asyncio
async def test_admin_create_question_201(client: AsyncClient, admin_user, admin_headers):
    response = await client.post("/api/v1/admin/questions", headers=admin_headers, json={
        "domain_id": "python",
        "text": "What is a generator?",
        "options": ["A", "B", "C", "D"],
        "correct_answer": 0,
        "explanation": "Generators yield values lazily",
        "difficulty": "medium",
        "sub_skill": "python.generators",
    })
    assert response.status_code == 201


@pytest.mark.asyncio
async def test_admin_toggle_feature_200(client: AsyncClient, admin_user, admin_headers, db_session):
    from app.models.database import FeatureFlag
    flag = FeatureFlag(feature_name="test_feature", enabled=False, tier_required="free")
    db_session.add(flag)
    await db_session.commit()
    await db_session.refresh(flag)

    response = await client.put(
        f"/api/v1/admin/features/{flag.id}",
        headers=admin_headers,
        json={"enabled": True},
    )
    assert response.status_code == 200
    assert response.json()["enabled"] is True


@pytest.mark.asyncio
async def test_admin_analytics_200(client: AsyncClient, admin_user, admin_headers):
    response = await client.get("/api/v1/admin/analytics", headers=admin_headers)
    assert response.status_code == 200
    data = response.json()
    assert "total_users" in data
    assert "active_users" in data
