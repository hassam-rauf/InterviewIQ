# Tasks: Phase 1 Backend — Session-Based APIs

**Input**: Design documents from `/specs/001-phase1-backend/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/openapi.yaml

**Tests**: Included — constitution principle VI (Testing Discipline) requires tests for every endpoint.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Exact file paths based on `backend/app/` structure from plan.md

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create the backend project structure and install all dependencies

- [x] T001 Create backend project directory structure per plan.md: `backend/app/`, `backend/app/routers/`, `backend/app/models/`, `backend/app/services/`, `backend/app/middleware/`, `backend/alembic/`, `backend/tests/`
- [x] T002 Create `backend/pyproject.toml` with project metadata and `backend/requirements.txt` with dependencies: fastapi, uvicorn, sqlalchemy[asyncio], asyncpg, pydantic, pydantic-settings, python-jose[cryptography], bcrypt, alembic, httpx, pytest, pytest-asyncio
- [x] T003 [P] Create `backend/.env.example` with DATABASE_URL, SECRET_KEY, CORS_ORIGINS, JWT_EXPIRY_HOURS placeholders
- [x] T004 [P] Create `backend/Dockerfile` with Python 3.11 base, copy requirements, install deps, run uvicorn

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Implement app config in `backend/app/config.py` — Pydantic Settings class loading DATABASE_URL, SECRET_KEY, CORS_ORIGINS, JWT_EXPIRY_HOURS from environment
- [x] T006 Implement database engine and session factory in `backend/app/database.py` — async SQLAlchemy engine, AsyncSession, get_db dependency, Base declarative class
- [x] T007 Implement all 9 ORM models in `backend/app/models/database.py` — User, UserResume, Interview, InterviewAnswer, UserSkill, UserStreak, Achievement, LeaderboardScore, FeatureFlag with all columns, constraints, indexes, and relationships per data-model.md
- [x] T008 [P] Implement shared enums in `backend/app/models/enums.py` — Tier (free/premium/pro), Role (user/admin), InterviewMode (stress/friendly), SessionStatus (active/completed/abandoned/closed), DifficultyLevel (easy/medium/hard), GoalType (interview_prep/exam_prep/skill_assessment/career_switch), ScoreSource (client/backend), Personality (hr/technical/faang), Company (google/amazon/meta/startup)
- [x] T009 Implement Pydantic v2 request/response schemas in `backend/app/models/schemas.py` — all schemas from openapi.yaml: RegisterRequest, LoginRequest, TokenResponse, UserResponse, UserUpdateRequest, OnboardRequest, ResumeUploadRequest, ResumeResponse, CreateInterviewRequest, SubmitAnswerRequest, AnswerResponse, InterviewResponse, InterviewCompletionResponse, DebriefResponse, ReplayResponse, DifficultyResponse, DailyChallengeResponse, DailySubmitRequest, DailyResultResponse, ProgressResponse, SkillRadarResponse, HistoryResponse, ReadinessResponse, NextStepsResponse, LeaderboardResponse, AccessCheckResponse, PlanResponse, AnalyticsResponse, PaginationMeta, ErrorResponse
- [x] T010 Implement JWT auth middleware in `backend/app/middleware/auth.py` — get_current_user dependency that extracts Bearer token, validates JWT, returns User object; raises 401 on invalid/missing token
- [x] T011 [P] Implement admin gate middleware in `backend/app/middleware/admin_gate.py` — require_admin dependency that checks current_user.role == "admin"; raises 403 if not
- [x] T012 [P] Implement premium gate middleware in `backend/app/middleware/premium_gate.py` — require_premium(min_tier) dependency that checks current_user.tier meets minimum; raises 403 with upgrade prompt if not
- [x] T013 [P] Implement rate limiter middleware in `backend/app/middleware/rate_limiter.py` — in-memory sliding window (1-hour) per user_id; check_rate_limit(user_id, tier) function; 10 interviews/hour for free tier, unlimited for premium/pro; raises 429 on exceed
- [x] T014 Create FastAPI app in `backend/app/main.py` — app instance, CORS middleware with allowed origins from config, /api/v1 router prefix, lifespan handler for startup/shutdown, health check endpoint at /api/v1/health
- [x] T015 Initialize Alembic in `backend/alembic/` — alembic.ini pointing to DATABASE_URL from env, env.py importing Base metadata, generate initial migration with all 9 tables
- [x] T016 Create test infrastructure in `backend/tests/conftest.py` — SQLite in-memory async engine, override get_db dependency, create TestClient (httpx.AsyncClient), fixtures for: test_user (registered), auth_headers (JWT token), admin_user, admin_headers, test_interview (active session)

**Checkpoint**: Foundation ready — all models, schemas, middleware, and test infrastructure in place. User story implementation can begin.

---

## Phase 3: User Story 1 — Registration & Authentication (Priority: P1) MVP

**Goal**: Users can register, log in, and access protected endpoints with JWT tokens.

**Independent Test**: Register a user, log in, verify token grants access to GET /users/{id}.

### Implementation

- [x] T017 [US1] Implement auth service in `backend/app/services/auth.py` — hash_password(plain) using bcrypt, verify_password(plain, hashed), create_access_token(user_id, role, tier) with JWT expiry from config, decode_access_token(token) returning payload or raising error
- [x] T018 [US1] Implement auth router in `backend/app/routers/auth.py` — POST /auth/register (validate email uniqueness, hash password, create user, return UserResponse), POST /auth/login (verify credentials, return TokenResponse); both unprotected
- [x] T019 [US1] Implement user profile endpoints in `backend/app/routers/users.py` — GET /users/{id} (protected, return UserResponse), PUT /users/{id} (protected, owner only, update name/field/goal/level)
- [x] T020 [US1] Register auth and users routers in `backend/app/main.py` with prefixes /api/v1/auth and /api/v1/users
- [x] T021 [US1] Write tests in `backend/tests/test_auth.py` — test_register_success, test_register_duplicate_email_400, test_register_invalid_email_422, test_login_success, test_login_wrong_password_401, test_protected_endpoint_no_token_401, test_protected_endpoint_valid_token_200
- [x] T022 [US1] Write tests in `backend/tests/test_users.py` — test_get_profile_200, test_get_profile_not_found_404, test_update_profile_200, test_update_other_user_403

**Checkpoint**: Users can register, log in, and access their profiles. Auth foundation works for all subsequent stories.

---

## Phase 4: User Story 2 — Onboarding & Resume Upload (Priority: P1)

**Goal**: Users complete onboarding (field, goal, level) and optionally upload resume text for personalized interviews.

**Independent Test**: Onboard a user with field/goal/level, upload resume text, verify parsed data returned.

### Implementation

- [x] T023 [US2] Implement resume parser service in `backend/app/services/resume_parser.py` — parse_resume(raw_text) using regex to extract sections: skills (keyword list), experience (company/role/duration), education (institution/degree/year), target_roles; return structured dict with empty lists for unparseable sections
- [x] T024 [US2] Add onboarding endpoint to `backend/app/routers/users.py` — POST /users/onboard (protected, validate OnboardRequest with field/goal/level, update user profile)
- [x] T025 [US2] Add resume endpoints to `backend/app/routers/users.py` — POST /users/{id}/resume (protected, owner only, accept raw_text, parse via resume_parser, upsert user_resumes row, return ResumeResponse), GET /users/{id}/resume (protected, return parsed resume or 404)
- [x] T026 [US2] Write tests in `backend/tests/test_users.py` (append) — test_onboard_success, test_onboard_missing_fields_422, test_upload_resume_success, test_upload_resume_parsed_skills, test_get_resume_200, test_get_resume_not_uploaded_404, test_upload_empty_resume_stores_empty_parsed

**Checkpoint**: Users can complete onboarding and upload resumes. Profile data ready for interview personalization.

---

## Phase 5: User Story 3 — Interview Session Lifecycle (Priority: P1)

**Goal**: Users create interview sessions, submit answers, get adaptive difficulty, complete sessions, and view debrief/replay.

**Independent Test**: Create session, submit 3 answers, complete, verify debrief has scores/strengths/weaknesses and replay returns all Q&A.

### Implementation

- [x] T027 [US3] Implement MCQ grading service in `backend/app/services/grading.py` — grade_mcq(question_id, selected_answer, answer_key) returning score (100 for correct, 0 for incorrect) and score_source "backend"
- [x] T028 [US3] Implement interview service in `backend/app/services/interviews.py` — create_session(user_id, params) with active session check (409 if exists), check_and_update_status(session) for lazy inactivity/abandonment checks, submit_answer(session_id, answer_data) storing answer and updating last_activity_at, update_adaptive_difficulty(session) using last-2-scores rule, complete_session(session_id) calculating total score/strengths/weaknesses/updating skills/streaks/achievements/leaderboard, get_debrief(session_id) returning per-answer breakdown, get_replay(session_id) returning full Q&A with annotations, reactivate_session(session_id) for abandoned sessions within 24h
- [x] T029 [US3] Implement interviews router in `backend/app/routers/interviews.py` — POST /interviews (protected, rate-limited for free tier, create session), GET /interviews/{id} (protected, owner only, lazy status check), POST /interviews/{id}/answers (protected, active session only, store answer), PUT /interviews/{id}/complete (protected, active only, complete and return summary), GET /interviews/{id}/debrief (protected, completed/closed only), GET /interviews/{id}/replay (protected, any non-active status), GET /interviews/{id}/difficulty (protected, return current level)
- [x] T030 [US3] Register interviews router in `backend/app/main.py` with prefix /api/v1/interviews
- [x] T031 [US3] Write tests in `backend/tests/test_interviews.py` — test_create_session_201, test_create_session_with_active_409, test_submit_answer_201, test_submit_answer_to_completed_400, test_complete_session_200, test_complete_returns_score_and_strengths, test_debrief_200, test_replay_200, test_difficulty_adjusts_after_2_answers, test_session_abandoned_after_inactivity, test_reactivate_abandoned_within_24h, test_closed_session_read_only, test_rate_limit_free_tier_429, test_owner_only_403

**Checkpoint**: Full interview lifecycle works. Core product value delivered — users can conduct tracked interviews with adaptive difficulty.

---

## Phase 6: User Story 4 — Content Browsing (Priority: P2)

**Goal**: Users browse pre-stored tech domain content (concepts, questions, tips) and search across domains.

**Independent Test**: List domains, fetch JavaScript concepts, verify 10+ concepts returned with correct schema.

### Implementation

- [x] T032 [US4] Implement content service in `backend/app/services/content.py` — load_content() at startup reading JSON files from `content/` directory into memory dict, get_domains() returning list of DomainSummary, get_domain(domain_id) with 404 on miss, get_concepts(domain_id), get_questions(domain_id), get_tips(domain_id), search_content(query) doing case-insensitive text match across all content
- [x] T033 [US4] Implement content router in `backend/app/routers/content.py` — GET /content/domains (protected), GET /content/domains/{domain_id} (protected), GET /content/domains/{domain_id}/concepts (protected), GET /content/domains/{domain_id}/questions (protected, tier-check for premium domains), GET /content/domains/{domain_id}/tips (protected), GET /content/search?q= (protected, min 2 chars)
- [x] T034 [US4] Register content router in `backend/app/main.py` with prefix /api/v1/content
- [x] T035 [US4] Create test content fixtures: `backend/tests/fixtures/` with sample concepts.json, questions.json, tips.json for at least 1 domain (javascript)
- [x] T036 [US4] Write tests in `backend/tests/test_content.py` — test_list_domains_200, test_get_domain_200, test_get_domain_not_found_404, test_get_concepts_200, test_get_questions_200, test_get_tips_200, test_search_content_200, test_search_empty_query_422, test_premium_domain_free_user_403

**Checkpoint**: Content delivery works. Users can browse tech domains and search for interview material.

---

## Phase 7: User Story 5 — Daily Practice & Streaks (Priority: P2)

**Goal**: Users get 3 daily challenge questions, submit answers with MCQ grading, and streaks update correctly.

**Independent Test**: Fetch daily challenge, submit answers, verify correct/incorrect flags and streak increments.

### Implementation

- [x] T037 [US5] Implement practice service in `backend/app/services/practice.py` — get_daily_challenge(user_id) selecting 3 questions appropriate to user level/domain (from pre-stored content), submit_daily(user_id, answers) grading MCQs via grading service, update_streak(user_id) incrementing current_streak or resetting to 1 if missed day (preserving longest_streak)
- [x] T038 [US5] Implement practice router in `backend/app/routers/practice.py` — GET /practice/daily/{user_id} (protected, owner only, return DailyChallengeResponse with already_completed flag), POST /practice/daily/{user_id}/submit (protected, grade and return DailyResultResponse with streak update)
- [x] T039 [US5] Register practice router in `backend/app/main.py` with prefix /api/v1/practice
- [x] T040 [US5] Write tests in `backend/tests/test_practice.py` — test_get_daily_challenge_200, test_daily_already_completed_returns_same, test_submit_daily_correct_answers, test_submit_daily_streak_increments, test_streak_resets_after_missed_day, test_longest_streak_preserved

**Checkpoint**: Daily practice works with MCQ grading and streak tracking.

---

## Phase 8: User Story 6 — Progress Tracking & Skill Radar (Priority: P2)

**Goal**: Users view overall progress, per-topic skill scores, interview history, achievements, readiness score, and next-steps.

**Independent Test**: Complete 2 interviews, verify progress stats update, skill radar shows per-topic scores, achievements earned.

### Implementation

- [x] T041 [US6] Implement progress service in `backend/app/services/progress.py` — get_overall_progress(user_id) returning streak/total/average/badges, get_skill_radar(user_id) returning per-skill scores from user_skills table, get_history(user_id, filters, pagination) returning paginated interview list, get_achievements(user_id) returning earned badges, calculate_readiness(user_id) computing 0-100 score based on interview count + average score + skill coverage + streak, get_next_steps(user_id) analyzing weak skills and returning focus_area/reason/actions/estimated_improvement
- [x] T042 [US6] Implement progress router in `backend/app/routers/progress.py` — GET /progress/{user_id} (protected, owner only), GET /progress/{user_id}/skill-radar, GET /progress/{user_id}/history with pagination+filters, GET /progress/{user_id}/achievements, GET /progress/{user_id}/readiness, GET /progress/{user_id}/next-steps
- [x] T043 [US6] Register progress router in `backend/app/main.py` with prefix /api/v1/progress
- [x] T044 [US6] Write tests in `backend/tests/test_progress.py` — test_get_progress_200, test_get_progress_empty_user, test_skill_radar_200, test_skill_radar_empty, test_history_paginated, test_history_filter_by_domain, test_achievements_200, test_readiness_score_calculation, test_next_steps_focuses_on_weakest_skill

**Checkpoint**: Full progress tracking operational. Dashboard data available for all user analytics.

---

## Phase 9: User Story 7 — Leaderboard (Priority: P3)

**Goal**: Users view global and weekly leaderboards with anonymous entries (initials + field).

**Independent Test**: Create 3 users with different scores, verify leaderboard returns ranked entries with initials only.

### Implementation

- [x] T045 [US7] Implement leaderboard service in `backend/app/services/leaderboard.py` — get_global_leaderboard(pagination, field_filter) querying leaderboard_scores ordered by total_score DESC with anonymized display (initials from user name + field), get_weekly_leaderboard(pagination) filtering by current week_start (Monday UTC), update_leaderboard(user_id) called after interview completion to upsert scores
- [x] T046 [US7] Implement leaderboard router in `backend/app/routers/leaderboard.py` — GET /leaderboard (protected, pagination + optional field filter), GET /leaderboard/weekly (protected, pagination)
- [x] T047 [US7] Register leaderboard router in `backend/app/main.py` with prefix /api/v1/leaderboard
- [x] T048 [US7] Write tests in `backend/tests/test_leaderboard.py` — test_global_leaderboard_200, test_leaderboard_ranked_by_score, test_leaderboard_anonymous_initials_only, test_weekly_leaderboard_current_week, test_leaderboard_filter_by_field, test_leaderboard_empty

**Checkpoint**: Leaderboard works. Social engagement feature complete.

---

## Phase 10: User Story 8 — Access Control & Tier Enforcement (Priority: P2)

**Goal**: System enforces freemium tiers, users can check their tier and see available plans.

**Independent Test**: Check free user's tier, verify premium domain access returns 403, verify premium user passes.

### Implementation

- [x] T049 [US8] Implement access router in `backend/app/routers/access.py` — GET /access/check (protected, return AccessCheckResponse with tier + limits: interviews_per_hour, domains_accessible count, premium_features boolean), GET /access/plans (public, return array of PlanResponse with name/price/features for free/premium/pro/team tiers)
- [x] T050 [US8] Register access router in `backend/app/main.py` with prefix /api/v1/access
- [x] T051 [US8] Integrate tier enforcement into content router: update GET /content/domains/{domain_id}/questions and /concepts to check tier for premium domains (react, typescript, system-design, behavioral) using premium_gate dependency
- [x] T052 [US8] Write tests in `backend/tests/test_access.py` — test_check_access_free_200, test_check_access_premium_200, test_plans_list_200, test_free_user_premium_domain_403, test_premium_user_premium_domain_200, test_rate_limit_free_tier

**Checkpoint**: Freemium gate fully operational. Tier enforcement works across content and interviews.

---

## Phase 11: User Story 9 — Admin Content Management (Priority: P3)

**Goal**: Admin users can CRUD domains/concepts/questions, toggle feature flags, and view analytics.

**Independent Test**: Login as admin, create a domain, add a concept, toggle a feature flag, verify analytics endpoint returns data.

### Implementation

- [x] T053 [US9] Implement admin router in `backend/app/routers/admin.py` — all endpoints protected with require_admin dependency: GET/POST /admin/domains (list all, create), PUT/DELETE /admin/domains/{id} (update, soft-delete), GET/POST /admin/concepts (list, create), PUT/DELETE /admin/concepts/{id} (update, delete), GET/POST /admin/questions (list, create), PUT/DELETE /admin/questions/{id} (update, delete), GET /admin/features (list flags), PUT /admin/features/{id} (toggle enabled), GET /admin/analytics (active users, popular domains, interviews today, average score, conversion rate)
- [x] T054 [US9] Register admin router in `backend/app/main.py` with prefix /api/v1/admin
- [x] T055 [US9] Seed initial feature flags in database migration or startup: stress_mode (premium), voice_interview (premium), adaptive_learning (pro), company_styles (premium), daily_practice (free)
- [x] T056 [US9] Write tests in `backend/tests/test_admin.py` — test_admin_list_domains_200, test_admin_create_domain_201, test_admin_update_domain_200, test_admin_soft_delete_domain_200, test_admin_create_concept_201, test_admin_create_question_201, test_admin_toggle_feature_200, test_admin_analytics_200, test_non_admin_403

**Checkpoint**: Admin panel backend complete. Content management and feature flags operational.

---

## Phase 12: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation, and quality assurance

- [x] T057 [P] Create `backend/app/routers/premium.py` — Phase 2 stub with POST /premium/evaluate-answer and GET /premium/learning-path/{user_id} returning 501 "Coming in Phase 2" response; NO LLM imports
- [x] T058 [P] Register premium router in `backend/app/main.py` with prefix /api/v1/premium
- [x] T059 Run zero-llm-validator skill against entire `backend/` directory — verify ZERO LLM imports (openai, anthropic, langchain, etc.) in all files except premium.py stubs
- [x] T060 [P] Write `backend/tests/test_premium.py` — test_evaluate_answer_501, test_learning_path_501 (verify stubs return 501)
- [x] T061 Verify OpenAPI docs accessible at /docs endpoint — start server, confirm Swagger UI loads with all endpoints
- [x] T062 [P] Create `backend/README.md` with setup instructions, API overview, and link to /docs
- [x] T063 End-to-end smoke test: register → onboard → upload resume → create interview → submit 3 answers → complete → check debrief → check progress → check leaderboard → check daily practice
- [x] T064 Review all error responses follow `{"detail": "message"}` format with correct HTTP status codes across all routers

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **US1 Auth (Phase 3)**: Depends on Foundational — BLOCKS US2-US9 (auth needed for all)
- **US2 Onboarding (Phase 4)**: Depends on US1 (needs auth)
- **US3 Interviews (Phase 5)**: Depends on US1 (needs auth)
- **US4 Content (Phase 6)**: Depends on US1 (needs auth)
- **US5 Practice (Phase 7)**: Depends on US1 + US4 (needs auth + content for questions)
- **US6 Progress (Phase 8)**: Depends on US1 + US3 (needs auth + interview data to track)
- **US7 Leaderboard (Phase 9)**: Depends on US1 + US3 (needs auth + interview completions)
- **US8 Access (Phase 10)**: Depends on US1 + US4 (needs auth + content for tier enforcement)
- **US9 Admin (Phase 11)**: Depends on US1 (needs auth + admin gate)
- **Polish (Phase 12)**: Depends on all user stories complete

### User Story Dependencies

```
Phase 1: Setup
     ↓
Phase 2: Foundational
     ↓
Phase 3: US1 Auth (P1) ← BLOCKS ALL OTHERS
     ↓
     ├── Phase 4: US2 Onboarding (P1)
     ├── Phase 5: US3 Interviews (P1) ←── Phase 8: US6 Progress (P2)
     │                                 ←── Phase 9: US7 Leaderboard (P3)
     ├── Phase 6: US4 Content (P2) ←──── Phase 7: US5 Practice (P2)
     │                              ←── Phase 10: US8 Access (P2)
     └── Phase 11: US9 Admin (P3)
         ↓
Phase 12: Polish
```

### Parallel Opportunities After US1

Once US1 (Auth) is complete, these can run in parallel:
- **Parallel Group A**: US2 (Onboarding) + US3 (Interviews) + US4 (Content) + US9 (Admin)
- **Parallel Group B** (after their dependencies): US5 (Practice, needs US4) + US6 (Progress, needs US3) + US7 (Leaderboard, needs US3) + US8 (Access, needs US4)

### Within Each User Story

1. Service layer first (business logic)
2. Router layer second (HTTP endpoints)
3. Register router in main.py
4. Tests last (validate everything works)

---

## Parallel Example: Phase 2 Foundational

```
# These can all run in parallel (different files):
T008: Implement enums in backend/app/models/enums.py
T011: Implement admin gate in backend/app/middleware/admin_gate.py
T012: Implement premium gate in backend/app/middleware/premium_gate.py
T013: Implement rate limiter in backend/app/middleware/rate_limiter.py
```

## Parallel Example: After US1 Completes

```
# These user stories can start simultaneously:
US2: Onboarding & Resume (backend/app/services/resume_parser.py + routers/users.py)
US3: Interviews (backend/app/services/interviews.py + routers/interviews.py)
US4: Content (backend/app/services/content.py + routers/content.py)
US9: Admin (backend/app/routers/admin.py)
```

---

## Implementation Strategy

### MVP First (US1 + US3 = Working Interview Coach)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: US1 Auth
4. Complete Phase 5: US3 Interviews
5. **STOP and VALIDATE**: Users can register, log in, and conduct full interview sessions
6. This is the minimum viable product — a working interview coach backend

### Incremental Delivery

1. Setup + Foundational → Framework ready
2. US1 Auth → Users can register/login (MVP foundation)
3. US3 Interviews → Full interview lifecycle (MVP!)
4. US2 Onboarding + US4 Content → Richer experience with content and profiles
5. US5 Practice + US6 Progress → Engagement + analytics
6. US8 Access → Freemium enforcement
7. US7 Leaderboard + US9 Admin → Social + management
8. Polish → Zero-LLM validation, docs, smoke test

### Task Count Summary

| Phase | Story | Tasks |
|---|---|---|
| Phase 1 | Setup | 4 |
| Phase 2 | Foundational | 12 |
| Phase 3 | US1 Auth | 6 |
| Phase 4 | US2 Onboarding | 4 |
| Phase 5 | US3 Interviews | 5 |
| Phase 6 | US4 Content | 5 |
| Phase 7 | US5 Practice | 4 |
| Phase 8 | US6 Progress | 4 |
| Phase 9 | US7 Leaderboard | 4 |
| Phase 10 | US8 Access | 4 |
| Phase 11 | US9 Admin | 4 |
| Phase 12 | Polish | 8 |
| **Total** | | **64** |

---

## Notes

- [P] tasks = different files, no dependencies — safe to execute simultaneously
- [Story] label maps task to specific user story for traceability
- Each user story is independently testable after completion
- Commit after each completed task or logical group
- Stop at any checkpoint to validate the story independently
- Run `zero-llm-validator` before any commit (T059)
- All test files must cover both happy path and error cases
