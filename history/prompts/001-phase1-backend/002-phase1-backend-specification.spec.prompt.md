---
id: 002
title: Phase 1 Backend Specification
stage: spec
date: 2026-04-03
surface: agent
model: claude-opus-4-6
feature: 001-phase1-backend
branch: 001-phase1-backend
user: Shehroz Hanif
command: /sp.specify
labels: ["spec", "phase1", "backend", "fastapi", "session-api", "zero-llm"]
links:
  spec: specs/001-phase1-backend/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-phase1-backend/spec.md
  - specs/001-phase1-backend/checklists/requirements.md
tests:
  - null
---

## Prompt

/sp.specify Phase 1 Backend — FastAPI session-based backend for InterviewIQ. Universal interview coach that works for ANY professional field. Zero-Backend-LLM architecture (no LLM calls). Includes: Auth & Users (register, login, profile, onboarding, resume upload/parse), Content APIs (domains, concepts, questions, tips, search — pre-stored for 7 tech domains), Interview Session APIs (create session, submit answers, complete, debrief, replay, adaptive difficulty), Practice (daily challenge), Progress & Skills (overall stats, skill radar with sub-skills, history, achievements, readiness score, next-steps recommendations), Leaderboard (global + weekly), Access Control (tier check, plans), Admin (CRUD domains/concepts/questions, feature flags, analytics). Database: PostgreSQL with tables for users, user_resumes, interviews, interview_answers, user_skills, user_streaks, achievements, leaderboard_scores, feature_flags. Middleware: JWT auth, admin gate, rate limiter, premium gate. All per AGENTS.md blueprint.

## Response snapshot

Created Phase 1 Backend specification with:

- **9 User Stories** (P1-P3 priority): Registration & Auth, Onboarding & Resume, Interview Session Lifecycle, Content Browsing, Daily Practice & Streaks, Progress & Skill Radar, Leaderboard, Access Control & Tiers, Admin Content Management.
- **48 Functional Requirements** across 8 groups: Auth (FR-001 to FR-008), Content (FR-009 to FR-013), Interviews (FR-014 to FR-023), Practice (FR-024 to FR-026), Progress (FR-027 to FR-032), Leaderboard (FR-033 to FR-035), Access Control (FR-036 to FR-039), Admin (FR-040 to FR-043), Cross-Cutting (FR-044 to FR-048).
- **9 Key Entities**: User, User Resume, Interview Session, Interview Answer, User Skill, User Streak, Achievement, Leaderboard Score, Feature Flag.
- **13 Success Criteria**: All measurable, technology-agnostic.
- **11 Edge Cases**: Session timeouts, rate limits, empty results, soft deletes, resume parsing fallbacks.
- **Assumptions section**: Documenting reasonable defaults (JWT expiry, basic resume parsing, UTC weekly reset, etc.).

Quality checklist: All items PASS. Zero [NEEDS CLARIFICATION] markers.

## Outcome

- Impact: Complete Phase 1 Backend specification ready for planning phase.
- Tests: N/A (specification document, not code)
- Files: specs/001-phase1-backend/spec.md, specs/001-phase1-backend/checklists/requirements.md
- Next prompts: `/sp.clarify` to resolve any gaps, then `/sp.plan` for architecture
- Reflection: All AGENTS.md API groups covered. FR-044 (Zero-LLM) is principle #1 constraint. Universal design ensured via FR-015 (arbitrary domain strings).

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell script partially failed during branch creation (positional argument error) but branch and spec file were created successfully.
- Graders run and results (PASS/FAIL): Quality checklist all items PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
