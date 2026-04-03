# Quickstart: Phase 1 Backend

## Prerequisites

- Python 3.11+
- PostgreSQL 15+ (or Neon/Supabase free tier)
- Git

## Setup

```bash
# 1. Clone and enter backend directory
cd backend

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or: venv\Scripts\activate  # Windows

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment
cp .env.example .env
# Edit .env with your database URL and secret key:
#   DATABASE_URL=postgresql+asyncpg://user:pass@host:5432/interviewiq
#   SECRET_KEY=your-secret-key-here
#   CORS_ORIGINS=http://localhost:3000

# 5. Run database migrations
alembic upgrade head

# 6. Start development server
uvicorn app.main:app --reload --port 8000
```

## Verify

- API docs: http://localhost:8000/docs (Swagger UI)
- Health check: `curl http://localhost:8000/api/v1/health`
- Register: `curl -X POST http://localhost:8000/api/v1/auth/register -H "Content-Type: application/json" -d '{"name":"Test","email":"test@test.com","password":"password123"}'`

## Running Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app --cov-report=term-missing

# Run specific test file
pytest tests/test_auth.py -v
```

## Project Structure

```
backend/
├── app/
│   ├── main.py          # FastAPI app entry point
│   ├── config.py        # Settings from .env
│   ├── database.py      # SQLAlchemy setup
│   ├── routers/         # API route handlers (10 modules)
│   ├── models/          # ORM models + Pydantic schemas
│   ├── services/        # Business logic (8 modules)
│   └── middleware/       # Auth, admin, rate limiting (4 modules)
├── alembic/             # Database migrations
├── tests/               # pytest test suite
├── requirements.txt
└── .env.example
```

## Key Conventions

- **API prefix**: All endpoints under `/api/v1/`
- **Auth**: JWT Bearer token in `Authorization` header
- **Errors**: `{"detail": "message"}` with standard HTTP status codes
- **Pagination**: `?page=1&page_size=20` (max 100)
- **Zero-LLM**: No LLM imports or calls anywhere except `premium.py` stubs
