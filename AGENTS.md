# InterviewIQ — Universal AI Interview Coach & Skill Gap Analyzer

> **Hackathon 4 — Course Companion FTE (Digital Full-Time Equivalent)**
> Panaversity Agent Factory Development Hackathon

---

## Project Overview

**Product Name:** InterviewIQ
**Tagline:** Your AI Interview Coach — Any Field, Any Level
**USPs:** Stress Mode (realistic interviewer) + Skill Radar (visual performance tracking)
**Type:** Universal — works for ANY profession (CS, Mechanical, Commerce, Medicine, Arts, etc.)

InterviewIQ is a **conversation-driven intelligent system**, NOT a content-based system. ChatGPT IS the knowledge brain — it handles all domains, all questions, all explanations. The backend handles structure, sessions, tracking, and control.

### Core Architecture Principle

```
ChatGPT = Knowledge Brain (generates questions, evaluates answers, teaches)
Backend = Structure + Control (tracks users, sessions, answers, skills, progress)
Frontend = Experience (UI for web app, conversational for ChatGPT App)
```

### Architecture Summary

| Component | Technology | Phase |
|---|---|---|
| ChatGPT App Frontend | OpenAI Apps SDK | Phase 1 & 2 |
| Deterministic Backend | FastAPI (Python) | Phase 1 |
| Hybrid Backend | FastAPI + LLM API Calls | Phase 2 |
| Web Frontend | Next.js / React | Phase 3 |
| Content Storage | Cloudflare R2 | All Phases |
| Database | PostgreSQL (Neon/Supabase) | All Phases |

### User Modes

| User Goal | Mode |
|---|---|
| Job Interview Prep | Interview Mode (Stress/Friendly, Company styles) |
| Exam Preparation | Teaching Mode (concepts, quizzes) |
| Skill Assessment | Assessment Mode (diagnostic, Skill Radar) |
| Career Switch | Career Mode (gap analysis, roadmap) |

### Content Model

- **Tech domains** (HTML, CSS, JS, React, TS, System Design, Behavioral): Pre-stored R2 content + ChatGPT
- **All other domains**: ChatGPT generates from its knowledge

---

## Feature List (35 Features)

| # | Feature | Phase | Tier |
|---|---|---|---|
| 1-6 | Core 6 (Content, Navigation, Q&A, Quizzes, Progress, Freemium) | 1 | Free |
| 7-8 | Session-Based Interviews + Dynamic Persona | 1 | Free |
| 9-12 | 4 Modes (Interview, Teaching, Assessment, Career Switch) | 1 | Free |
| 13 | Company Styles (Google, Amazon, Meta, Startup) | 1 | Premium |
| 14 | Daily Practice (3-question challenge + streak) | 1 | Free |
| 15 | Resume-Based Personalization | 1 | Free |
| 16 | Behavioral Interview STAR System | 1 | Free |
| 17 | Voice Interview Mode (Web Speech API) | 3 | Premium |
| 18 | Real-Time Feedback + Per-Answer Ideal Answer | 1 | Free |
| 19 | Adaptive Difficulty Engine | 1 | Free |
| 20 | Leaderboard (global + weekly) | 1 | Free |
| 21 | Interview Replay & History | 1 | Free |
| 22 | AI Interviewer Personalities (HR/Technical/FAANG) | 1 | Free |
| 23 | Goal-Based Smart Dashboard + Readiness Score | 3 | Free |
| 24 | Error & Edge Case Handling | All | All |
| 25 | Admin Panel (CRUD domains/concepts/questions, feature flags) | 3 | Admin |
| 26 | Offline / Low Network Handling | 3 | Free |
| 27 | LLM-Graded Assessments (Stress Mode) | 2 | Pro |
| 28 | Adaptive Learning Path (Skill Radar) | 2 | Pro |
| 29-31 | Skill Radar, Badges, Onboarding Flow | 1-3 | Free |
| 32 | Real Interview Behavior (Follow-up Memory + Interruptions) | 1 | Free |
| 33-35 | Per-Answer Feedback, Next Steps Engine, Sub-Skill Gap Detection | 1 | Free |

---

## Key Constraints

- **Phase 1:** Backend performs ZERO LLM inference. LLM code ONLY in `routers/premium.py` and `services/premium.py`.
- **Phase 2:** Max 2 hybrid features, premium-gated, user-initiated, cost-tracked, isolated `/premium/` routes.
- **Phase 2 Endpoints:** `POST /premium/evaluate-answer`, `GET /premium/learning-path/{user_id}`

---

## Database Schema

```sql
users: id, name, email, field, goal, level, tier, role, created_at
user_resumes: id, user_id, raw_text, parsed_skills, parsed_experience, parsed_education, target_roles, uploaded_at
interviews: id, user_id, domain, mode, company, personality, goal_type, difficulty_level, feedback_enabled, status, score, started_at, completed_at
interview_answers: id, interview_id, question_number, question_text, answer_text, score, feedback, difficulty_at_time, sub_skill, star_coverage, created_at
user_skills: id, user_id, skill_name, score, interviews_count, last_updated
user_streaks: id, user_id, current_streak, longest_streak, last_active_date
achievements: id, user_id, badge_name, earned_at
leaderboard_scores: id, user_id, field, domain, total_score, interviews_completed, badges_count, streak_days, week_start, updated_at
feature_flags: id, feature_name, enabled, tier_required, updated_at
```

---

## API Reference

Full API docs at `/docs` (OpenAPI/Swagger). Key route groups:

- **Auth:** `POST /auth/register`, `/auth/login`
- **Users:** `GET/PUT /users/{id}`, `POST /users/onboard`, `POST/GET /users/{id}/resume`
- **Content:** `GET /content/domains/*`, `/content/search`
- **Interviews:** `POST /interviews`, `POST /interviews/{id}/answers`, `PUT /interviews/{id}/complete`, `GET /interviews/{id}/debrief|replay|difficulty`
- **Practice:** `GET/POST /practice/daily/{user_id}/*`
- **Progress:** `GET /progress/{user_id}/*` (skill-radar, history, achievements, readiness, next-steps)
- **Leaderboard:** `GET /leaderboard`, `/leaderboard/weekly`
- **Access:** `GET /access/check`, `/access/plans`
- **Admin:** CRUD `/admin/domains|concepts|questions`, `GET/PUT /admin/features`, `GET /admin/analytics`
- **Premium (Phase 2):** `POST /premium/evaluate-answer`, `GET /premium/learning-path/{user_id}`

---

## Skills Inventory

### Runtime Skills (Product)

| Skill | Trigger Keywords |
|---|---|
| concept-explainer | "explain", "what is", "how does" |
| quiz-master | "quiz", "test me", "practice" |
| mock-interviewer | "interview me", "mock interview", "stress mode" |
| progress-motivator | "my progress", "streak", "skill radar" |
| socratic-tutor | "help me think", "I'm stuck", "guide me" |

### Development Skills

| Skill | When to Use |
|---|---|
| content-generator | Building content for R2 |
| api-endpoint-builder | Building FastAPI endpoints |
| test-writer | Writing pytest tests |
| zero-llm-validator | **MANDATORY** before committing Phase 1 code |
| skill-creator-pro | Creating new skills |
| context7-efficient | Fetching real-time library docs |

---

## Monetization

| Tier | Price | Key Features |
|---|---|---|
| Free | $0 | 3 tech domains, basic quizzes, 3 interviews/day |
| Premium | $9.99/mo | All domains, unlimited interviews, company modes |
| Pro | $19.99/mo | Premium + LLM grading + Adaptive path |
| Team | $49.99/mo | Pro + Analytics + Multiple seats |

---

## Development Protocol — SpecifyPlus (SDD)

### The Cascade (per feature)

```
/sp.constitution → /sp.specify → /sp.clarify → /sp.plan → /sp.adr (if needed)
→ /sp.tasks → /sp.analyze → /sp.checklist → /sp.implement → /sp.git.commit_pr
```

PHRs created automatically after every step. ADRs suggested on-demand, never auto-created.

### Key Rules

1. Never skip the cascade
2. Constitution first (committed to git)
3. One feature at a time
4. Human at every checkpoint
5. Use `skill-creator-pro` for skill creation, `context7-efficient` for docs

---

## Deliverables Checklist

### Phase 1 — [x] Complete
- [x] Backend has ZERO LLM API calls
- [x] All 6 required features implemented
- [x] ChatGPT App works correctly
- [x] Universal, session-based, progress persists, freemium gate functional

### Phase 2 — [x] Complete
- [x] 2 hybrid features, premium-gated, user-initiated, isolated `/premium/` routes, cost-tracked

### Phase 3 — [x] Complete
- [x] Next.js web app with full dashboard, Skill Radar, onboarding, interview UI
- [x] All features functional and responsive

### Documentation — Mostly Complete
- [x] README, specs, architecture diagram, cost analysis, API docs, ChatGPT manifest
- [ ] Demo video recorded (5 min)

---

## Status Tracker

| Step | Phase | Status |
|---|---|---|
| 0 | Foundation | **Done** |
| 1 | Constitution | **Done** |
| 2 | Phase 1 Backend | **Done** — 50+ endpoints, 60 tests, zero-LLM validated |
| 3 | Content Creation | **Done** — 7 domains, 70 concepts, 140 questions, 35 tips |
| 4 | Phase 1 ChatGPT App | **Done** — 3-layer persona, OpenAPI actions, manifest |
| 5 | Phase 2 Hybrid | **Done** — 2 LLM features, Pro-gated, 9 tests |
| 6 | Phase 3 Web App | **Done** — Next.js, 15 pages, 6 components, Skill Radar |
| 7 | Documentation | **Done** — README, architecture, cost analysis, demo script |
| 8 | Final Validation | **Not Started** |

---

## Step 8: Final Validation Checklist

### Phase 1
- [ ] `zero-llm-validator` passes
- [ ] All 6 required features work
- [ ] All 5 runtime skills functional
- [ ] ChatGPT App connects to backend
- [ ] Universal — test with tech AND non-tech fields
- [ ] Session-based interview tracking end-to-end
- [ ] All pytest tests pass
- [ ] API docs at `/docs`

### Phase 2
- [ ] Both features premium-gated (403 for free users)
- [ ] LLM code only in `premium.py` files
- [ ] Cost tracking logs per-user LLM usage

### Phase 3
- [ ] Web app responsive (mobile + desktop)
- [ ] Onboarding flow works (field → goal → level → resume)
- [ ] Dashboard with readiness score renders
- [ ] Skill Radar chart renders with real data
- [ ] Interview setup: personality, voice, feedback toggle, resume option
- [ ] Interview session: adaptive difficulty, STAR for behavioral, voice I/O
- [ ] Interview debrief + replay works
- [ ] Quiz, Leaderboard, Progress, Admin panel all functional
- [ ] Error handling: retry, empty answer prevention, mid-interview resume
- [ ] Premium features gated in web UI

### Documentation
- [ ] README complete
- [ ] Specs complete (`specs/` directory)
- [ ] Architecture diagram
- [ ] Cost analysis
- [ ] Demo video (5 min)
- [ ] API docs accessible
- [ ] ChatGPT App manifest

---

*Last Updated: 2026-04-10*
