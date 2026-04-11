# Implementation Plan: Phase 1 Backend — Session-Based APIs

**Branch**: `001-phase1-backend` | **Date**: 2026-04-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-phase1-backend/spec.md`

## Summary

Build a FastAPI session-based backend for InterviewIQ — a universal AI interview coach. The backend is purely deterministic (Zero-LLM): it handles authentication, content serving, interview session tracking, adaptive difficulty, progress analytics, leaderboard, access control, and admin management. All AI intelligence lives in ChatGPT; the backend provides structure, storage, and control. Supports any professional field via arbitrary domain strings while serving pre-stored content for 7 tech domains.

## Technical Context

**Language/Version**: Python 3.11+
**Primary Dependencies**: FastAPI, SQLAlchemy 2.0+, Pydantic v2, python-jose (JWT), bcrypt, uvicorn, alembic
**Storage**: PostgreSQL 15+ (Neon/Supabase) with connection pooling
**Testing**: pytest + httpx (TestClient), SQLite for test DB
**Target Platform**: Linux server (containerized via Docker)
**Project Type**: Web backend (API server)
**Performance Goals**: <500ms p95 for all endpoints, 100 concurrent users
**Constraints**: Zero LLM imports/calls in Phase 1 code (except premium.py stubs), all secrets via .env
**Scale/Scope**: ~50 endpoints, 9 DB tables, 4 middleware layers, 10 router modules

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Status | Notes |
|---|---|---|---|
| I | Zero-Backend-LLM | PASS | No LLM imports/calls in any Phase 1 file. premium.py is a stub. |
| II | Universal Design | PASS | Domain is an arbitrary string (FR-015). No enum-locked values. |
| III | Session-Based Architecture | PASS | Full session lifecycle: create → answer → complete → debrief → replay. |
| IV | Python Standards | PASS | Python 3.11+, type hints, Pydantic v2, async I/O. |
| V | API Standards | PASS | RESTful, consistent errors, OpenAPI at /docs, CORS, rate limiting. |
| VI | Testing Discipline | PASS | pytest + TestClient for every endpoint. Happy + error cases. |
| VII | Content Quality | PASS | JSON schemas for concepts, questions, tips. Min counts enforced. |
| VIII | Security | PASS | JWT auth, bcrypt passwords, .env secrets, admin gate, input validation. |
| IX | Performance | PASS | <500ms p95, indexes on FKs, pagination, connection pooling. |
| X | Frontend Standards | N/A | Phase 3 concern. |

**Gate Result**: ALL PASS — proceed to design.

## Project Structure

### Documentation (this feature)

```text
specs/001-phase1-backend/
├── plan.md              # This file
├── research.md          # Phase 0 output — technology decisions
├── data-model.md        # Phase 1 output — database schema
├── quickstart.md        # Phase 1 output — dev setup guide
├── contracts/           # Phase 1 output — OpenAPI contracts
│   └── openapi.yaml     # Full API specification
└── tasks.md             # Phase 2 output (/sp.tasks — NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                  # FastAPI app, router includes, CORS, lifespan
│   ├── config.py                # Pydantic Settings (env vars)
│   ├── database.py              # SQLAlchemy engine, session factory, Base
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── auth.py              # POST /auth/register, /auth/login
│   │   ├── users.py             # GET/PUT /users/{id}, POST /users/onboard, resume
│   │   ├── content.py           # GET /content/domains/*, /content/search
│   │   ├── interviews.py        # POST/GET /interviews/*, answers, complete, debrief, replay
│   │   ├── practice.py          # GET/POST /practice/daily/*
│   │   ├── progress.py          # GET /progress/{user_id}/*
│   │   ├── leaderboard.py       # GET /leaderboard, /leaderboard/weekly
│   │   ├── access.py            # GET /access/check, /access/plans
│   │   ├── admin.py             # CRUD /admin/*
│   │   └── premium.py           # Phase 2 stub — /premium/* (empty, no LLM)
│   ├── models/
│   │   ├── __init__.py
│   │   ├── database.py          # SQLAlchemy ORM models (all 9 tables)
│   │   ├── schemas.py           # Pydantic v2 request/response schemas
│   │   └── enums.py             # Shared enums (InterviewMode, Tier, SessionStatus, etc.)
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py              # JWT creation/validation, password hashing
│   │   ├── content.py           # Load and search pre-stored content
│   │   ├── interviews.py        # Session lifecycle, adaptive difficulty, score calc
│   │   ├── grading.py           # Rule-based MCQ grading
│   │   ├── resume_parser.py     # Basic text extraction → structured skills
│   │   ├── progress.py          # Stats, skill radar, readiness, next-steps
│   │   ├── leaderboard.py       # Ranking, weekly reset logic
│   │   ├── practice.py          # Daily challenge generation, streak updates
│   │   └── premium.py           # Phase 2 stub (empty)
│   └── middleware/
│       ├── __init__.py
│       ├── auth.py              # JWT dependency (get_current_user)
│       ├── admin_gate.py        # Depends(require_admin)
│       ├── rate_limiter.py      # Per-user rate limiting
│       └── premium_gate.py      # Depends(require_premium)
├── alembic/
│   ├── alembic.ini
│   ├── env.py
│   └── versions/                # Migration files
├── tests/
│   ├── __init__.py
│   ├── conftest.py              # Test fixtures, SQLite test DB, test client
│   ├── test_auth.py
│   ├── test_users.py
│   ├── test_content.py
│   ├── test_interviews.py
│   ├── test_practice.py
│   ├── test_progress.py
│   ├── test_leaderboard.py
│   ├── test_access.py
│   ├── test_admin.py
│   └── test_premium.py
├── requirements.txt
├── pyproject.toml
├── Dockerfile
├── .env.example
└── README.md
```

**Structure Decision**: Single backend project at `backend/`. FastAPI with layered architecture: routers (HTTP) → services (business logic) → models (ORM + schemas). Middleware as FastAPI dependencies. Alembic for migrations. Tests mirror router structure.

## Architecture Decisions

### 1. Authentication: JWT with bcrypt

- **Decision**: Stateless JWT tokens with bcrypt password hashing
- **Rationale**: No session store needed, scales horizontally, standard for API-first backends
- **Token expiry**: 24 hours (access token), no refresh token in Phase 1
- **Token payload**: `{sub: user_id, role: "user"|"admin", tier: "free"|"premium"|"pro", exp: timestamp}`

### 2. Database: SQLAlchemy 2.0 ORM with async

- **Decision**: SQLAlchemy 2.0 with async engine + Alembic migrations
- **Rationale**: Type-safe queries, auto-migration support, prevents SQL injection via ORM
- **Session management**: Async session factory with dependency injection
- **ID strategy**: Auto-increment integers for all tables (simpler, sufficient for hackathon scale)

### 3. Content Storage: Local JSON files (R2-compatible structure)

- **Decision**: Pre-stored JSON files in `content/` directory, loaded at startup, cached in memory. Admin CRUD writes go to the database; JSON files serve as the initial seed only.
- **Rationale**: Phase 1 doesn't need R2 SDK complexity. JSON files mirror R2 structure for easy migration later. Memory cache gives <10ms content reads. Admin changes persist to PostgreSQL so they survive restarts and don't require file-system writes.
- **Fallback**: If file not found, return 404. No ChatGPT fallback in backend (that's the client's job).
- **Content flow**: On startup, load JSON seed → insert into DB if empty → all reads/writes go through DB thereafter. Admin CRUD operates on DB rows, not JSON files.

### 4. Adaptive Difficulty: Simple rule-based state machine

- **Decision**: Track last 2 answer scores per session. Score > 75 for both → increase difficulty. Score < 50 for both → decrease difficulty. Otherwise → hold.
- **Rationale**: Deterministic, no LLM needed, easily testable. Difficulty stored in session row.
- **Levels**: easy (default for beginner), medium (default for intermediate), hard (default for advanced). Starting level matches user's stated experience.

### 5. Rate Limiting: In-memory per-user counter

- **Decision**: In-memory dictionary with sliding window (1-hour) per user for interview creation
- **Rationale**: Sufficient for hackathon scale. No Redis dependency. Resets on server restart (acceptable).
- **Limit**: 10 interview creations per hour for free tier. No limit for premium/pro.

### 6. Resume Parsing: Keyword-based text extraction

- **Decision**: Simple regex/keyword matching to extract sections (skills, experience, education, target roles)
- **Rationale**: Zero-LLM constraint prohibits ML-based parsing. Basic extraction is sufficient — ChatGPT does the real interpretation on the client side.
- **Input**: Raw text (pasted or extracted from upload). No PDF/DOCX parsing in Phase 1 backend (client extracts text before sending).

### 7. Scoring Architecture: Hybrid (backend MCQ + client open-ended)

- **Decision**: Backend grades MCQs by comparing to stored answer keys. Open-ended answer scores are provided by the client (from ChatGPT) and stored as-is.
- **Rationale**: Zero-LLM constraint means backend cannot evaluate free-form text. Each answer record includes a `score_source` field ("backend" or "client") for transparency.
- **Adaptive difficulty**: Uses scores regardless of source.

### 8. Session State Machine

- **Decision**: Four states with defined transitions:
  ```
  active → completed    (user explicitly ends)
  active → abandoned    (2h inactivity, checked on next access)
  abandoned → active    (user re-activates within 24h)
  abandoned → closed    (24h elapsed, permanent)
  ```
- **One active session per user** enforced at creation time (409 Conflict if active session exists).
- **Inactivity check**: Lazy evaluation — checked when session is accessed, not via background job.

## API Design Principles

- **Base path**: `/api/v1/` prefix on all endpoints
- **Auth**: `Authorization: Bearer <token>` header on protected routes
- **Errors**: `{"detail": "Human-readable message"}` with appropriate HTTP status
- **Pagination**: `?page=1&page_size=20` (default 20, max 100) on list endpoints
- **Sorting**: `?sort_by=created_at&order=desc` where applicable
- **Filtering**: Query params specific to each list endpoint

## Middleware Stack

```
Request → Rate Limiter → JWT Auth → Route Handler → Response
                           ↓
                     Admin Gate (admin routes only)
                     Premium Gate (premium routes only)
```

1. **Rate Limiter**: Checks free-tier interview creation limit (10/hour). Runs before auth to also catch unauthenticated spam.
2. **JWT Auth**: Extracts and validates token, provides `current_user` dependency.
3. **Admin Gate**: Dependency that checks `current_user.role == "admin"`. Returns 403 if not.
4. **Premium Gate**: Dependency that checks `current_user.tier` meets minimum requirement. Returns 403 with upgrade prompt if not.

## Complexity Tracking

No constitution violations detected. No complexity justifications needed.
