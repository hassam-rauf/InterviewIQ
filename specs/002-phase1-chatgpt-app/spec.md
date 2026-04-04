# Feature Specification: Phase 1 ChatGPT App

**Feature Branch**: `001-phase1-backend`  
**Created**: 2026-04-04  
**Status**: Approved  
**Input**: AGENTS.md Step 4 — ChatGPT App with dynamic persona engineering

## User Scenarios & Testing

### User Story 1 — Conversational Interview Coaching (Priority: P1)

A user opens the ChatGPT App and says "Interview me for a frontend developer position." The app detects the domain, creates a backend session via API action, and conducts a realistic interview — asking questions one at a time, evaluating answers, adjusting difficulty, and providing a debrief at the end.

**Why this priority**: This is the core product — the interview coaching loop that all other features build on.

**Independent Test**: User can complete a full interview session (start → answer 5 questions → complete → see debrief) entirely through ChatGPT conversation.

**Acceptance Scenarios**:

1. **Given** a registered user, **When** they say "interview me for JavaScript", **Then** the app creates a backend session and asks the first question.
2. **Given** an active interview, **When** the user answers a question, **Then** the app submits the answer to the backend, provides feedback (if enabled), and asks the next question.
3. **Given** a completed interview, **When** the session ends, **Then** the app calls the complete endpoint and presents a debrief with scores, strengths, and weaknesses.

---

### User Story 2 — Universal Domain Support (Priority: P1)

A user from any professional field (mechanical engineering, commerce, medicine, law) can use the app. ChatGPT generates domain-appropriate questions from its own knowledge without requiring pre-stored content. The backend tracks the session identically regardless of field.

**Why this priority**: Universal support is a core differentiator — InterviewIQ works for ANY profession, not just tech.

**Independent Test**: A user says "I'm a mechanical engineer preparing for interviews" and gets relevant mechanical engineering questions, with session tracked in the backend.

**Acceptance Scenarios**:

1. **Given** a user who says "I study commerce", **When** they start an interview, **Then** ChatGPT generates commerce-relevant interview questions.
2. **Given** a non-tech domain, **When** content APIs return no pre-stored content, **Then** ChatGPT generates all questions from its own knowledge while the backend still tracks the session.

---

### User Story 3 — Onboarding and Profile Setup (Priority: P1)

A new user is guided through onboarding: field selection, goal selection (job prep / exam prep / skill assessment / career switch), experience level, and optional resume upload. This data is stored via backend API and shapes the interview experience.

**Why this priority**: Onboarding personalizes the entire experience — it feeds the dynamic persona.

**Independent Test**: User completes onboarding flow via conversation, and their profile is persisted in the backend.

**Acceptance Scenarios**:

1. **Given** a new user, **When** they start, **Then** the app asks for their field, goal, and level in a conversational flow.
2. **Given** onboarding answers, **When** submitted, **Then** the backend stores field/goal/level via POST /users/onboard.
3. **Given** a user who pastes resume text, **When** submitted, **Then** the backend parses and stores it via POST /users/{id}/resume.

---

### User Story 4 — Content Delivery for Tech Domains (Priority: P2)

Users studying tech domains (HTML, CSS, JavaScript, React, TypeScript, System Design, Behavioral) can access pre-stored concepts, quiz questions, and tips served from the backend. ChatGPT presents this content conversationally.

**Why this priority**: Pre-stored content satisfies the hackathon "Content Delivery" requirement.

**Independent Test**: User asks "teach me about closures" and gets the pre-stored concept explanation enhanced by ChatGPT.

**Acceptance Scenarios**:

1. **Given** a user asks about a tech concept, **When** the concept exists in pre-stored content, **Then** the app fetches it from GET /content/domains/{id}/concepts and presents it conversationally.
2. **Given** a user wants to practice MCQs, **When** they say "quiz me on JavaScript", **Then** the app fetches questions from the backend and conducts the quiz.

---

### User Story 5 — Daily Practice and Streaks (Priority: P2)

Users can do a daily 3-question challenge. Completing it maintains their streak. The app fetches the daily challenge from the backend and submits answers for grading.

**Why this priority**: Engagement feature that drives daily return.

**Independent Test**: User says "daily practice" and gets 3 MCQ questions, answers are graded, streak is updated.

**Acceptance Scenarios**:

1. **Given** a user says "daily challenge", **When** they haven't completed today's, **Then** the app fetches 3 questions from GET /practice/daily/{user_id}.
2. **Given** completed answers, **When** submitted, **Then** POST /practice/daily/{user_id}/submit grades and updates streak.

---

### User Story 6 — Progress and Skill Tracking (Priority: P2)

Users can check their progress, skill radar, achievements, readiness score, and get personalized next-step recommendations.

**Why this priority**: Progress visibility motivates continued use.

**Independent Test**: User says "show my progress" and sees stats, skill radar, and recommendations.

**Acceptance Scenarios**:

1. **Given** a user asks "how am I doing", **When** they have interview history, **Then** the app fetches and displays progress from GET /progress/{user_id}.
2. **Given** a user asks "what should I focus on", **Then** the app fetches GET /progress/{user_id}/next-steps and presents recommendations.

---

### User Story 7 — Freemium Tier Enforcement (Priority: P2)

Free users are limited to 3 tech domains and basic features. Premium content is gated. The app checks the user's tier via the backend before serving premium content.

**Why this priority**: Monetization model — required for hackathon feature #6.

**Independent Test**: Free user tries to access React content, gets a graceful upgrade prompt.

**Acceptance Scenarios**:

1. **Given** a free-tier user, **When** they request a premium domain, **Then** the app explains the limitation and suggests upgrading.
2. **Given** a premium user, **When** they request any domain, **Then** content is served without restriction.

---

### Edge Cases

- User says something completely unrelated to interviews → App redirects to coaching role
- User provides empty or nonsensical answers → App coaches them rather than penalizing
- Backend API is unreachable → App explains and offers to continue without tracking
- User starts an interview but abandons mid-session → Backend handles via lazy inactivity check
- User tries to start a second interview while one is active → Backend returns 409, app explains

## Requirements

### Functional Requirements

- **FR-001**: App MUST implement 3-layer dynamic persona engineering (Base + Domain + Mode)
- **FR-002**: App MUST connect to the FastAPI backend via OpenAPI actions for all data operations
- **FR-003**: App MUST support 4 user modes: Interview, Teaching, Assessment, Career Switch
- **FR-004**: App MUST support Stress and Friendly interviewer modes
- **FR-005**: App MUST support 3 interviewer personalities: HR, Technical Expert, Strict FAANG
- **FR-006**: App MUST conduct interviews one question at a time, waiting for user answer
- **FR-007**: App MUST provide per-answer feedback with score, strengths, improvements, ideal answer (when feedback enabled)
- **FR-008**: App MUST use STAR evaluation for behavioral questions
- **FR-009**: App MUST adapt difficulty based on backend's adaptive difficulty endpoint
- **FR-010**: App MUST support resume-based interview personalization
- **FR-011**: App MUST handle onboarding conversationally (field → goal → level → optional resume)
- **FR-012**: App MUST fetch and present pre-stored content for tech domains via backend APIs
- **FR-013**: App MUST generate questions from its own knowledge for non-tech domains
- **FR-014**: App MUST track all interview answers via POST /interviews/{id}/answers
- **FR-015**: App MUST enforce freemium tier by checking GET /access/check before premium content
- **FR-016**: App MUST present progress, skill radar, achievements, and next-steps when asked
- **FR-017**: App MUST conduct daily practice challenges via backend practice endpoints
- **FR-018**: App MUST provide interview debrief with score breakdown at session end
- **FR-019**: App MUST maintain session context (previous answers, mistakes) throughout an interview
- **FR-020**: App MUST perform ZERO backend LLM calls — all intelligence is in the ChatGPT conversation

### Key Entities

- **System Prompt**: 3-layer dynamic persona (Base Role + Domain Layer + Mode Layer)
- **Actions (OpenAPI)**: Backend API calls mapped as ChatGPT actions
- **Manifest**: ChatGPT App definition (name, description, instructions, actions)

## Success Criteria

### Measurable Outcomes

- **SC-001**: User can complete a full interview session (5+ questions) via conversation
- **SC-002**: App works for both tech (JavaScript) and non-tech (mechanical engineering) domains
- **SC-003**: All 6 hackathon-required features (Content, Navigation, Q&A, Quizzes, Progress, Freemium) are accessible via the ChatGPT App
- **SC-004**: Backend session data is correctly persisted after each conversation interaction
- **SC-005**: Dynamic persona correctly adapts to user's field, mode, and personality selection
- **SC-006**: Pre-stored content is fetched from backend (not hallucinated) for tech domains
