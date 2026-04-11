# InterviewIQ — Architecture Diagram

## High-Level System Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACES                              │
│                                                                      │
│  ┌─────────────────────┐          ┌─────────────────────────────┐   │
│  │   Next.js Web App   │          │      ChatGPT App            │   │
│  │   (Phase 3)         │          │      (Phase 1)              │   │
│  │                     │          │                             │   │
│  │  - Landing Page     │          │  - 3-Layer Dynamic Persona  │   │
│  │  - Onboarding       │          │  - 5 Runtime Skills         │   │
│  │  - Dashboard        │          │  - OpenAPI Actions          │   │
│  │  - Interview UI     │          │  - Universal (any field)    │   │
│  │  - Skill Radar      │          │                             │   │
│  │  - Leaderboard      │          │  Skills:                    │   │
│  │  - Admin Panel      │          │  - concept-explainer        │   │
│  │                     │          │  - quiz-master              │   │
│  │  Tech:              │          │  - mock-interviewer         │   │
│  │  Next.js 16         │          │  - progress-motivator       │   │
│  │  React 19           │          │  - socratic-tutor           │   │
│  │  TypeScript 5       │          │                             │   │
│  │  Tailwind CSS 4     │          │                             │   │
│  │  Recharts           │          │                             │   │
│  └──────────┬──────────┘          └──────────────┬──────────────┘   │
│             │ REST API (fetch)                    │ OpenAPI Actions  │
└─────────────┼────────────────────────────────────┼──────────────────┘
              │                                    │
              ▼                                    ▼
┌──────────────────────────────────────────────────────────────────────┐
│                     FASTAPI BACKEND                                  │
│                     http://localhost:8000                             │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                    API LAYER (Routers)                         │  │
│  │                                                                │  │
│  │  /auth/        → register, login (JWT)                        │  │
│  │  /users/       → profile, onboard, resume                     │  │
│  │  /content/     → domains, concepts, questions, tips, search   │  │
│  │  /interviews/  → create, answers, complete, debrief, replay   │  │
│  │  /practice/    → daily challenge, submit                      │  │
│  │  /progress/    → stats, skill-radar, history, achievements    │  │
│  │  /leaderboard/ → global, weekly                               │  │
│  │  /access/      → tier check, plans                            │  │
│  │  /admin/       → CRUD domains/concepts/questions, analytics   │  │
│  │                                                                │  │
│  │  ┌──────────────────────────────────────────────────────────┐ │  │
│  │  │  /premium/  → evaluate-answer, learning-path (Phase 2)  │ │  │
│  │  │             → Pro tier only │ Anthropic Claude Sonnet    │ │  │
│  │  │             → Cost tracked  │ Isolated to 2 files       │ │  │
│  │  └──────────────────────────────────────────────────────────┘ │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                   MIDDLEWARE LAYER                             │  │
│  │                                                                │  │
│  │  auth.py          → JWT verification, current_user injection  │  │
│  │  admin_gate.py    → Admin role enforcement                    │  │
│  │  premium_gate.py  → Tier check (free < premium < pro)        │  │
│  │  rate_limiter.py  → 10 interviews/hour (free tier)            │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                   SERVICE LAYER                               │  │
│  │                                                                │  │
│  │  auth.py          → JWT creation, password hashing (bcrypt)   │  │
│  │  content.py       → Load JSON from content/ directory         │  │
│  │  interviews.py    → Session lifecycle, scoring, difficulty     │  │
│  │  grading.py       → Rule-based MCQ grading                    │  │
│  │  resume_parser.py → Extract skills, experience from text      │  │
│  │  progress.py      → Streaks, badges, readiness calculation    │  │
│  │  leaderboard.py   → Ranking, weekly reset                     │  │
│  │  premium.py       → LLM calls (ONLY file with anthropic)     │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  Tech: Python 3.11+ │ FastAPI │ SQLAlchemy 2.0 async │ Pydantic v2  │
└──────────────────────────┬───────────────────────────────────────────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
┌──────────────────┐ ┌──────────┐ ┌───────────────────┐
│    DATABASE      │ │ CONTENT  │ │  EXTERNAL APIs    │
│                  │ │ STORAGE  │ │                   │
│  SQLite (dev)    │ │          │ │  Anthropic Claude │
│  PostgreSQL      │ │  7 Tech  │ │  (Phase 2 only)  │
│  (prod: Neon)    │ │  Domains │ │                   │
│                  │ │          │ │  ~$0.014/request  │
│  Tables:         │ │  Each:   │ │  Pro tier gated   │
│  - users         │ │  - 10    │ │                   │
│  - interviews    │ │  concepts│ └───────────────────┘
│  - answers       │ │  - 20    │
│  - user_skills   │ │  questions│
│  - user_streaks  │ │  - 5 tips│
│  - achievements  │ │          │
│  - leaderboard   │ │  + 4     │
│  - feature_flags │ │  Company │
│  - user_resumes  │ │  Profiles│
└──────────────────┘ └──────────┘
```

## Interview Session Flow

```
User                    Web App / ChatGPT           Backend
 │                           │                        │
 │  Select domain, mode      │                        │
 │  personality, company     │                        │
 │ ─────────────────────────>│  POST /interviews      │
 │                           │ ──────────────────────> │
 │                           │ <────── session_id ──── │
 │                           │                        │
 │                           │  GET /difficulty        │
 │                           │ ──────────────────────> │
 │                           │ <──── "medium" ──────── │
 │                           │                        │
 │  [ChatGPT generates Q1]  │                        │
 │ <─────── Question 1 ─────│                        │
 │                           │                        │
 │  Answer Q1                │                        │
 │ ─────────────────────────>│  POST /answers         │
 │                           │ ──────────────────────> │
 │                           │ <──── stored ────────── │
 │                           │                        │
 │  [Repeat for N questions] │  GET /difficulty        │
 │                           │ ──────────────────────> │
 │                           │ <──── "hard" ────────── │
 │                           │                        │
 │  Complete interview       │  PUT /complete          │
 │ ─────────────────────────>│ ──────────────────────> │
 │                           │ <──── score, stats ──── │
 │                           │                        │
 │  View debrief             │  GET /debrief           │
 │ ─────────────────────────>│ ──────────────────────> │
 │                           │ <── strengths, gaps ─── │
 │ <─── Debrief page ───────│                        │
```

## Adaptive Difficulty Algorithm

```
After each answer:
  scores = last 2 answer scores

  if ALL scores > 75:
    difficulty = UP (easy→medium, medium→hard)
  elif ALL scores < 50:
    difficulty = DOWN (hard→medium, medium→easy)
  else:
    difficulty = SAME

Starting difficulty = user's stated experience level
```

## Tier Access Matrix

```
Feature                    Free    Premium    Pro
──────────────────────────────────────────────────
3 Tech Domains              ✓        ✓        ✓
All 7 Tech Domains          ✗        ✓        ✓
3 Interviews/Day            ✓        ✓        ✓
Unlimited Interviews        ✗        ✓        ✓
Company Styles              ✗        ✓        ✓
Progress Tracking           ✓        ✓        ✓
Leaderboard                 ✓        ✓        ✓
LLM-Graded Answers          ✗        ✗        ✓
Adaptive Learning Path      ✗        ✗        ✓
```
