---
name: api-endpoint-builder
description: |
  Create FastAPI endpoints with consistent structure, validation, error handling, and OpenAPI docs.
  This skill should be used when building API routes for InterviewIQ backend, creating new endpoints,
  or adding CRUD operations for domains, quizzes, progress, or premium features.
---

# API Endpoint Builder

Create consistent, well-structured FastAPI endpoints for the InterviewIQ backend.

## What This Skill Does

- Generates FastAPI endpoint code with Pydantic models, validation, and error handling
- Follows consistent patterns across all API routes
- Produces OpenAPI/Swagger documentation automatically
- Separates Phase 1 (deterministic) and Phase 2 (hybrid/premium) routes
- Includes response models, status codes, and error taxonomy

## What This Skill Does NOT Do

- Add LLM calls to Phase 1 endpoints (zero-LLM compliance)
- Create frontend code (backend only)
- Deploy the API
- Handle database migrations (separate concern)

---

## Before Implementation

| Source | Gather |
|--------|--------|
| **Codebase** | Existing endpoints, models, and project structure in `backend/` |
| **Conversation** | Which endpoint to create, HTTP method, request/response shape |
| **Skill References** | FastAPI patterns from `references/fastapi-patterns.md` |
| **User Guidelines** | Zero-LLM for Phase 1 routes, premium-gated for Phase 2 |

---

## Workflow

1. **Identify endpoint** — Method, path, purpose, phase (1 or 2)
2. **Define models** — Pydantic request/response models
3. **Write route** — FastAPI route with proper decorators
4. **Add validation** — Input validation, auth checks, freemium gate
5. **Add error handling** — Consistent error responses
6. **Add OpenAPI metadata** — Summary, description, tags, response models
7. **Write test** — Basic test for the endpoint

---

## Endpoint Structure Pattern

```python
from fastapi import APIRouter, HTTPException, Depends, Query
from pydantic import BaseModel, Field
from typing import Optional

router = APIRouter(prefix="/domains", tags=["domains"])

# --- Models ---

class DomainResponse(BaseModel):
    id: str
    name: str
    description: str
    order: int
    free_tier: bool

    class Config:
        json_schema_extra = {
            "example": {
                "id": "javascript",
                "name": "JavaScript",
                "description": "Core JavaScript for interviews",
                "order": 3,
                "free_tier": True
            }
        }

# --- Routes ---

@router.get(
    "/",
    response_model=list[DomainResponse],
    summary="List all skill domains",
    description="Returns all available interview preparation domains."
)
async def list_domains():
    """List all skill domains available for interview preparation."""
    # Deterministic: fetch from storage, no LLM
    ...

@router.get(
    "/{domain_id}",
    response_model=DomainResponse,
    summary="Get domain details",
    responses={404: {"description": "Domain not found"}}
)
async def get_domain(domain_id: str):
    """Get details for a specific interview domain."""
    ...
```

## Error Taxonomy

| Status Code | When | Response Body |
|-------------|------|---------------|
| 200 | Success | Response model |
| 201 | Created | Created resource |
| 400 | Bad request (validation) | `{"detail": "Invalid input: ..."}` |
| 401 | Not authenticated | `{"detail": "Authentication required"}` |
| 403 | Forbidden (freemium gate) | `{"detail": "Premium feature. Upgrade to access."}` |
| 404 | Not found | `{"detail": "Resource not found"}` |
| 500 | Server error | `{"detail": "Internal server error"}` |

## Router Organization

```
backend/
├── app/
│   ├── main.py              # FastAPI app + router includes
│   ├── routers/
│   │   ├── domains.py       # GET /domains, /domains/{id}, etc.
│   │   ├── quiz.py          # POST /quiz/{id}/submit
│   │   ├── progress.py      # GET/PUT /progress/{user_id}
│   │   ├── search.py        # GET /search
│   │   ├── access.py        # GET /access/check
│   │   └── premium.py       # POST /premium/* (Phase 2)
│   ├── models/
│   │   ├── domain.py        # Domain Pydantic models
│   │   ├── quiz.py          # Quiz models
│   │   ├── progress.py      # Progress models
│   │   └── premium.py       # Premium feature models
│   ├── services/
│   │   ├── content.py       # R2 content fetching
│   │   ├── grading.py       # Rule-based quiz grading
│   │   ├── progress.py      # Progress tracking logic
│   │   └── premium.py       # LLM integration (Phase 2 ONLY)
│   └── middleware/
│       ├── auth.py          # Authentication
│       └── premium_gate.py  # Premium access check
```

---

## Key Principles

1. **Phase 1 = zero LLM** — No `import anthropic`, no `openai.chat.completions`, no LLM anywhere in Phase 1 routes
2. **Pydantic everywhere** — Every request and response has a typed model
3. **OpenAPI first** — Every route has summary, description, response models, and examples
4. **Consistent errors** — Use the error taxonomy above, always return `{"detail": "..."}`
5. **Router separation** — Phase 2 premium routes in separate `premium.py` router

---

## Output Checklist

- [ ] Endpoint follows FastAPI best practices
- [ ] Pydantic models for request and response
- [ ] Proper HTTP status codes
- [ ] Error handling with consistent format
- [ ] OpenAPI metadata (summary, description, tags)
- [ ] Phase 1 routes have ZERO LLM imports/calls
- [ ] Phase 2 routes are in separate premium router

---

## Reference Files

| File | When to Read |
|------|--------------|
| `references/fastapi-patterns.md` | For FastAPI-specific patterns and dependency injection |
