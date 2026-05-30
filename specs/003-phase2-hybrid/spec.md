# Feature Specification: Phase 2 Hybrid Premium Features

**Feature Branch**: `001-phase1-backend`  
**Created**: 2026-04-04  
**Status**: Approved

## Summary

Add 2 LLM-powered premium features to the existing backend. These are the ONLY endpoints that make LLM API calls. All LLM code is isolated to `routers/premium.py` and `services/premium.py`.

## Features

### Feature A: LLM-Graded Assessments (Stress Mode)
- **Endpoint**: `POST /premium/evaluate-answer`
- **Tier**: Pro only
- **LLM**: Anthropic Claude API
- **Input**: interview answer text + domain context
- **Output**: structured evaluation (score, strengths, improvements, ideal answer)

### Feature B: Adaptive Learning Path (Skill Radar)
- **Endpoint**: `GET /premium/learning-path/{user_id}`
- **Tier**: Pro only
- **LLM**: Anthropic Claude API
- **Input**: user's progress data from database
- **Output**: personalized study plan with priority topics and actions

## Requirements

- **FR-001**: LLM code MUST exist ONLY in `routers/premium.py` and `services/premium.py`
- **FR-002**: Both endpoints MUST require Pro tier (403 for free/premium users)
- **FR-003**: Both endpoints MUST require JWT authentication
- **FR-004**: Evaluate-answer MUST return structured JSON (score, strengths, improvements, ideal_answer)
- **FR-005**: Learning-path MUST analyze user's skill data and return personalized recommendations
- **FR-006**: Both endpoints MUST track LLM cost per request
- **FR-007**: Both endpoints MUST handle LLM API failures gracefully (503 with retry message)
- **FR-008**: ANTHROPIC_API_KEY loaded from environment variable, never hardcoded

## Success Criteria

- Both endpoints functional with real Anthropic API calls
- Pro tier gating enforced (403 for non-pro users)
- LLM code isolated — zero-llm-validator still passes for all non-premium files
- Tests cover: pro access, free user rejection, response structure
