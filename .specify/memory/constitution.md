<!--
Sync Impact Report
===========================
Version change: 0.0.0 → 1.0.0 (MAJOR — initial ratification)
Modified principles: N/A (first version)
Added sections:
  - Core Principles (10 principles)
  - Technical Standards
  - Development Workflow
  - Governance
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md — ✅ compatible (Constitution Check section exists)
  - .specify/templates/spec-template.md — ✅ compatible (requirements/acceptance format aligns)
  - .specify/templates/tasks-template.md — ✅ compatible (phase structure supports our workflow)
Follow-up TODOs: None
-->

# InterviewIQ Constitution

## Core Principles

### I. Zero-Backend-LLM (NON-NEGOTIABLE)

Phase 1 backend MUST contain ZERO LLM API calls, ZERO RAG summarization,
ZERO prompt orchestration, and ZERO agent loops. All intelligence lives in
ChatGPT. Violation results in **hackathon disqualification**.

- No imports of `openai`, `anthropic`, `langchain`, `litellm`, or any LLM SDK
  in Phase 1 code (except `routers/premium.py` and `services/premium.py`)
- No HTTP calls to LLM endpoints from backend
- No prompt strings or template construction in Phase 1 files
- `zero-llm-validator` skill MUST pass before every commit
- Backend is purely deterministic: serve content, track sessions, grade MCQs,
  enforce access control

**Rationale:** Hackathon Section 5.4 — immediate disqualification for any
backend LLM calls in Phase 1. This is the single most critical constraint.

### II. Universal Design

The system MUST work for ANY professional field — not just tech. A mechanical
engineer, commerce student, doctor, or lawyer MUST receive the same quality
coaching as a frontend developer.

- ChatGPT generates domain-specific questions from its own knowledge
- Pre-stored R2 content exists ONLY for 7 tech domains (bonus, not dependency)
- No domain-specific logic hardcoded in backend — domain is a string parameter
- Dynamic Persona Engineering (3-layer prompt) adapts to any field
- All APIs accept arbitrary domain strings, not enum-locked values

**Rationale:** Universal design proves the Digital FTE thesis (Section 2) —
a tutor that works for any field at 168 hours/week is more valuable than one
locked to a single course topic.

### III. Session-Based Architecture

Every interview MUST be a tracked session with full answer history stored in
PostgreSQL. No stateless fire-and-forget interactions.

- `POST /interviews` creates a session with unique ID
- Every answer stored via `POST /interviews/{id}/answers`
- Session maintains state: active/completed/abandoned, running score,
  difficulty level, question count
- Sessions are resumable — user can disconnect and return later
- Debrief and replay are available for any completed session

**Rationale:** Session tracking enables adaptive difficulty, progress
analytics, skill radar, replay, and the "Real Interview Behavior" feature.
Without sessions, none of the intelligence features work.

### IV. Python Standards

All backend code MUST follow these standards:

- Python 3.11+ required
- Type hints on all function signatures (parameters and return types)
- Pydantic v2 models for all request/response schemas
- Async functions where I/O is involved (database, external calls)
- No `# type: ignore` without inline justification
- Imports organized: stdlib, third-party, local (isort compatible)

**Rationale:** Type hints and Pydantic models generate OpenAPI docs
automatically, catch bugs at development time, and are required by the
hackathon for API documentation (Section 10.1).

### V. API Standards

All endpoints MUST follow consistent patterns:

- RESTful resource naming: nouns for resources, verbs via HTTP methods
- Consistent error format: `{"detail": "Human-readable message"}`
- Standard HTTP status codes: 200, 201, 400, 401, 403, 404, 422, 500
- Pydantic models for request validation (auto 422 on invalid input)
- OpenAPI documentation auto-generated at `/docs` endpoint
- CORS configured for allowed origins only
- Rate limiting: 10 interviews/hour for free tier

**Rationale:** Hackathon judging includes API documentation quality
(Section 10.1) and architecture correctness. Consistent APIs score higher
on Feature Completeness and Web Frontend Quality criteria.

### VI. Testing Discipline

Every API endpoint MUST have tests. No untested endpoints ship.

- pytest + TestClient for all FastAPI endpoints
- Happy path test for every endpoint (correct input → correct output)
- Error case tests: 400 (bad input), 401 (no auth), 403 (wrong tier),
  404 (not found)
- Test fixtures in `conftest.py` for reusable test data
- Tests MUST run without external dependencies (no real DB in CI;
  use SQLite or mocked DB)
- `zero-llm-validator` tests verify no LLM imports leak into Phase 1

**Rationale:** Hackathon judges verify features via "Functional testing"
and "Checklist verification" (Section 10). Untested code risks demo
failures that lose points.

### VII. Content Quality

Pre-stored interview content (R2) MUST be factually accurate and follow
exact JSON schemas.

- `concepts.json`: minimum 10 concepts per tech domain
- `questions.json`: minimum 20 MCQ questions per domain with answer keys,
  explanations, and difficulty levels
- `tips.json`: minimum 5 interview tips per domain
- All content validated against schemas defined in `content-generator` skill
- Company profiles (Google, Amazon, Meta, Startup) MUST reflect real
  interview patterns, not generic advice

**Rationale:** Content Delivery is hackathon feature #1 (Section 5.3).
Poor content quality directly impacts ChatGPT App Quality scoring (10 pts).

### VIII. Security

No secrets in code. No unauthorized access. No data leaks.

- All secrets (DB credentials, JWT secret, API keys) in `.env` file
- `.env` MUST be in `.gitignore` — never committed
- JWT authentication on all protected routes
- Admin routes require `role == "admin"` check via `admin_gate.py`
- Premium routes require tier check via `premium_gate.py`
- Input validation via Pydantic on all user-facing endpoints
- No SQL injection: use parameterized queries via SQLAlchemy ORM
- Password hashing via bcrypt — never store plaintext

**Rationale:** OWASP top 10 compliance is baseline. Hackathon judges
perform code review (Section 10.1) and will flag security issues.

### IX. Performance

The system MUST be responsive under load.

- API response time < 500ms for all deterministic endpoints (p95)
- Content served from R2/cache — no on-the-fly generation in Phase 1
- Database queries optimized with proper indexes on: user_id, interview_id,
  domain, created_at
- Pagination on list endpoints (interviews history, leaderboard, admin lists)
- Connection pooling for PostgreSQL

**Rationale:** Cost Efficiency scoring (5 pts in Phase 1, 5 pts in Phase 3)
evaluates scalability. Slow APIs degrade ChatGPT App and Web Frontend
quality scores.

### X. Frontend Standards (Phase 3)

The Next.js web app MUST be production-quality.

- TypeScript strict mode — no `any` types
- Proper typing for all API responses (matching Pydantic models)
- Responsive design: mobile-first, works on 320px to 1920px
- Accessible: semantic HTML, ARIA labels, keyboard navigable
- Error boundaries: graceful fallbacks, not white screens
- API client with retry logic (3 attempts, exponential backoff)
- Offline handling: cached daily practice, retry queue for failed writes

**Rationale:** Web Frontend Quality is 10 points in Phase 1 and 10 points
in Phase 3 (Section 10). Responsive design and accessibility are explicitly
evaluated via "UX testing + responsiveness."

## Technical Standards

### Stack

| Layer | Technology | Version |
|---|---|---|
| Backend Framework | FastAPI | Latest stable |
| Language | Python | 3.11+ |
| Database | PostgreSQL (Neon/Supabase) | 15+ |
| ORM | SQLAlchemy | 2.0+ |
| Auth | JWT (python-jose + bcrypt) | Latest |
| Content Storage | Cloudflare R2 | N/A |
| Web Frontend | Next.js + React | 14+ |
| Frontend Language | TypeScript | 5.0+ strict |
| LLM (Phase 2 only) | Claude Sonnet | Latest |
| ChatGPT App | OpenAI Apps SDK | Latest |

### Hybrid Intelligence Rules (Phase 2)

- Maximum 2 LLM-powered features: LLM-Graded Assessments + Adaptive
  Learning Path
- LLM code MUST exist ONLY in `routers/premium.py` and `services/premium.py`
- All hybrid features MUST be premium-gated (Pro tier, $19.99/mo)
- All hybrid features MUST be user-initiated (never auto-triggered)
- Per-user LLM cost MUST be tracked and logged
- Estimated cost per request: ~$0.014 (grading), ~$0.018 (adaptive path)

### Database Conventions

- Table names: snake_case, plural (e.g., `users`, `interviews`,
  `interview_answers`)
- Primary keys: `id` (UUID or auto-increment integer)
- Foreign keys: `<table_singular>_id` (e.g., `user_id`, `interview_id`)
- Timestamps: `created_at`, `updated_at` with timezone
- JSON columns for flexible data: `parsed_skills`, `star_coverage`,
  `strengths`, `weaknesses`
- Indexes on all foreign keys and frequently queried columns

## Development Workflow

### SpecifyPlus Cascade (Mandatory)

Every feature follows this strict order. No skipping steps.

```
Constitution → Specify → Clarify → Plan → Tasks → Analyze → Checklist → Implement → Ship
```

1. **Constitution** (this file) — locked in git before any feature work
2. **Specify** (`/sp.specify`) — WHAT are we building?
3. **Clarify** (`/sp.clarify`) — resolve ambiguities
4. **Plan** (`/sp.plan`) — HOW will we build it?
5. **Tasks** (`/sp.tasks`) — atomic work units
6. **Analyze** (`/sp.analyze`) — spec-plan-tasks alignment check
7. **Checklist** (`/sp.checklist`) — validation criteria
8. **Implement** (`/sp.implement`) — build with checkpoints
9. **Ship** (`/sp.git.commit_pr`) — commit and PR

### Code Review Gates

Before any code merges:

- [ ] `zero-llm-validator` passes (Phase 1 code)
- [ ] All pytest tests pass
- [ ] No hardcoded secrets
- [ ] Pydantic models for all request/response schemas
- [ ] Type hints on all functions
- [ ] API docs render correctly at `/docs`

### Commit Standards

- Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`
- One logical change per commit
- PHR (Prompt History Record) created for every significant interaction

### Skills Usage (Mandatory)

- Creating skills → use `skill-creator-pro`
- Fetching docs → use `context7-efficient`
- Building endpoints → use `api-endpoint-builder`
- Writing tests → use `test-writer`
- Generating content → use `content-generator`
- Before committing Phase 1 → run `zero-llm-validator`

## Governance

This constitution is the supreme authority for the InterviewIQ project.
All code, architecture decisions, and development practices MUST comply.

### Amendment Procedure

1. Propose amendment with rationale
2. Review against hackathon requirements (requirment.md)
3. Document change in constitution with version bump
4. Update dependent templates if affected
5. Commit with message: `docs: amend constitution to vX.Y.Z`

### Versioning Policy

- **MAJOR**: Principle removed, redefined, or backward-incompatible change
- **MINOR**: New principle or section added, material expansion
- **PATCH**: Clarification, wording fix, typo correction

### Compliance Review

- Every PR MUST be checked against this constitution
- `zero-llm-validator` MUST run before every Phase 1 commit
- Architecture decisions MUST reference relevant principles
- Deviations MUST be documented in ADRs with justification

**Version**: 1.0.0 | **Ratified**: 2026-04-03 | **Last Amended**: 2026-04-03
