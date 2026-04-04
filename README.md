# InterviewIQ — Your AI Interview Coach

> **Any Field. Any Level.** Practice with realistic mock interviews, track your skills with Skill Radar, and get personalized coaching — whether you're in CS, engineering, commerce, medicine, or any other profession.

[![Phase 1](https://img.shields.io/badge/Phase%201-Backend-green)](#phase-1--zero-llm-backend)
[![Phase 2](https://img.shields.io/badge/Phase%202-Hybrid%20LLM-blue)](#phase-2--hybrid-premium)
[![Phase 3](https://img.shields.io/badge/Phase%203-Web%20App-purple)](#phase-3--nextjs-web-app)

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features (35+)](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Running the App](#running-the-app)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Cost Analysis](#cost-analysis)
- [Team](#team)

---

## Overview

InterviewIQ is a **conversation-driven intelligent system** built for Panaversity's Agent Factory Development Hackathon 4. Unlike content-locked tutoring apps, InterviewIQ works for **any profession** — the AI is the knowledge brain, the backend handles structure, sessions, and tracking.

### Key USPs

- **Stress Mode** — Realistic interviewer that interrupts, probes, and challenges
- **Skill Radar** — Visual breakdown of strengths and gaps across sub-skills
- **Universal** — Works for CS, mechanical engineering, commerce, medicine, law, and any other field
- **Adaptive Difficulty** — Questions get harder or easier based on your performance
- **Resume-Based** — Upload your resume for personalized interview questions

### How It Works

```
User → Web App (Next.js) or ChatGPT App
         ↓
Backend (FastAPI) — sessions, tracking, scores, content
         ↓
AI Layer — ChatGPT (Phase 1) + Anthropic Claude (Phase 2 Premium)
```

---

## Architecture

InterviewIQ is built in 3 phases, each adding a layer of capability:

### Phase 1 — Zero-LLM Backend

The backend performs **zero LLM API calls**. All AI intelligence lives in the ChatGPT App layer.

- FastAPI with 50+ REST endpoints
- SQLite (dev) / PostgreSQL (prod) via SQLAlchemy 2.0 async
- JWT authentication with bcrypt
- Session-based interview lifecycle
- Pre-stored content for 7 tech domains (R2-ready)
- 58 automated tests

### Phase 2 — Hybrid Premium

Two premium-gated LLM features using Anthropic Claude, isolated to exactly 2 files:

| Feature | Endpoint | Tier |
|---|---|---|
| LLM-Graded Assessments | `POST /premium/evaluate-answer` | Pro |
| Adaptive Learning Path | `GET /premium/learning-path/{user_id}` | Pro |

- LLM code in **only** `services/premium.py` and `routers/premium.py`
- Cost tracking per request (tokens + USD)
- 9 additional tests (67 total)

### Phase 3 — Next.js Web App

Full standalone web application with 15 pages and 6 reusable components:

- Landing page with pricing tiers
- 4-step onboarding (field → goal → level → resume)
- Dashboard with Skill Radar, streak, stats
- Interview setup (domain, mode, personality, company)
- Live interview session with adaptive difficulty
- Debrief with per-question breakdown
- Daily practice quizzes
- Domain browsing with concepts and quizzes
- Progress tracking with skill bars and history
- Global and weekly leaderboard
- Premium plan comparison
- Admin panel (domains, concepts, questions, analytics)

```
┌─────────────────────────────────────────────────┐
│              Next.js Web App (Phase 3)          │
│  Landing │ Onboard │ Dashboard │ Interview │ ...│
└────────────────────┬────────────────────────────┘
                     │ REST API
┌────────────────────▼────────────────────────────┐
│           FastAPI Backend (Phase 1 + 2)         │
│                                                 │
│  Auth │ Content │ Interviews │ Progress │ Admin │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  Premium (Phase 2) — Anthropic Claude   │    │
│  │  evaluate-answer │ learning-path        │    │
│  └─────────────────────────────────────────┘    │
└────────────────────┬────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
   SQLite/PG    Content (R2)   ChatGPT App
   Database     7 Tech Domains  Dynamic Persona
```

---

## Features

### Core (Phase 1 — Free)

| # | Feature | Description |
|---|---|---|
| 1 | Content Delivery | Hybrid: pre-stored tech domains + AI for any field |
| 2 | Navigation | Topic sequencing and session flow |
| 3 | Grounded Q&A | Content + AI knowledge combined |
| 4 | Rule-Based Quizzes | MCQ grading with stored question banks |
| 5 | Progress Tracking | Streaks, scores, interview history, badges |
| 6 | Freemium Gate | Tier enforcement (free/premium/pro) |
| 7 | Session-Based Interviews | Works for any professional field |
| 8 | Dynamic Persona Engineering | 3-layer prompt (role + domain + mode) |
| 9-12 | Multiple Modes | Interview, Teaching, Assessment, Career Switch |
| 13 | Company Styles | Google, Amazon, Meta, Startup |
| 14 | Daily Practice | 3-question daily challenge with streaks |
| 15 | Resume Personalization | Upload resume for tailored questions |
| 16 | Behavioral STAR System | Situation-Task-Action-Result evaluation |
| 18 | Real-Time Feedback | Toggle live hints during interview |
| 19 | Adaptive Difficulty | Auto-adjusts based on performance |
| 20 | Leaderboard | Global + weekly rankings |
| 22 | AI Personalities | HR, Technical Expert, Strict FAANG |
| 30 | Gamification | Achievement badges |

### Premium (Phase 2 — Pro Tier)

| # | Feature | Description |
|---|---|---|
| 27 | LLM-Graded Assessments | Claude evaluates free-form answers with structured feedback |
| 28 | Adaptive Learning Path | Personalized study plan based on skill gaps |

### Web App (Phase 3)

| # | Feature | Description |
|---|---|---|
| 23 | Goal-Based Dashboard | Readiness score, recommendations, adaptive layout |
| 25 | Admin Panel | CRUD for domains, concepts, questions, feature flags |
| 29 | Skill Radar Visualization | Recharts radar chart with sub-skill breakdown |

---

## Tech Stack

| Component | Technology |
|---|---|
| Backend | Python 3.11+, FastAPI, SQLAlchemy 2.0 (async), Pydantic v2 |
| Database | SQLite (dev) / PostgreSQL via Neon/Supabase (prod) |
| Auth | JWT (python-jose) + bcrypt (passlib) |
| LLM (Premium) | Anthropic Claude Sonnet via `anthropic` SDK |
| Web App | Next.js 16, React 19, TypeScript 5, Tailwind CSS 4 |
| Charts | Recharts |
| Content | JSON files (R2-ready), 7 tech domains |
| ChatGPT App | OpenAI Apps SDK, dynamic persona, OpenAPI actions |
| Testing | pytest + pytest-asyncio + httpx |

---

## Project Structure

```
FTE/
├── README.md                    # This file
├── AGENTS.md                    # Project blueprint & feature spec
├── backend/                     # FastAPI application
│   ├── app/
│   │   ├── main.py              # App entry + CORS + lifespan
│   │   ├── config.py            # Settings & env vars
│   │   ├── database.py          # SQLAlchemy async engine
│   │   ├── routers/             # API route handlers (10 files)
│   │   ├── models/              # Pydantic + SQLAlchemy models
│   │   ├── services/            # Business logic
│   │   └── middleware/          # Auth, admin, premium, rate limiting
│   ├── tests/                   # 67 pytest tests
│   └── requirements.txt
├── webapp/                      # Next.js web application
│   ├── src/
│   │   ├── app/                 # 15 pages (App Router)
│   │   ├── components/          # 6 reusable components
│   │   └── lib/                 # API client, auth, types
│   └── package.json
├── chatgpt-app/                 # ChatGPT App manifest & prompts
│   ├── manifest.yaml
│   ├── system-prompt.md
│   └── actions/openapi.yaml
├── content/                     # Pre-stored tech domain content
│   ├── domains/                 # 7 domains × (concepts + questions + tips)
│   ├── company-profiles/        # Google, Amazon, Meta, Startup
│   └── metadata/curriculum.json
├── specs/                       # Feature specifications (SDD)
├── history/                     # Prompt history records & ADRs
├── docs/                        # Architecture & cost analysis
└── .specify/                    # SpecifyPlus templates & constitution
```

---

## Setup & Installation

### Prerequisites

- Python 3.11+
- Node.js 20+
- npm 10+

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env — set DATABASE_URL, SECRET_KEY
# For Phase 2 premium: set ANTHROPIC_API_KEY

# Run server
uvicorn app.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`. API docs at `http://localhost:8000/docs`.

### Web App Setup

```bash
cd webapp

# Install dependencies
npm install

# Run dev server
npm run dev
```

The web app will be available at `http://localhost:3000`.

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | Database connection string (default: SQLite) |
| `SECRET_KEY` | Yes | JWT signing key |
| `CORS_ORIGINS` | No | Allowed origins (default: localhost:3000, localhost:8000) |
| `ANTHROPIC_API_KEY` | Phase 2 only | Anthropic API key for premium features |
| `LLM_MODEL` | No | Claude model (default: claude-sonnet-4-20250514) |
| `CONTENT_DIR` | No | Path to content directory (default: ../content) |

---

## Running the App

### Quick Start (both servers)

Terminal 1 — Backend:
```bash
cd backend && uvicorn app.main:app --reload --port 8000
```

Terminal 2 — Web App:
```bash
cd webapp && npm run dev
```

Then open `http://localhost:3000` in your browser.

### User Flow

1. **Register** at `/register`
2. **Onboard** — choose field, goal, level, optionally paste resume
3. **Dashboard** — see stats, Skill Radar, quick actions
4. **Start Interview** — pick domain, mode, personality, company
5. **Answer Questions** — chat-style UI with adaptive difficulty
6. **View Debrief** — score, strengths, weaknesses, per-question breakdown
7. **Track Progress** — skill bars, history, achievements, leaderboard

---

## API Documentation

Interactive Swagger docs available at `http://localhost:8000/docs` when the backend is running.

### Key Endpoint Groups

| Group | Base Path | Endpoints |
|---|---|---|
| Auth | `/api/v1/auth/` | register, login |
| Users | `/api/v1/users/` | profile, onboard, resume |
| Content | `/api/v1/content/` | domains, concepts, questions, tips, search |
| Interviews | `/api/v1/interviews/` | create, answers, complete, debrief, replay, difficulty |
| Practice | `/api/v1/practice/` | daily challenge, submit |
| Progress | `/api/v1/progress/` | stats, skill-radar, history, achievements |
| Leaderboard | `/api/v1/leaderboard/` | global, weekly |
| Access | `/api/v1/access/` | check tier, list plans |
| Admin | `/api/v1/admin/` | CRUD domains/concepts/questions, features, analytics |
| Premium | `/api/v1/premium/` | evaluate-answer, learning-path |

---

## Testing

```bash
cd backend
pytest -v
```

**67 tests** covering all endpoint groups:
- Auth (register, login, duplicate email)
- Users (profile, update, onboard, resume)
- Content (domains, concepts, questions, tips, search)
- Interviews (create, answers, complete, debrief, replay, difficulty)
- Practice (daily, submit)
- Progress (stats, skill-radar, history, achievements)
- Leaderboard (global, weekly)
- Access (check, plans)
- Admin (CRUD, analytics, auth guards)
- Premium (tier gating, LLM mock, validation, error handling)

---

## Cost Analysis

### Phase 1 — Zero LLM (10K users/month)

| Component | Monthly Cost |
|---|---|
| Compute (Fly.io/Railway) | ~$10 |
| Database (Neon free tier) | $0–$25 |
| Content Storage (R2) | ~$5 |
| Domain + SSL | ~$1 |
| **Total** | **$16–$41** |
| **Per User** | **$0.002–$0.004** |

### Phase 2 — Premium LLM Features

| Feature | Model | Cost/Request |
|---|---|---|
| LLM-Graded Assessment | Claude Sonnet | ~$0.014 |
| Adaptive Learning Path | Claude Sonnet | ~$0.018 |

### Revenue Model

| Tier | Price | Features |
|---|---|---|
| Free | $0 | 3 tech domains, 3 interviews/day, basic quizzes |
| Premium | $9.99/mo | All domains, unlimited interviews, all company modes |
| Pro | $19.99/mo | Premium + LLM grading + adaptive learning path |

See [docs/cost-analysis.md](docs/cost-analysis.md) for detailed breakdown.

---

## Team

**Hackathon 4 — Panaversity Agent Factory Development**

- **Shehroz Hanif** — Developer

---

## License

This project was built for the Panaversity Agent Factory Development Hackathon 4.
