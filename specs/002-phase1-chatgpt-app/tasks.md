# Tasks: Phase 1 ChatGPT App

**Input**: specs/002-phase1-chatgpt-app/plan.md, spec.md
**Prerequisites**: Phase 1 Backend complete, Content created

## Phase 1: Setup

- [ ] T001 Create `chatgpt-app/` directory structure (manifest.yaml, system-prompt.md, actions/openapi.yaml, README.md)

## Phase 2: System Prompt (Core)

- [ ] T002 Write Base Role layer — identity, behavioral rules, one-question-at-a-time flow, never skip evaluation
- [ ] T003 Write Domain Layer template — dynamic field injection, tech vs non-tech handling
- [ ] T004 Write Mode Layer — Stress mode rules, Friendly mode rules, Teaching mode, Assessment mode, Career Switch mode
- [ ] T005 Write Personality modes — HR Interviewer, Technical Expert, Strict FAANG behavioral rules
- [ ] T006 Write STAR evaluation instructions for behavioral questions
- [ ] T007 Write adaptive difficulty instructions — read from backend, adjust question complexity
- [ ] T008 Write per-answer feedback format — score, strengths, improvements, ideal answer
- [ ] T009 Write resume-based personalization instructions — reference user's skills/experience
- [ ] T010 Write onboarding conversation flow — field → goal → level → optional resume
- [ ] T011 Write skill trigger behaviors (concept-explainer, quiz-master, mock-interviewer, progress-motivator, socratic-tutor)
- [ ] T012 Write freemium handling instructions — check tier, explain limits gracefully
- [ ] T013 Write edge case handling — empty answers, "I don't know", unrelated input, API failures

## Phase 3: OpenAPI Actions Schema

- [ ] T014 Define auth actions (register, login) with request/response schemas
- [ ] T015 Define user actions (get profile, update profile, onboard, upload resume, get resume)
- [ ] T016 Define content actions (list domains, get domain, concepts, questions, tips, search)
- [ ] T017 Define interview actions (create, get, submit answer, complete, debrief, replay, difficulty)
- [ ] T018 Define practice actions (get daily challenge, submit daily answers)
- [ ] T019 Define progress actions (overall, skill-radar, history, achievements, readiness, next-steps)
- [ ] T020 Define leaderboard actions (global, weekly)
- [ ] T021 Define access actions (check tier, list plans)

## Phase 4: Manifest and Documentation

- [ ] T022 Write manifest.yaml — name, description, instructions reference, capabilities, action config
- [ ] T023 Write README.md — setup instructions for deploying as Custom GPT in ChatGPT

## Phase 5: Polish

- [ ] T024 Review system prompt for consistency across all modes and personas
- [ ] T025 Verify all backend endpoints have corresponding actions in openapi.yaml
- [ ] T026 Add conversation examples/starters to system prompt

---

## Dependencies

- T001 → all other tasks
- T002-T013 can be done in parallel (composing system-prompt.md)
- T014-T021 can be done in parallel (composing actions/openapi.yaml)
- T022-T023 depend on T002-T021 completion
- T024-T026 depend on all prior tasks

**Total: 26 tasks across 5 phases**
