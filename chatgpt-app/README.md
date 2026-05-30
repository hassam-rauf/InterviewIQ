# InterviewIQ — ChatGPT App

Custom GPT that serves as a universal AI interview coach, connected to the InterviewIQ backend API.

## Architecture

```
User ↔ ChatGPT (AI Intelligence) ↔ FastAPI Backend (Data & Sessions)
```

- **ChatGPT** handles all question generation, answer evaluation, teaching, and coaching
- **Backend** handles user profiles, session tracking, content delivery, progress, and analytics
- **Zero backend LLM calls** — all AI intelligence lives in the ChatGPT conversation

## Files

| File | Purpose |
|------|---------|
| `manifest.yaml` | GPT configuration — name, description, capabilities, conversation starters |
| `system-prompt.md` | Full system instructions with 3-layer dynamic persona engineering |
| `actions/openapi.yaml` | OpenAPI 3.1 schema defining all backend API actions |

## Setup — Deploy as Custom GPT

### 1. Open GPT Editor

Go to [https://chatgpt.com/gpts/editor](https://chatgpt.com/gpts/editor)

### 2. Configure the GPT

- **Name**: InterviewIQ
- **Description**: Copy from `manifest.yaml` description field
- **Instructions**: Copy the entire contents of `system-prompt.md`
- **Conversation Starters**: Copy from `manifest.yaml` conversation_starters

### 3. Add Actions

1. Click "Create new action"
2. Set Authentication to "API Key" with Bearer scheme
3. Paste the contents of `actions/openapi.yaml` into the schema editor
4. Update the server URL to your deployed backend URL

### 4. Test

Try these conversation starters:
- "Interview me for a frontend developer position"
- "I'm a mechanical engineer — help me prepare"
- "Quiz me on JavaScript"
- "Show my progress"

## Dynamic Persona Engineering

The system prompt uses 3 composable layers:

```
Layer 1 — Base Role (constant):
  "You are InterviewIQ, an expert interview coach..."

Layer 2 — Domain (dynamic, from user input):
  Tech domains → fetch pre-stored content from backend
  Non-tech domains → ChatGPT generates from its knowledge

Layer 3 — Mode (dynamic, from user choice):
  Friendly → encouraging, hints, real-time feedback
  Stress → challenging, no hints, probing follow-ups
  Teaching → Socratic method, concept-first
  Assessment → diagnostic test, gap analysis
  Career Switch → skill gap + transition roadmap
```

## Supported Features

| Feature | How It Works |
|---------|-------------|
| Content Delivery | Tech domains from backend + ChatGPT knowledge for any field |
| Navigation | Conversation-driven topic flow + backend session tracking |
| Grounded Q&A | Pre-stored content + ChatGPT explanation |
| Rule-Based Quizzes | MCQ from backend, graded against stored answers |
| Progress Tracking | Backend stores all scores, streaks, achievements |
| Freemium Gate | Tier check via backend before premium content |

## 5 Runtime Skills (Behavioral Modes)

| Trigger | Mode | Behavior |
|---------|------|----------|
| "explain X" | Concept Explainer | Fetch + explain concepts |
| "quiz me" | Quiz Master | MCQ quiz with feedback |
| "interview me" | Mock Interviewer | Full interview session |
| "my progress" | Progress Motivator | Stats + encouragement |
| "help me think" | Socratic Tutor | Guide without giving answers |

## Backend Requirements

The ChatGPT App requires the Phase 1 backend running and accessible. See `../backend/README.md` for setup instructions.

**Base URL**: Configure in `actions/openapi.yaml` servers section.
