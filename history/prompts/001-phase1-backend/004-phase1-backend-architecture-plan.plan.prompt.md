---
id: 004
title: Phase 1 Backend Architecture Plan
stage: plan
date: 2026-04-03
surface: agent
model: claude-opus-4-6
feature: 001-phase1-backend
branch: 001-phase1-backend
user: Shehroz Hanif
command: /sp.plan
labels: ["plan", "phase1", "backend", "fastapi", "architecture", "data-model", "openapi"]
links:
  spec: specs/001-phase1-backend/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-phase1-backend/plan.md
  - specs/001-phase1-backend/research.md
  - specs/001-phase1-backend/data-model.md
  - specs/001-phase1-backend/quickstart.md
  - specs/001-phase1-backend/contracts/openapi.yaml
tests:
  - null
---

## Prompt

/sp.plan

User invoked architecture planning for Phase 1 Backend. No additional input provided.

## Response snapshot

Generated complete Phase 1 Backend architecture plan with 5 artifacts:

**plan.md** — Main implementation plan with:
- Technical context (Python 3.11+, FastAPI, SQLAlchemy 2.0, PostgreSQL)
- Constitution check: ALL 10 PRINCIPLES PASS
- Project structure (layered: routers → services → models, 10 router modules, 8 service modules, 4 middleware)
- 8 Architecture decisions: JWT auth, SQLAlchemy async, local JSON cache, rule-based adaptive difficulty, in-memory rate limiting, regex resume parsing, hybrid scoring, session state machine
- API design principles (versioned /api/v1/, pagination, consistent errors)
- Middleware stack (rate limiter → JWT auth → route handler, with admin/premium gates)

**research.md** — 8 technology decisions with rationale and alternatives considered:
1. FastAPI + SQLAlchemy async (over Django, Flask, Litestar)
2. python-jose + bcrypt (over PyJWT, passlib)
3. PostgreSQL via Neon (over Supabase, SQLite, MySQL)
4. Alembic migrations
5. In-memory JSON cache (over R2, DB, Redis)
6. In-memory sliding window rate limiting
7. Regex-based resume parsing (ML forbidden by Zero-LLM)
8. pytest + httpx with SQLite in-memory test DB

**data-model.md** — Complete database schema:
- 9 tables: users, user_resumes, interviews, interview_answers, user_skills, user_streaks, achievements, leaderboard_scores, feature_flags
- All columns with types, constraints, indexes
- State machine for interviews (active → completed/abandoned → closed)
- Achievement catalog (10 predefined badges)
- Validation rules

**contracts/openapi.yaml** — Full OpenAPI 3.1 specification:
- ~50 endpoints across 9 tag groups
- Complete request/response schemas (30+ schema definitions)
- Auth, pagination, error handling patterns
- All endpoints from spec mapped to paths

**quickstart.md** — Developer setup guide:
- Prerequisites, setup steps, verification, test commands

Agent context updated: CLAUDE.md now includes Python 3.11+, FastAPI, SQLAlchemy, PostgreSQL technology context.

## Outcome

- Impact: Complete architecture for Phase 1 Backend ready for task breakdown.
- Tests: N/A (design artifacts, not code)
- Files: plan.md, research.md, data-model.md, quickstart.md, contracts/openapi.yaml
- Next prompts: `/sp.tasks` to break plan into atomic work units
- Reflection: All constitution gates pass. Zero-LLM enforced throughout. 8 key decisions documented with rationale.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Constitution check PASS (all 10 principles)
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
