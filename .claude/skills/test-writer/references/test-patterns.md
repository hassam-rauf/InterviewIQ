# Advanced Test Patterns

## Parameterized Tests

```python
import pytest

@pytest.mark.parametrize("domain_id,expected_status", [
    ("javascript", 200),
    ("react", 200),
    ("nonexistent", 404),
    ("", 404),
])
def test_get_domain(domain_id, expected_status):
    response = client.get(f"/domains/{domain_id}")
    assert response.status_code == expected_status
```

## Quiz Submission Tests

```python
class TestQuizSubmit:
    """Tests for POST /quiz/{id}/submit"""

    def test_correct_answer(self):
        response = client.post("/quiz/js-q001/submit", json={"answer": "B"})
        assert response.status_code == 200
        data = response.json()
        assert data["correct"] is True

    def test_wrong_answer(self):
        response = client.post("/quiz/js-q001/submit", json={"answer": "A"})
        assert response.status_code == 200
        data = response.json()
        assert data["correct"] is False
        assert "explanation" in data

    def test_invalid_option(self):
        response = client.post("/quiz/js-q001/submit", json={"answer": "Z"})
        assert response.status_code == 400

    def test_missing_answer(self):
        response = client.post("/quiz/js-q001/submit", json={})
        assert response.status_code == 422  # Pydantic validation
```

## Progress Tests

```python
class TestProgress:
    """Tests for GET/PUT /progress/{user_id}"""

    def test_get_progress_new_user(self):
        response = client.get("/progress/new-user-123")
        assert response.status_code == 200
        data = response.json()
        assert data["streak"] == 0

    def test_update_progress(self):
        update = {"domain": "javascript", "score": 80}
        response = client.put("/progress/user-123", json=update)
        assert response.status_code == 200

    def test_streak_increments(self):
        # Submit progress today
        client.put("/progress/user-123", json={"domain": "javascript", "score": 80})
        response = client.get("/progress/user-123")
        data = response.json()
        assert data["streak"] >= 1
```

## Premium Gate Tests

```python
class TestPremiumGate:
    """Tests for premium-gated endpoints"""

    def test_no_auth_returns_401(self):
        response = client.post("/premium/evaluate-answer", json={"answer": "test"})
        assert response.status_code == 401

    def test_free_user_returns_403(self):
        headers = {"Authorization": "Bearer free-user-token"}
        response = client.post(
            "/premium/evaluate-answer",
            json={"answer": "test"},
            headers=headers
        )
        assert response.status_code == 403

    def test_premium_user_returns_200(self):
        headers = {"Authorization": "Bearer premium-user-token"}
        response = client.post(
            "/premium/evaluate-answer",
            json={"answer": "Closures are..."},
            headers=headers
        )
        assert response.status_code == 200
```

## Async Test Pattern

```python
import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.mark.anyio
async def test_async_endpoint():
    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test"
    ) as ac:
        response = await ac.get("/domains")
        assert response.status_code == 200
```

## conftest.py Pattern

```python
# tests/conftest.py
import pytest
from fastapi.testclient import TestClient
from app.main import app

@pytest.fixture(scope="session")
def client():
    return TestClient(app)

@pytest.fixture
def auth_headers():
    return {"Authorization": "Bearer test-token"}

@pytest.fixture
def premium_headers():
    return {"Authorization": "Bearer premium-test-token"}
```
