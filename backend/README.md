# InterviewIQ — Phase 1 Backend

Session-based deterministic backend for InterviewIQ, a Universal AI Interview Coach.

**Zero-LLM Architecture**: Backend performs ZERO LLM API calls. All AI intelligence lives in ChatGPT. The backend handles structure, sessions, tracking, and control.

## Quick Start

```bash
# 1. Create virtual environment
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL and SECRET_KEY

# 4. Run server
uvicorn app.main:app --reload

# 5. Open API docs
# http://localhost:8000/docs
```

## API Overview

| Group | Endpoints | Auth |
|-------|----------|------|
| Auth | POST /auth/register, /auth/login | Public |
| Users | GET/PUT /users/{id}, POST /users/onboard, /users/{id}/resume | JWT |
| Content | GET /content/domains/*, /content/search | JWT |
| Interviews | POST/GET /interviews/*, answers, complete, debrief, replay, difficulty | JWT |
| Practice | GET/POST /practice/daily/{user_id}/* | JWT |
| Progress | GET /progress/{user_id}/*, skill-radar, history, achievements, readiness, next-steps | JWT |
| Leaderboard | GET /leaderboard, /leaderboard/weekly | JWT |
| Access | GET /access/check, /access/plans | JWT/Public |
| Admin | CRUD /admin/domains, concepts, questions, features, analytics | JWT+Admin |
| Premium | POST /premium/evaluate-answer, GET /premium/learning-path/{user_id} | Stub (501) |

**Base URL**: `/api/v1/`

## Tech Stack

- **Python 3.11+** with FastAPI
- **SQLAlchemy 2.0** async ORM with PostgreSQL
- **Pydantic v2** for request/response validation
- **JWT** authentication with bcrypt password hashing
- **pytest + httpx** for testing (60 tests, 100% pass)

## Running Tests

```bash
python -m pytest tests/ -v
```

## Project Structure

```
backend/
├── app/
│   ├── main.py           # FastAPI app + router registration
│   ├── config.py          # Pydantic Settings
│   ├── database.py        # SQLAlchemy engine + session
│   ├── routers/           # 10 route modules
│   ├── models/            # ORM models, schemas, enums
│   ├── services/          # Business logic
│   └── middleware/         # Auth, admin, premium, rate limiter
├── tests/                 # 10 test modules
├── alembic/               # Database migrations
├── requirements.txt
└── Dockerfile
```
