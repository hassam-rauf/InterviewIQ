# Implementation Plan: Phase 1 ChatGPT App

**Branch**: `001-phase1-backend` | **Date**: 2026-04-04 | **Spec**: specs/002-phase1-chatgpt-app/spec.md

## Summary

Build a ChatGPT App (OpenAI Custom GPT) that connects to our FastAPI backend via OpenAPI actions and implements dynamic persona engineering for universal interview coaching. The app is configuration-driven: a manifest, system prompt, and OpenAPI action schema.

## Technical Context

**Platform**: OpenAI ChatGPT Apps (Custom GPTs)  
**Primary Artifacts**: YAML manifest, Markdown system prompt, OpenAPI 3.1 action schema  
**Backend**: FastAPI at configurable base URL  
**Testing**: Manual conversation testing (no automated tests for GPT apps)  
**Constraints**: Zero backend LLM calls; all intelligence in the ChatGPT conversation layer

## Architecture Decisions

### AD-1: 3-Layer Dynamic Persona

The system prompt uses three composable layers:
1. **Base Role** (constant): Expert interview coach identity, behavioral rules
2. **Domain Layer** (dynamic): Injected based on user's field from onboarding
3. **Mode Layer** (dynamic): Injected based on interview mode selection (stress/friendly/teaching)

This allows one system prompt to handle all fields and modes without hardcoding.

### AD-2: Action-Based Backend Integration

All data operations go through OpenAPI actions (ChatGPT's HTTP calling mechanism). The GPT never stores data locally — it always calls the backend for persistence.

Actions map 1:1 to our backend API routes.

### AD-3: Conversational Flow Control

The system prompt contains explicit flow instructions:
- Ask ONE question at a time
- Wait for user response before proceeding
- Never skip the evaluation step
- Always submit answers to the backend

### AD-4: Skill Trigger Integration

The 5 runtime skills map to conversation patterns:
- "explain X" → concept-explainer behavior
- "quiz me" → quiz-master behavior  
- "interview me" → mock-interviewer behavior
- "my progress" → progress-motivator behavior
- "help me think" → socratic-tutor behavior

These are embedded in the system prompt as behavioral modes, not separate files.

## Project Structure

```text
chatgpt-app/
├── manifest.yaml              # GPT configuration (name, description, capabilities)
├── system-prompt.md           # Full system prompt with 3-layer persona + all behavioral modes
├── actions/
│   └── openapi.yaml           # OpenAPI 3.1 schema for all backend API actions
└── README.md                  # Setup instructions for deploying the Custom GPT
```

## Action Mapping (Backend → GPT Actions)

| Action Group | Endpoints | When Used |
|---|---|---|
| Auth | POST /auth/register, /auth/login | User signup/login |
| Users | GET/PUT /users/{id}, POST /users/onboard, /users/{id}/resume | Profile + onboarding |
| Content | GET /content/domains/*, /content/search | Tech domain content delivery |
| Interviews | POST /interviews, /interviews/{id}/answers, PUT /complete, GET /debrief, /replay, /difficulty | Full interview lifecycle |
| Practice | GET/POST /practice/daily/{user_id}/* | Daily challenge |
| Progress | GET /progress/{user_id}/*, skill-radar, achievements, readiness, next-steps | Progress tracking |
| Leaderboard | GET /leaderboard, /leaderboard/weekly | Rankings |
| Access | GET /access/check, /access/plans | Tier enforcement |
