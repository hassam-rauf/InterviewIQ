---
id: 001
title: Initial Constitution Ratification
stage: constitution
date: 2026-04-03
surface: agent
model: claude-opus-4-6
feature: none
branch: master
user: Shehroz Hanif
command: /sp.constitution
labels: ["constitution", "governance", "project-setup", "hackathon-4"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - null
---

## Prompt

/sp.constitution

User requested creation of the project constitution for InterviewIQ (Hackathon 4 — Course Companion FTE). No additional user input provided beyond the command invocation. Constitution must encode all project principles derived from AGENTS.md and requirment.md.

## Response snapshot

Created InterviewIQ Constitution v1.0.0 with 10 core principles:

1. **Zero-Backend-LLM (NON-NEGOTIABLE)** — Phase 1 backend has ZERO LLM calls. Violation = disqualification.
2. **Universal Design** — System works for ANY professional field, not just tech.
3. **Session-Based Architecture** — Every interview is a tracked, resumable session in PostgreSQL.
4. **Python Standards** — Python 3.11+, type hints, Pydantic v2, async I/O.
5. **API Standards** — RESTful, consistent errors, OpenAPI docs, rate limiting.
6. **Testing Discipline** — Every endpoint must have tests (happy + error cases).
7. **Content Quality** — Pre-stored R2 content must be factually accurate, follow JSON schemas.
8. **Security** — No hardcoded secrets, JWT auth, admin/premium gates, bcrypt passwords.
9. **Performance** — API < 500ms p95, proper indexes, pagination, connection pooling.
10. **Frontend Standards** — TypeScript strict, responsive, accessible, offline handling.

Additional sections: Technical Standards (stack, hybrid rules, DB conventions), Development Workflow (SpecifyPlus cascade, code review gates, commit standards, skills usage), and Governance (amendment procedure, versioning policy, compliance review).

Validated against requirment.md — all hackathon requirements covered. Templates checked for compatibility.

## Outcome

- Impact: Constitution ratified as project's supreme authority. All future development must comply.
- Tests: N/A (governance document, not code)
- Files: .specify/memory/constitution.md (created v1.0.0)
- Next prompts: Git commit to lock constitution, then /sp.specify for Phase 1 Backend
- Reflection: 10 principles covers all hackathon constraints. Zero-LLM is principle #1 because violation = instant disqualification.

## Evaluation notes (flywheel)

- Failure modes observed: None — clean first-time constitution creation
- Graders run and results (PASS/FAIL): Template validation PASS, no unresolved placeholders
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
