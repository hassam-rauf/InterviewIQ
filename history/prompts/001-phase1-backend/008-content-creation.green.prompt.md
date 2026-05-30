---
id: 008
title: Content Creation — 7 Tech Domains + Company Profiles
stage: green
date: 2026-04-04
surface: agent
model: claude-opus-4-6
feature: 001-phase1-backend
branch: 001-phase1-backend
user: Shehroz Hanif
command: Step 3 Content Creation
labels: ["content", "domains", "questions", "concepts", "tips", "company-profiles", "r2"]
links:
  spec: specs/001-phase1-backend/spec.md
  ticket: null
  adr: null
  pr: https://github.com/ShehrozHanif/InterviewIQ/pull/1
files:
  - content/domains/html/concepts.json
  - content/domains/html/questions.json
  - content/domains/html/tips.json
  - content/domains/css/concepts.json
  - content/domains/css/questions.json
  - content/domains/css/tips.json
  - content/domains/javascript/questions.json
  - content/domains/react/concepts.json
  - content/domains/react/questions.json
  - content/domains/react/tips.json
  - content/domains/typescript/concepts.json
  - content/domains/typescript/questions.json
  - content/domains/typescript/tips.json
  - content/domains/system-design/concepts.json
  - content/domains/system-design/questions.json
  - content/domains/system-design/tips.json
  - content/domains/behavioral/concepts.json
  - content/domains/behavioral/questions.json
  - content/domains/behavioral/tips.json
  - content/company-profiles/google.json
  - content/company-profiles/amazon.json
  - content/company-profiles/meta.json
  - content/company-profiles/startup.json
  - content/metadata/curriculum.json
tests:
  - backend/tests/test_content.py (5 tests — all passing)
---

## Prompt

move on to Step 3 (Content Creation)

User requested creation of pre-stored interview content for all 7 tech domains plus company profiles and metadata.

## Response snapshot

Created complete content for all 7 tech domains:
- **HTML** (free): 10 concepts, 20 MCQ questions, 5 tips — semantic HTML, forms, accessibility, DOM, web APIs
- **CSS** (free): 10 concepts, 20 questions, 5 tips — box model, flexbox, grid, specificity, animations, responsive design
- **JavaScript** (free): 10 concepts, 20 questions (10 new), 5 tips — closures, promises, event loop, ES6+
- **React** (premium): 10 concepts, 20 questions, 5 tips — hooks, virtual DOM, context, performance, server components
- **TypeScript** (premium): 10 concepts, 20 questions, 5 tips — generics, utility types, mapped types, conditional types
- **System Design** (premium): 10 concepts, 20 questions, 5 tips — scalability, caching, databases, microservices, messaging
- **Behavioral** (premium): 10 concepts, 20 questions, 5 tips — STAR method, leadership, conflict, Amazon LPs

Plus 4 company profiles (Google, Amazon, Meta, Startup) and curriculum metadata.

**Totals: 70 concepts, 140 questions, 35 tips, 4 company profiles, 26 JSON files.**

## Outcome

- Impact: Complete content library for all 7 tech domains — matches AGENTS.md specification
- Tests: 5/5 content tests passing
- Files: 24 new files + 1 updated (JavaScript questions expanded from 10 to 20)
- Next: Step 4 — Phase 1 ChatGPT App (OpenAI Apps SDK)

## Evaluation notes (flywheel)

- All content follows consistent JSON schema matching existing JavaScript format
- Questions include sub_skill tags for granular skill tracking
- Company profiles include rounds, tips, and culture values
- Curriculum metadata includes domain ordering, prerequisites, and tier information
