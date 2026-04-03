# Research: Phase 1 Backend

**Date**: 2026-04-03 | **Branch**: `001-phase1-backend`

## Technology Decisions

### 1. FastAPI + SQLAlchemy Async

- **Decision**: FastAPI with SQLAlchemy 2.0 async engine
- **Rationale**: FastAPI provides automatic OpenAPI docs (hackathon requirement), Pydantic v2 integration for request/response validation, and native async support. SQLAlchemy 2.0 provides type-safe ORM with async session support.
- **Alternatives considered**:
  - Django REST Framework — heavier, slower startup, ORM not async-native
  - Flask + SQLAlchemy — no auto-OpenAPI, more boilerplate
  - Litestar — less community adoption, fewer examples

### 2. Authentication: python-jose + bcrypt

- **Decision**: JWT via python-jose, password hashing via bcrypt
- **Rationale**: Stateless auth fits API-first architecture. bcrypt is industry standard for password hashing. python-jose is the most common JWT library for FastAPI.
- **Alternatives considered**:
  - PyJWT — simpler but less feature-rich
  - passlib[bcrypt] — wrapper adds complexity, direct bcrypt is sufficient
  - OAuth2 with third-party provider — unnecessary complexity for hackathon

### 3. Database: PostgreSQL via Neon

- **Decision**: PostgreSQL 15+ hosted on Neon (free tier)
- **Rationale**: Neon provides serverless PostgreSQL with connection pooling, free tier is sufficient for hackathon. PostgreSQL supports JSON columns for flexible data (parsed_skills, star_coverage, etc.).
- **Alternatives considered**:
  - Supabase — also viable, but Neon's serverless model is simpler
  - SQLite — insufficient for concurrent access in production
  - MySQL — lacks JSON column features needed for flexible data

### 4. Migration Tool: Alembic

- **Decision**: Alembic for database migrations
- **Rationale**: Native SQLAlchemy integration, auto-generates migrations from model changes, standard tool for FastAPI projects.
- **Alternatives considered**:
  - Manual SQL migrations — error-prone, no rollback tracking
  - Django-style auto-migrations — not available outside Django

### 5. Content Loading: In-memory JSON cache

- **Decision**: Load JSON files from `content/` directory at startup, cache in Python dict
- **Rationale**: Pre-stored content is small (~7 domains × 3 files), fits in memory. Avoids R2 SDK dependency in Phase 1. File structure mirrors R2 path for future migration.
- **Alternatives considered**:
  - Cloudflare R2 direct — adds SDK dependency, network latency, overkill for Phase 1
  - Database storage — adds migration complexity for static content
  - Redis cache — unnecessary external dependency for small dataset

### 6. Rate Limiting: In-memory sliding window

- **Decision**: Python dict with timestamps, sliding 1-hour window per user
- **Rationale**: Simple, no external dependency. Sufficient for hackathon demo. Resets on restart (acceptable).
- **Alternatives considered**:
  - slowapi (FastAPI rate limiting library) — viable alternative, adds dependency
  - Redis-based — overkill, adds infrastructure
  - Database-based — slower, unnecessary writes

### 7. Resume Parsing: Regex-based extraction

- **Decision**: Section detection via regex patterns (Skills:, Experience:, Education:), keyword extraction
- **Rationale**: Zero-LLM constraint prohibits ML-based NLP. Basic regex is sufficient because ChatGPT does the real interpretation client-side. Backend just stores structured data.
- **Alternatives considered**:
  - spaCy NER — adds heavy dependency, overkill for text-only input
  - LLM-based parsing — FORBIDDEN by constitution (Zero-LLM)

### 8. Testing: pytest + httpx

- **Decision**: pytest with httpx.AsyncClient for API testing, SQLite in-memory for test DB
- **Rationale**: httpx AsyncClient works with FastAPI's async TestClient. SQLite in-memory is fast for tests and requires no external DB. pytest is the standard Python testing framework.
- **Alternatives considered**:
  - unittest — more verbose, less feature-rich
  - Real PostgreSQL in tests — slower, requires infrastructure
  - Docker-based test DB — unnecessary complexity for hackathon

## No Unresolved Items

All technology choices are resolved. No NEEDS CLARIFICATION items remain.
