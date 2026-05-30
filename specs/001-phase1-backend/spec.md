# Feature Specification: Phase 1 Backend — Session-Based APIs

**Feature Branch**: `001-phase1-backend`
**Created**: 2026-04-03
**Status**: Draft
**Input**: Phase 1 Backend — FastAPI session-based backend for InterviewIQ. Universal interview coach that works for ANY professional field. Zero-Backend-LLM architecture (no LLM calls). Includes: Auth & Users, Content APIs, Interview Session APIs, Practice, Progress & Skills, Leaderboard, Access Control, Admin. Database: PostgreSQL. Middleware: JWT auth, admin gate, rate limiter, premium gate.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Registration & Authentication (Priority: P1)

A new user discovers InterviewIQ and wants to create an account to start practicing interviews. They register with their name, email, and password, then log in to receive an authentication token. Authenticated users can view and update their profile.

**Why this priority**: Without authentication, no other feature works. Every endpoint depends on knowing who the user is and what tier they belong to. This is the foundation for the entire system.

**Independent Test**: Can be fully tested by registering a new user, logging in, and verifying the returned token grants access to protected endpoints.

**Acceptance Scenarios**:

1. **Given** a new visitor, **When** they submit valid registration data (name, email, password), **Then** an account is created and a success response is returned.
2. **Given** a registered user, **When** they submit valid login credentials, **Then** an authentication token is returned.
3. **Given** a registered user with a valid token, **When** they request their profile, **Then** their profile data is returned.
4. **Given** a user with a valid token, **When** they update their profile, **Then** the changes are persisted and confirmed.
5. **Given** an unauthenticated request, **When** any protected endpoint is called, **Then** a 401 error is returned.
6. **Given** a registration attempt with an existing email, **When** submitted, **Then** a 400 error is returned indicating the email is taken.

---

### User Story 2 - Onboarding & Resume Upload (Priority: P1)

After registering, a user completes onboarding by specifying their professional field, goal (job prep, exam prep, skill assessment, career switch), and experience level. Optionally, they upload or paste their resume text for personalized interviews.

**Why this priority**: Onboarding data drives the entire user experience — dynamic persona engineering, dashboard layout, and interview personalization all depend on field, goal, and level.

**Independent Test**: Can be tested by onboarding a user with field/goal/level, then verifying the data is stored. Resume upload can be tested by submitting resume text and verifying parsed output.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they submit onboarding data (field, goal, level), **Then** their profile is updated with these values.
2. **Given** an authenticated user, **When** they upload resume text, **Then** the system stores raw text and returns parsed skills, experience, education, and target roles.
3. **Given** an authenticated user with a stored resume, **When** they request their resume data, **Then** the parsed resume is returned.
4. **Given** an onboarding submission with missing required fields, **When** submitted, **Then** a 422 validation error is returned.

---

### User Story 3 - Interview Session Lifecycle (Priority: P1)

A user starts a mock interview session by specifying domain, mode (stress/friendly), company style, personality type, and preferences. They submit answers one by one. The backend tracks each answer, maintains running scores, and adjusts difficulty. When done, the user completes the session and receives a debrief with strengths and weaknesses.

**Why this priority**: Interview sessions are the core product. Without session tracking, there is no interview coaching, no progress data, and no skill analysis. This is what makes InterviewIQ an interview coach rather than just a content server.

**Independent Test**: Can be tested end-to-end by creating a session, submitting 3-5 answers, completing the session, and verifying debrief data includes scores, strengths, and weaknesses.

**Acceptance Scenarios**:

1. **Given** an authenticated user with no active session, **When** they create an interview session with domain, mode, and preferences, **Then** a session is created with status "active" and a unique session ID is returned.
2. **Given** an authenticated user with an existing active session, **When** they try to create a new session, **Then** a 409 Conflict error is returned indicating they must complete or abandon the current session.
3. **Given** an active interview session, **When** the user submits an answer (question text, answer text, question number), **Then** the answer is stored and the running score is updated.
3. **Given** an active session with multiple answers, **When** the user requests current difficulty, **Then** the adaptive difficulty level (easy/medium/hard) is returned based on recent answer scores.
4. **Given** an active session, **When** the user completes the interview, **Then** the session status changes to "completed", total score is calculated, user skills and streaks are updated, and a summary is returned.
5. **Given** a completed session, **When** the user requests a debrief, **Then** strengths, weaknesses, per-answer breakdown, and recommendations are returned.
6. **Given** a completed session, **When** the user requests a replay, **Then** the full Q&A history with annotations and feedback is returned.
7. **Given** an unauthenticated user, **When** they try to create a session, **Then** a 401 error is returned.
8. **Given** a session owned by another user, **When** a different user tries to access it, **Then** a 403 error is returned.

---

### User Story 4 - Content Browsing (Priority: P2)

A user browses pre-stored interview content for tech domains. They can list available domains, view concepts within a domain, access MCQ question banks, read interview tips, and search across all content.

**Why this priority**: Content delivery is hackathon feature #1. Pre-stored content for 7 tech domains provides immediate value and demonstrates the hybrid content model (R2 + ChatGPT).

**Independent Test**: Can be tested by listing domains, fetching concepts for a domain, and verifying correct JSON structure with minimum content counts.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they request the domain list, **Then** all available tech domains are returned with names and descriptions.
2. **Given** a valid domain ID, **When** the user requests concepts, **Then** at least 10 concepts are returned with titles, explanations, and interview relevance.
3. **Given** a valid domain ID, **When** the user requests questions, **Then** at least 20 MCQ questions are returned with answer keys, explanations, and difficulty levels.
4. **Given** a valid domain ID, **When** the user requests tips, **Then** at least 5 interview tips are returned.
5. **Given** a search query, **When** the user searches content, **Then** matching results across domains are returned ranked by relevance.
6. **Given** an invalid domain ID, **When** the user requests content, **Then** a 404 error is returned.

---

### User Story 5 - Daily Practice & Streaks (Priority: P2)

A user engages with a daily 3-question challenge to maintain their practice streak. They receive fresh questions daily, submit answers, and their streak counter updates.

**Why this priority**: Daily practice drives user engagement and retention. Streaks are a core gamification mechanic that keeps users coming back.

**Independent Test**: Can be tested by fetching daily questions for a user, submitting answers, and verifying the streak counter increments.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they request their daily challenge, **Then** 3 questions are returned appropriate to their level and domain.
2. **Given** daily challenge questions, **When** the user submits answers, **Then** results are returned with correct/incorrect flags and the streak is updated.
3. **Given** a user who practiced yesterday, **When** they complete today's challenge, **Then** their current streak increments by 1.
4. **Given** a user who missed yesterday, **When** they complete today's challenge, **Then** their current streak resets to 1 (longest streak preserved).

---

### User Story 6 - Progress Tracking & Skill Radar (Priority: P2)

A user views their overall progress including streaks, interview count, average scores, skill radar (per-topic scores), interview history, achievements, readiness score, and personalized next-steps recommendations.

**Why this priority**: Progress tracking is hackathon feature #5 and provides the data that makes the dashboard meaningful. Skill radar and readiness score are key differentiators.

**Independent Test**: Can be tested by completing interviews and verifying that progress stats, skill scores, and achievements update correctly.

**Acceptance Scenarios**:

1. **Given** a user with interview history, **When** they request overall progress, **Then** streak data, total interviews, average score, and summary stats are returned.
2. **Given** a user with completed interviews, **When** they request their skill radar, **Then** per-topic skill scores (0-100) are returned based on interview performance.
3. **Given** a user, **When** they request interview history, **Then** a paginated list of past interviews with scores, domains, and dates is returned.
4. **Given** a user who meets achievement criteria, **When** they request achievements, **Then** all earned badges are returned with earned dates.
5. **Given** a user with sufficient data, **When** they request their readiness score, **Then** a 0-100 readiness percentage with goal-specific recommendations is returned.
6. **Given** a user with interview history, **When** they request next-steps, **Then** personalized focus areas, reasons, and recommended actions are returned.

---

### User Story 7 - Leaderboard (Priority: P3)

Users can view a global leaderboard of top performers and a weekly leaderboard that resets every Monday. Rankings are based on interview scores, streaks, and badges earned. Display is anonymous (initials + field).

**Why this priority**: Leaderboard adds social engagement but is not required for core interview coaching functionality.

**Independent Test**: Can be tested by creating multiple users with scores, then verifying leaderboard returns correctly ranked entries.

**Acceptance Scenarios**:

1. **Given** multiple users with scores, **When** the global leaderboard is requested, **Then** users are returned ranked by total score with anonymous display.
2. **Given** it's mid-week, **When** the weekly leaderboard is requested, **Then** only scores from the current week (since Monday) are included.
3. **Given** leaderboard results, **When** displayed, **Then** each entry shows initials, field, score, interview count, and streak — not full names or emails.

---

### User Story 8 - Access Control & Tier Enforcement (Priority: P2)

The system enforces freemium tiers (free, premium, pro). Free users have access to 3 tech domains and basic features. Premium users get all domains and unlimited interviews. Pro users get LLM-powered features (Phase 2). Users can check their current tier and see available plans.

**Why this priority**: Freemium gate is hackathon feature #6. Tier enforcement must work correctly or premium features become unprotectable.

**Independent Test**: Can be tested by checking a free user's tier, verifying they can't access premium content, and confirming premium users can.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they check their access tier, **Then** their current tier (free/premium/pro) and associated limits are returned.
2. **Given** any user, **When** they request available plans, **Then** all tiers with features and pricing are returned.
3. **Given** a free-tier user, **When** they attempt to access premium-only content, **Then** a 403 error with upgrade prompt is returned.
4. **Given** a free-tier user, **When** they exceed the rate limit (10 interviews/hour), **Then** a 429 error is returned.

---

### User Story 9 - Admin Content Management (Priority: P3)

An admin user manages the system: CRUD operations on domains, concepts, and questions; toggle feature flags; view analytics (active users, popular domains, conversion rates).

**Why this priority**: Admin panel is required for content management but is not user-facing. It supports the product but doesn't directly deliver interview coaching value.

**Independent Test**: Can be tested by logging in as admin, creating a domain, adding concepts and questions, toggling a feature flag, and verifying analytics endpoint returns data.

**Acceptance Scenarios**:

1. **Given** an admin user, **When** they create/update/delete a domain, **Then** the change is persisted and confirmed.
2. **Given** an admin user, **When** they create/update/delete a concept or question, **Then** the change is persisted.
3. **Given** an admin user, **When** they toggle a feature flag, **Then** the flag state changes and is immediately enforced.
4. **Given** an admin user, **When** they request analytics, **Then** active user count, popular domains, and conversion rates are returned.
5. **Given** a non-admin user, **When** they attempt admin endpoints, **Then** a 403 error is returned.

---

### Edge Cases

- What happens when a user tries to submit an answer to a completed or permanently closed interview session? System MUST reject with 400 error.
- What happens when a user disconnects mid-interview and returns later? Session remains "active" and is resumable.
- What happens when an interview session has been inactive for 2+ hours? System MUST auto-mark as "abandoned" on next access attempt.
- What happens when a user returns to an abandoned session within 24 hours? System MUST allow re-activation back to "active" status.
- What happens when a user returns to an abandoned session after 24 hours? Session MUST be permanently closed (read-only for replay/debrief). User can start a new session.
- What happens when a user tries to create a new session while one is already active? System MUST return 409 Conflict error.
- What happens when a user tries to register with an invalid email format? System MUST return 422 validation error.
- What happens when the daily practice questions have already been completed today? System MUST return the same questions with the user's submitted answers.
- What happens when a search query matches no content? System MUST return an empty result set with 200 status, not a 404.
- What happens when a free-tier user tries to start an 11th interview in an hour? System MUST return 429 rate limit error.
- What happens when resume text is empty or unparseable? System MUST store raw text and return empty parsed fields (not error).
- What happens when the leaderboard has fewer than 10 users? System MUST return all available users without error.
- What happens when a user requests skill radar with no interview history? System MUST return empty skill set with zero scores.
- What happens when an admin deletes a domain that has associated interviews? System MUST soft-delete (mark inactive) rather than hard-delete, preserving historical data.

## Requirements *(mandatory)*

### Functional Requirements

**Authentication & Users**

- **FR-001**: System MUST allow user registration with name, email, and password.
- **FR-002**: System MUST validate email uniqueness during registration.
- **FR-003**: System MUST hash passwords before storage — no plaintext passwords.
- **FR-004**: System MUST return authentication tokens upon successful login.
- **FR-005**: System MUST protect all non-auth endpoints with token-based authentication.
- **FR-006**: System MUST allow authenticated users to view and update their profile.
- **FR-007**: System MUST store onboarding data: professional field (arbitrary string), goal, and experience level.
- **FR-008**: System MUST accept resume text (paste or upload), store raw text, and return parsed structure (skills, experience, education, target roles).

**Content Delivery**

- **FR-009**: System MUST serve pre-stored content for 7 tech domains (HTML, CSS, JavaScript, React, TypeScript, System Design, Behavioral).
- **FR-010**: Each domain MUST have at least 10 concepts, 20 MCQ questions with answer keys, and 5 interview tips.
- **FR-011**: System MUST provide a search endpoint that queries across all pre-stored content.
- **FR-012**: System MUST return domain details including name, description, concept count, and question count.
- **FR-013**: Content MUST follow defined JSON schemas (concepts, questions, tips).

**Interview Sessions**

- **FR-014**: System MUST create interview sessions with: domain, mode (stress/friendly), company style, personality type, goal type, feedback preference, and resume-based flag. System MUST enforce one active session per user — creating a new session while one is active MUST return 409 Conflict.
- **FR-015**: System MUST accept arbitrary domain strings (not enum-locked) to support any professional field.
- **FR-016**: System MUST store every answer submission with question text, answer text, question number, score, and feedback data. For open-ended interview answers, the score is provided by the client (from ChatGPT). For MCQ-based quizzes and daily practice, the backend grades answers rule-based against stored answer keys.
- **FR-017**: System MUST maintain adaptive difficulty state per session (easy/medium/hard) updated after every 2 answers based on stored scores (regardless of scoring source).
- **FR-018**: System MUST calculate total score, per-topic scores, strengths, and weaknesses upon session completion.
- **FR-019**: System MUST update user skills, streaks, achievements, and leaderboard scores upon session completion.
- **FR-020**: System MUST provide full interview replay with all Q&A pairs and annotations.
- **FR-021**: System MUST provide debrief data including strengths, weaknesses, per-answer breakdown, and recommendations.
- **FR-022**: Sessions MUST be resumable — active sessions persist until completed or abandoned. Abandoned sessions can be re-activated within 24 hours of abandonment.
- **FR-023**: Sessions inactive for 2+ hours MUST be auto-marked as abandoned. Sessions abandoned for more than 24 hours MUST become permanently closed (read-only for replay/debrief only).

**Daily Practice**

- **FR-024**: System MUST serve 3 daily challenge questions per user, appropriate to their level.
- **FR-025**: System MUST track daily practice submissions and update streak data.
- **FR-026**: Streaks MUST increment for consecutive daily completions and reset (preserving longest) for missed days.

**Progress & Skills**

- **FR-027**: System MUST provide overall progress stats: current streak, longest streak, total interviews, average score.
- **FR-028**: System MUST provide per-topic skill scores (0-100) based on interview performance history.
- **FR-029**: System MUST provide paginated interview history with filters.
- **FR-030**: System MUST track and serve achievement badges earned by users.
- **FR-031**: System MUST calculate a readiness score (0-100) with goal-specific recommendations.
- **FR-032**: System MUST provide personalized next-steps with focus areas, reasons, and recommended actions.

**Leaderboard**

- **FR-033**: System MUST provide a global leaderboard ranked by composite score.
- **FR-034**: System MUST provide a weekly leaderboard that resets every Monday.
- **FR-035**: Leaderboard entries MUST display anonymized data (initials + field), not full user identities.

**Access Control**

- **FR-036**: System MUST enforce tiered access (free, premium, pro) on content and features.
- **FR-037**: Free-tier users MUST be limited to 3 tech domains and 10 interviews per hour.
- **FR-038**: System MUST provide tier check and plan listing endpoints.
- **FR-039**: Premium-gated content MUST return 403 with upgrade prompt for insufficient tier.

**Admin**

- **FR-040**: System MUST provide CRUD operations for domains, concepts, and questions — restricted to admin role.
- **FR-041**: System MUST provide feature flag management (list and toggle) — restricted to admin role.
- **FR-042**: System MUST provide analytics endpoint returning active users, popular domains, and conversion metrics.
- **FR-043**: Non-admin users MUST receive 403 on all admin endpoints.

**Cross-Cutting**

- **FR-044**: System MUST contain ZERO LLM API calls, ZERO RAG, ZERO prompt construction. All intelligence lives in ChatGPT.
- **FR-045**: System MUST use consistent error format: `{"detail": "Human-readable message"}` with standard HTTP status codes.
- **FR-046**: System MUST auto-generate API documentation accessible at a documentation endpoint.
- **FR-047**: System MUST configure CORS for allowed origins only.
- **FR-048**: All request/response schemas MUST use validation models with type checking.

### Key Entities

- **User**: Represents a registered user with profile, professional field, goal, experience level, subscription tier (free/premium/pro), and role (user/admin). Central entity linked to all other data.
- **User Resume**: Parsed resume data belonging to a user — raw text, extracted skills, experience, education, and target roles. One-to-one with User.
- **Interview Session**: A tracked interview with domain, mode, company, personality, difficulty level, status (active/completed/abandoned/closed), and score. Belongs to a User. Contains many Answers. One active session per user enforced. State transitions: active→completed (user ends), active→abandoned (2h inactivity), abandoned→active (re-activated within 24h), abandoned→closed (after 24h, permanent).
- **Interview Answer**: A single Q&A pair within an interview session — question text, answer text, score (client-provided for open-ended, backend-computed for MCQ), feedback, difficulty at time of answer, score source indicator, and STAR coverage for behavioral questions. Belongs to an Interview.
- **User Skill**: Per-topic skill score for a user — skill name, score (0-100), interview count. Many per User.
- **User Streak**: Tracks a user's practice consistency — current streak, longest streak, last active date. One per User.
- **Achievement**: A badge earned by a user with name and earned date. Many per User.
- **Leaderboard Score**: Aggregated ranking data per user — total score, interviews completed, badges count, streak days, week start date. Used for both global and weekly leaderboards.
- **Feature Flag**: System-wide toggles for enabling/disabling features — feature name, enabled state, tier requirement.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can register, log in, and access protected features in under 30 seconds.
- **SC-002**: Users can start an interview session, submit 5 answers, and receive a debrief within 3 minutes of interaction.
- **SC-003**: All deterministic endpoints respond within 500 milliseconds (p95).
- **SC-004**: System supports at least 100 concurrent users without performance degradation.
- **SC-005**: Content delivery returns correct, complete data for all 7 tech domains with minimum content thresholds (10 concepts, 20 questions, 5 tips per domain).
- **SC-006**: Skill radar scores update within 1 second of interview completion and accurately reflect per-topic performance.
- **SC-007**: Freemium gate correctly blocks 100% of unauthorized access attempts (free users accessing premium content).
- **SC-008**: Admin users can create, update, and delete content through admin endpoints with changes reflected immediately.
- **SC-009**: All endpoints have both happy-path and error-case test coverage.
- **SC-010**: System contains zero LLM imports, zero LLM API calls, and zero prompt construction in any Phase 1 file (verified by automated validator).
- **SC-011**: Interview sessions are fully resumable — a user can disconnect and return to an active session.
- **SC-012**: Daily practice streaks track correctly across consecutive and non-consecutive days.
- **SC-013**: The system accepts any professional field string for interviews (not limited to pre-stored tech domains).

## Clarifications

### Session 2026-04-03

- Q: Who provides per-answer scores to the backend in Zero-LLM architecture? → A: Hybrid scoring — backend grades MCQs rule-based (comparing to stored answer keys), client passes ChatGPT's score for open-ended interview answers.
- Q: Can a user have multiple active interview sessions simultaneously? → A: One active session per user — must complete or abandon current session before starting a new one.
- Q: What happens when a user returns to an abandoned session (2+ hours inactive)? → A: Abandoned sessions can be re-activated within 24 hours of abandonment. After 24 hours, they become permanently closed (read-only for replay).

## Assumptions

- PostgreSQL is hosted on a managed service (Neon or Supabase) with connection pooling.
- Pre-stored content for 7 tech domains will be created as a separate content creation step and loaded before backend deployment.
- Resume parsing in Phase 1 is basic text extraction (keyword matching for skills, section detection) — not ML-powered.
- JWT tokens have a reasonable expiry (e.g., 24 hours) with standard refresh patterns.
- Rate limiting is per-user, tracked in-memory or via database.
- Adaptive difficulty uses simple rule-based logic (last 2 answer scores), not ML.
- Leaderboard weekly reset is based on UTC Monday 00:00.
- Achievement badges are awarded based on predefined criteria (e.g., 5-day streak, 10 interviews completed) — the badge catalog is fixed in Phase 1.
- Content search is basic text matching — not full-text search or semantic search.
