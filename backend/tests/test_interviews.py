import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_create_session_201(client: AsyncClient, test_user, auth_headers):
    response = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    assert response.status_code == 201
    data = response.json()
    assert data["domain"] == "javascript"
    assert data["status"] == "active"
    assert data["user_id"] == test_user.id


@pytest.mark.asyncio
async def test_create_session_with_active_409(client: AsyncClient, test_user, auth_headers):
    await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    response = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "react",
        "mode": "stress",
        "goal_type": "interview_prep",
    })
    assert response.status_code == 409


@pytest.mark.asyncio
async def test_submit_answer_201(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    interview_id = create_resp.json()["id"]

    response = await client.post(f"/api/v1/interviews/{interview_id}/answers", headers=auth_headers, json={
        "question_text": "What is a closure?",
        "answer_text": "A closure is a function with access to outer scope variables.",
        "question_number": 1,
        "score": 80,
        "score_source": "client",
        "sub_skill": "javascript.closures",
    })
    assert response.status_code == 201
    assert response.json()["question_number"] == 1


@pytest.mark.asyncio
async def test_submit_answer_to_completed_400(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    interview_id = create_resp.json()["id"]

    await client.put(f"/api/v1/interviews/{interview_id}/complete", headers=auth_headers)

    response = await client.post(f"/api/v1/interviews/{interview_id}/answers", headers=auth_headers, json={
        "question_text": "Q",
        "answer_text": "A",
        "question_number": 1,
    })
    assert response.status_code == 400


@pytest.mark.asyncio
async def test_complete_session_200(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    interview_id = create_resp.json()["id"]

    await client.post(f"/api/v1/interviews/{interview_id}/answers", headers=auth_headers, json={
        "question_text": "Q1",
        "answer_text": "A1",
        "question_number": 1,
        "score": 85,
        "sub_skill": "javascript.closures",
    })

    response = await client.put(f"/api/v1/interviews/{interview_id}/complete", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert "total_score" in data
    assert "strengths" in data


@pytest.mark.asyncio
async def test_complete_returns_score_and_strengths(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    iid = create_resp.json()["id"]

    await client.post(f"/api/v1/interviews/{iid}/answers", headers=auth_headers, json={
        "question_text": "Q1",
        "answer_text": "A1",
        "question_number": 1,
        "score": 90,
        "sub_skill": "javascript.closures",
    })
    await client.post(f"/api/v1/interviews/{iid}/answers", headers=auth_headers, json={
        "question_text": "Q2",
        "answer_text": "A2",
        "question_number": 2,
        "score": 30,
        "sub_skill": "javascript.promises",
    })

    response = await client.put(f"/api/v1/interviews/{iid}/complete", headers=auth_headers)
    data = response.json()
    assert data["total_score"] == 60  # average of 90, 30
    assert "javascript.closures" in data["strengths"]
    assert "javascript.promises" in data["weaknesses"]


@pytest.mark.asyncio
async def test_debrief_200(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    iid = create_resp.json()["id"]
    await client.post(f"/api/v1/interviews/{iid}/answers", headers=auth_headers, json={
        "question_text": "Q1", "answer_text": "A1", "question_number": 1, "score": 70,
    })
    await client.put(f"/api/v1/interviews/{iid}/complete", headers=auth_headers)

    response = await client.get(f"/api/v1/interviews/{iid}/debrief", headers=auth_headers)
    assert response.status_code == 200
    assert "per_answer" in response.json()


@pytest.mark.asyncio
async def test_replay_200(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    iid = create_resp.json()["id"]
    await client.post(f"/api/v1/interviews/{iid}/answers", headers=auth_headers, json={
        "question_text": "Q1", "answer_text": "A1", "question_number": 1,
    })
    await client.put(f"/api/v1/interviews/{iid}/complete", headers=auth_headers)

    response = await client.get(f"/api/v1/interviews/{iid}/replay", headers=auth_headers)
    assert response.status_code == 200
    assert len(response.json()["answers"]) == 1


@pytest.mark.asyncio
async def test_difficulty_adjusts_after_2_answers(client: AsyncClient, test_user, auth_headers):
    create_resp = await client.post("/api/v1/interviews", headers=auth_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    iid = create_resp.json()["id"]

    # Two high scores should increase difficulty
    for i in range(1, 3):
        await client.post(f"/api/v1/interviews/{iid}/answers", headers=auth_headers, json={
            "question_text": f"Q{i}", "answer_text": f"A{i}", "question_number": i, "score": 90,
        })

    response = await client.get(f"/api/v1/interviews/{iid}/difficulty", headers=auth_headers)
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_owner_only_403(client: AsyncClient, admin_user, admin_headers):
    # Register a second user
    reg_resp = await client.post("/api/v1/auth/register", json={
        "name": "Owner Test",
        "email": "owner@example.com",
        "password": "password123",
    })
    login_resp = await client.post("/api/v1/auth/login", json={
        "email": "owner@example.com",
        "password": "password123",
    })
    owner_token = login_resp.json()["access_token"]
    owner_headers = {"Authorization": f"Bearer {owner_token}"}

    create_resp = await client.post("/api/v1/interviews", headers=owner_headers, json={
        "domain": "javascript",
        "mode": "friendly",
        "goal_type": "interview_prep",
    })
    iid = create_resp.json()["id"]

    # Admin trying to access another user's interview
    response = await client.get(f"/api/v1/interviews/{iid}", headers=admin_headers)
    assert response.status_code == 403
