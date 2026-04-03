import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_evaluate_answer_501(client: AsyncClient):
    response = await client.post("/api/v1/premium/evaluate-answer")
    assert response.status_code == 501
    assert "Phase 2" in response.json()["detail"]


@pytest.mark.asyncio
async def test_learning_path_501(client: AsyncClient):
    response = await client.get("/api/v1/premium/learning-path/1")
    assert response.status_code == 501
    assert "Phase 2" in response.json()["detail"]
