---
name: test-writer
description: |
  Generate comprehensive API tests for FastAPI endpoints using pytest and TestClient.
  This skill should be used when writing tests for backend endpoints, validating API behavior,
  testing error handling, or ensuring quiz grading and progress tracking work correctly.
---

# Test Writer

Generate consistent, comprehensive pytest tests for InterviewIQ FastAPI endpoints.

## What This Skill Does

- Writes pytest tests for every backend API endpoint
- Tests happy paths, error cases, edge cases, and auth/premium gating
- Uses FastAPI TestClient for HTTP-level testing
- Generates fixtures for reusable test data
- Validates response models, status codes, and error formats

## What This Skill Does NOT Do

- Write frontend tests (backend API only)
- Run tests (use `pytest` command)
- Set up CI/CD pipelines
- Test LLM output quality (Phase 2 premium tests are integration-level)

---

## Before Implementation

| Source | Gather |
|--------|--------|
| **Codebase** | Existing endpoints in `backend/app/routers/`, models in `backend/app/models/` |
| **Conversation** | Which endpoints to test, specific edge cases |
| **Skill References** | Test patterns from `references/test-patterns.md` |
| **User Guidelines** | Every endpoint must have tests before merging |

---

## Workflow

1. **Read endpoint** — Understand the route, method, models, and business logic
2. **Identify test cases** — Happy path, validation errors, not found, auth, edge cases
3. **Create fixtures** — Reusable test data and mocks
4. **Write tests** — One test function per case, descriptive names
5. **Verify coverage** — Check all response codes and branches are tested

---

## Test Structure

```python
# tests/test_{router_name}.py

import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

# --- Fixtures ---

@pytest.fixture
def sample_domain():
    return {
        "id": "javascript",
        "name": "JavaScript",
        "description": "Core JS for interviews",
        "order": 3,
        "free_tier": True
    }

# --- Tests ---

class TestListDomains:
    """Tests for GET /domains"""

    def test_returns_200(self):
        response = client.get("/domains")
        assert response.status_code == 200

    def test_returns_list(self):
        response = client.get("/domains")
        data = response.json()
        assert isinstance(data, list)

    def test_domains_have_required_fields(self):
        response = client.get("/domains")
        data = response.json()
        for domain in data:
            assert "id" in domain
            assert "name" in domain
            assert "free_tier" in domain


class TestGetDomain:
    """Tests for GET /domains/{id}"""

    def test_valid_domain_returns_200(self):
        response = client.get("/domains/javascript")
        assert response.status_code == 200

    def test_invalid_domain_returns_404(self):
        response = client.get("/domains/nonexistent")
        assert response.status_code == 404

    def test_404_has_detail_message(self):
        response = client.get("/domains/nonexistent")
        assert "detail" in response.json()
```

## Test Categories Per Endpoint

| Category | What to Test | Example |
|----------|-------------|---------|
| **Happy path** | Normal successful request | GET /domains returns list |
| **Not found** | Resource doesn't exist | GET /domains/fake → 404 |
| **Validation** | Bad input rejected | POST /quiz/submit with empty body → 400 |
| **Auth** | Unauthenticated blocked | GET /progress without token → 401 |
| **Premium gate** | Free user blocked from premium | POST /premium/evaluate → 403 |
| **Edge cases** | Boundary values, empty states | GET /domains when no content loaded |
| **Idempotency** | Same request twice = same result | PUT /progress twice |

## Naming Convention

```
test_{what_it_tests}_{expected_outcome}

Examples:
test_list_domains_returns_200
test_get_domain_not_found_returns_404
test_submit_quiz_wrong_answer_returns_incorrect
test_premium_without_auth_returns_401
test_progress_update_increments_streak
```

---

## Key Principles

1. **One assertion per test** (preferred) — Makes failures easy to diagnose
2. **Descriptive names** — Test name should explain what's being tested
3. **Independent tests** — No test depends on another test's state
4. **Test the API, not internals** — Use TestClient HTTP calls, not direct function calls
5. **Every status code** — If the endpoint can return 200, 400, 404, test all of them

---

## Output Checklist

- [ ] All endpoint status codes have tests
- [ ] Happy path tested
- [ ] Error cases tested (400, 401, 403, 404)
- [ ] Response body shape validated
- [ ] Fixtures used for reusable test data
- [ ] Test names are descriptive
- [ ] Tests are independent (no shared state)

---

## Reference Files

| File | When to Read |
|------|--------------|
| `references/test-patterns.md` | For advanced test patterns (parameterized, async, mocking) |
