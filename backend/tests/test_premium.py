import pytest
from unittest.mock import patch, MagicMock
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_evaluate_answer_free_user_403(client: AsyncClient, test_user, auth_headers):
    """Free users cannot access LLM evaluation."""
    response = await client.post(
        "/api/v1/premium/evaluate-answer",
        headers=auth_headers,
        json={
            "question_text": "What is a closure?",
            "answer_text": "A closure is a function with access to outer scope.",
            "domain": "javascript",
        },
    )
    assert response.status_code == 403
    assert "pro" in response.json()["detail"].lower() or "upgrade" in response.json()["detail"].lower()


@pytest.mark.asyncio
async def test_evaluate_answer_premium_user_403(client: AsyncClient, premium_user, premium_headers):
    """Premium (non-pro) users cannot access LLM evaluation."""
    response = await client.post(
        "/api/v1/premium/evaluate-answer",
        headers=premium_headers,
        json={
            "question_text": "What is a closure?",
            "answer_text": "A closure is a function.",
            "domain": "javascript",
        },
    )
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_evaluate_answer_no_auth_401(client: AsyncClient):
    """Unauthenticated requests are rejected."""
    response = await client.post(
        "/api/v1/premium/evaluate-answer",
        json={"question_text": "test", "answer_text": "test"},
    )
    assert response.status_code in (401, 403)


@pytest.mark.asyncio
async def test_evaluate_answer_pro_user_success(client: AsyncClient, admin_user, admin_headers):
    """Pro user gets LLM evaluation (mocked)."""
    mock_response = MagicMock()
    mock_response.content = [MagicMock(text='{"score": 78, "strengths": ["Good understanding"], "improvements": ["Add examples"], "missing_concepts": ["closures"], "ideal_answer": "A closure is...", "assessment": "good"}')]
    mock_response.usage = MagicMock(input_tokens=200, output_tokens=150)

    with patch("app.services.premium._get_client") as mock_client:
        mock_client.return_value.messages.create.return_value = mock_response
        response = await client.post(
            "/api/v1/premium/evaluate-answer",
            headers=admin_headers,  # admin_user has tier=pro
            json={
                "question_text": "Explain closures in JavaScript",
                "answer_text": "A closure is when a function remembers its scope.",
                "domain": "javascript",
                "difficulty": "medium",
            },
        )
    assert response.status_code == 200
    data = response.json()
    assert data["score"] == 78
    assert len(data["strengths"]) > 0
    assert len(data["improvements"]) > 0
    assert "ideal_answer" in data
    assert data["cost"]["feature"] == "evaluate_answer"


@pytest.mark.asyncio
async def test_evaluate_answer_empty_question_422(client: AsyncClient, admin_user, admin_headers):
    """Empty question text is rejected by validation."""
    response = await client.post(
        "/api/v1/premium/evaluate-answer",
        headers=admin_headers,
        json={"question_text": "", "answer_text": "Some answer"},
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_learning_path_free_user_403(client: AsyncClient, test_user, auth_headers):
    """Free users cannot access learning path."""
    response = await client.get(
        f"/api/v1/premium/learning-path/{test_user.id}",
        headers=auth_headers,
    )
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_learning_path_pro_user_success(client: AsyncClient, admin_user, admin_headers):
    """Pro user gets personalized learning path (mocked)."""
    mock_response = MagicMock()
    mock_response.content = [MagicMock(text='{"focus_area": "React Hooks", "reason": "Low scores in recent interviews", "priority_topics": ["useEffect", "useState"], "recommendations": [{"action": "Review useEffect patterns", "type": "study", "estimated_time": "30 minutes"}], "estimated_improvement": "+15% in React interviews", "readiness_assessment": "Intermediate level"}')]
    mock_response.usage = MagicMock(input_tokens=300, output_tokens=200)

    with patch("app.services.premium._get_client") as mock_client:
        mock_client.return_value.messages.create.return_value = mock_response
        response = await client.get(
            f"/api/v1/premium/learning-path/{admin_user.id}",
            headers=admin_headers,
        )
    assert response.status_code == 200
    data = response.json()
    assert "focus_area" in data
    assert "priority_topics" in data
    assert "recommendations" in data
    assert len(data["recommendations"]) > 0
    assert data["cost"]["feature"] == "learning_path"


@pytest.mark.asyncio
async def test_learning_path_other_user_403(client: AsyncClient, admin_user, admin_headers):
    """Pro user cannot access another user's learning path."""
    response = await client.get(
        "/api/v1/premium/learning-path/99999",
        headers=admin_headers,
    )
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_evaluate_answer_llm_unavailable_503(client: AsyncClient, admin_user, admin_headers):
    """When LLM API is unavailable, return 503."""
    with patch("app.services.premium._get_client") as mock_client:
        mock_client.side_effect = RuntimeError("ANTHROPIC_API_KEY not configured")
        response = await client.post(
            "/api/v1/premium/evaluate-answer",
            headers=admin_headers,
            json={
                "question_text": "What is React?",
                "answer_text": "A JS library.",
                "domain": "react",
            },
        )
    assert response.status_code == 503
