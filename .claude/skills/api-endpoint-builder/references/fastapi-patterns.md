# FastAPI Patterns for InterviewIQ

## Dependency Injection

### Auth dependency
```python
from fastapi import Depends, HTTPException, Header

async def get_current_user(authorization: str = Header(...)):
    """Extract and validate user from auth header."""
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid auth header")
    token = authorization.replace("Bearer ", "")
    user = verify_token(token)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid token")
    return user
```

### Premium gate dependency
```python
async def require_premium(user = Depends(get_current_user)):
    """Ensure user has premium access. Use on Phase 2 routes only."""
    if not user.is_premium:
        raise HTTPException(
            status_code=403,
            detail="Premium feature. Upgrade to access."
        )
    return user
```

### Content service dependency
```python
from functools import lru_cache

@lru_cache()
def get_content_service():
    """Singleton content service for R2 access."""
    return ContentService()
```

## Router Registration Pattern

```python
# main.py
from fastapi import FastAPI
from app.routers import domains, quiz, progress, search, access, premium

app = FastAPI(
    title="InterviewIQ API",
    description="AI Interview Coach backend — Zero-LLM Phase 1",
    version="1.0.0"
)

# Phase 1 routes (deterministic)
app.include_router(domains.router)
app.include_router(quiz.router)
app.include_router(progress.router)
app.include_router(search.router)
app.include_router(access.router)

# Phase 2 routes (hybrid, premium-gated)
app.include_router(premium.router)
```

## Testing Pattern

```python
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_list_domains():
    response = client.get("/domains")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

def test_get_domain_not_found():
    response = client.get("/domains/nonexistent")
    assert response.status_code == 404

def test_premium_requires_auth():
    response = client.post("/premium/evaluate-answer")
    assert response.status_code == 401
```

## CORS Configuration

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```
