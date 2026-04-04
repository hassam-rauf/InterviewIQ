# InterviewIQ — Universal AI Interview Coach & Skill Gap Analyzer

> **Hackathon 4 — Course Companion FTE (Digital Full-Time Equivalent)**
> Panaversity Agent Factory Development Hackathon

---

## Project Overview

**Product Name:** InterviewIQ
**Tagline:** Your AI Interview Coach — Any Field, Any Level
**USPs:** Stress Mode (realistic interviewer) + Skill Radar (visual performance tracking)
**Type:** Universal — works for ANY profession (CS, Mechanical, Commerce, Medicine, Arts, etc.)

InterviewIQ is a **conversation-driven intelligent system**, NOT a content-based system. ChatGPT IS the knowledge brain — it handles all domains, all questions, all explanations. The backend handles structure, sessions, tracking, and control. This makes InterviewIQ work for any field without pre-storing domain-specific content.

### Course Topic Justification (Hackathon Section 3.3 Compliance)

The hackathon requires teams to choose ONE course topic. InterviewIQ takes a **superior approach**: instead of limiting to one topic, we built a **universal system** that works for ANY professional field. This is possible because:

1. **ChatGPT IS the knowledge brain** — it already knows every domain (CS, mechanical, medicine, commerce, law, etc.), so we don't need to pre-store all content
2. **Pre-stored content for 7 tech domains** (HTML, CSS, JS, React, TypeScript, System Design, Behavioral) satisfies the "Content Delivery" requirement with structured R2 content — equivalent to choosing multiple course topics
3. **Non-tech domains work automatically** — a mechanical engineering student gets the same quality coaching as a frontend developer, powered entirely by ChatGPT's knowledge
4. **This demonstrates the FTE thesis better** — a Digital FTE that can tutor ANY field is more valuable than one locked to a single course, proving the "168 hours/week, unlimited students" promise from Section 2

The pre-stored tech content (7 domains × concepts + questions + tips) exceeds the depth of a single course topic while the universal design shows the true scalability of the Agent Factory Architecture.

### Core Architecture Principle

```
ChatGPT = Knowledge Brain (generates questions, evaluates answers, teaches)
Backend = Structure + Control (tracks users, sessions, answers, skills, progress)
Frontend = Experience (UI for web app, conversational for ChatGPT App)
```

### User Modes (Smart Detection)

| User Goal | Mode | Experience |
|---|---|---|
| Job Interview Prep | Interview Mode | Mock interviews, Stress/Friendly, Company styles |
| Exam Preparation | Teaching Mode | Concept explanations, topic study, practice quizzes |
| Skill Assessment | Assessment Mode | Diagnostic test, Skill Radar, gap analysis |
| Career Switch | Career Mode | Skills gap analysis, interview prep for new field |

### Content Model (Hybrid)

| User's Field | Content Source | Experience |
|---|---|---|
| Tech domains (HTML, CSS, JS, React, etc.) | Pre-stored content from R2 **AND** ChatGPT | Richer — structured content + AI coaching |
| Any other domain (mechanical, commerce, medicine, etc.) | ChatGPT generates from its knowledge | AI-native coaching |

### Dynamic Persona Engineering

ChatGPT's role changes based on user input — NOT hardcoded:

```
Base Role (constant):     "You are an expert interview coach"
+ Domain Layer (dynamic): "The candidate is a mechanical engineer"
+ Mode Layer (dynamic):   "Stress Mode — be strict, ask follow-ups"
= Final Prompt:           Personalized interviewer for that exact user
```

### Complete Feature List (35+ Features)

| # | Feature | Category | Phase | Tier |
|---|---|---|---|---|
| 1 | Content Delivery (hybrid: R2 + ChatGPT) | Core | 1 | Free |
| 2 | Navigation (topic sequencing + session flow) | Core | 1 | Free |
| 3 | Grounded Q&A (content + ChatGPT knowledge) | Core | 1 | Free |
| 4 | Rule-Based Quizzes (MCQ grading + stored banks) | Core | 1 | Free |
| 5 | Progress Tracking (streaks, scores, history) | Core | 1 | Free |
| 6 | Freemium Gate (tier enforcement) | Core | 1 | Free |
| 7 | Session-Based Interviews (any field) | Core | 1 | Free |
| 8 | Dynamic Persona Engineering (3-layer prompt) | Core | 1 | Free |
| 9 | Interview Mode (Stress + Friendly) | Mode | 1 | Free |
| 10 | Teaching Mode (concept-first learning) | Mode | 1 | Free |
| 11 | Assessment Mode (diagnostic test + gap analysis) | Mode | 1 | Free |
| 12 | Career Switch Mode (current → target role, skill gap, roadmap) | Mode | 1 | Free |
| 13 | Company Styles (Google, Amazon, Meta, Startup) | Interview | 1 | Premium |
| 14 | Daily Practice (3-question challenge + streak) | Engagement | 1 | Free |
| 15 | **Resume-Based Personalization** | Intelligence | 1 | Free |
| 16 | **Behavioral Interview STAR System** | Interview | 1 | Free |
| 17 | **Voice Interview Mode** | Interview | 3 | Premium |
| 18 | **Real-Time Feedback During Interview** | Interview | 1 | Free (toggle) |
| 19 | **Adaptive Difficulty System** | Intelligence | 1 | Free |
| 20 | **Leaderboard / Social Comparison** | Engagement | 1 | Free |
| 21 | **Interview Replay & History Enhancement** | Progress | 1 | Free |
| 22 | **AI Interviewer Personality Modes** | Interview | 1 | Free |
| 23 | **Goal-Based Smart Dashboard** | Progress | 3 | Free |
| 24 | **Error & Edge Case Handling** | Infrastructure | All | All |
| 25 | **Admin / Content Management Panel** | Admin | 3 | Admin |
| 26 | **Offline / Low Network Handling** | Infrastructure | 3 | Free |
| 27 | LLM-Graded Assessments (Stress Mode) | Premium | 2 | Pro |
| 28 | Adaptive Learning Path (Skill Radar) | Premium | 2 | Pro |
| 29 | Skill Radar Visualization | Progress | 3 | Free |
| 30 | Achievement Badges & Gamification | Engagement | 1 | Free |
| 31 | Onboarding Flow (field → goal → level) | Core | 1 | Free |
| 32 | **Real Interview Behavior (Follow-up Memory + Interruptions)** | Intelligence | 1 | Free |
| 33 | **Per-Answer Feedback + Ideal Answer** | Interview | 1 | Free |
| 34 | **Personalized "Next Steps" Engine** | Intelligence | 1 | Free |
| 35 | **Granular Sub-Skill Gap Detection** | Intelligence | 1 | Free |

### New Feature Details

#### 15. Resume-Based Personalization (MUST-HAVE)
- **Frontend:**
  - Dashboard section: "Personalized Interview (Resume-Based)"
  - File upload component supporting PDF/DOCX
  - Show uploaded resume status (parsed/pending/none)
  - Button: "Start Resume-Based Interview"
  - Toggle in interview setup: `[ ] Use Resume Personalization`
- **Backend:**
  - `POST /users/{id}/resume` — upload file, extract structured data
  - `GET /users/{id}/resume` — return parsed resume data
  - Extract: skills, experience, projects, education, target roles
  - Store structured JSON in `user_resumes` table
- **AI Logic:**
  - Resume data injected into dynamic persona prompt Layer 2
  - ChatGPT generates questions referencing user's actual experience
  - Example: "I see you worked on a React project — explain how you handled state management"
- **Flow:** Upload PDF/DOCX or paste text → Backend parses → Stores structured data → Interview questions personalize from resume

#### 16. Behavioral Interview STAR System
- Dedicated behavioral interview mode using STAR framework (Situation, Task, Action, Result)
- **UI:** Interview setup adds mode selector: `[Technical] [Behavioral]`
- **Questions:** "Tell me about a time you faced a challenge", "Describe a conflict you resolved"
- **Evaluation per answer:**
  - ChatGPT evaluates against STAR structure
  - Highlights what user covered (S/T/A/R) and what's missing
  - Provides ideal STAR answer sample after evaluation
- **AI Prompt includes:** previous mistakes, user confidence level, mode type
- **Trigger:** User selects "Behavioral" domain or any interview with behavioral questions

#### 17. Voice Interview Mode (Phase 3)
- Speech-to-text for user answers (browser Web Speech API)
- Text-to-speech for interviewer questions (browser SpeechSynthesis API)
- Mic button in interview UI — press to speak, release to submit
- Falls back to text input if voice unavailable
- **Note:** Uses browser APIs only — no backend voice processing

#### 18. Real-Time Feedback + Per-Answer Ideal Answer
- **Toggle:** "Show feedback during interview" (ON for Friendly, OFF for Stress by default)
- **Per-Answer Feedback Format (from ChatGPT):**
  ```
  {
    score: 0-100,
    strengths: ["Clear explanation of virtual DOM", ...],
    improvements: ["Missing time complexity", ...],
    ideal_answer: "An ideal answer would include..."
  }
  ```
- **Frontend display after each answer (when enabled):**
  - Score: 70/100
  - What you did well (strengths)
  - What's missing (improvements)
  - Ideal Answer (expandable)
- **Backend stores per answer:** score, strengths, weaknesses, missing concepts
- **Debrief page:** Shows per-question breakdown (expandable cards with full feedback)
- **Default:** ON for Friendly mode, OFF for Stress mode (user can override)

#### 19. Adaptive Difficulty Engine
- **Tracking per answer:** score (0-100), correctness, confidence
- **Rules:**
  - If last 2 answers score > 75 → increase difficulty
  - If last 2 answers score < 50 → decrease difficulty
  - Otherwise → keep same level
- **Difficulty Levels:**
  - Easy → Basic concept questions
  - Medium → Applied/scenario questions
  - Hard → Deep dives + follow-up probing
- **Backend:**
  - Maintains `current_difficulty` in interview session object
  - Updates after each answer submission
  - `GET /interviews/{id}/difficulty` returns current level
- **AI Prompt:** Includes `"Generate next question at {difficulty} level"`
- **UI:** Live-updating badge showing current difficulty: `[Easy] [Medium] [Hard]`
- Starts at user's stated experience level, adjusts every 2 questions

#### 20. Leaderboard / Social Comparison
- Top users ranked by interview scores, streaks, badges earned
- Weekly leaderboard resets every Monday
- Anonymous display (initials + field) for privacy
- Filter by: field, domain, timeframe
- **Backend:** `GET /leaderboard` (global), `GET /leaderboard/weekly` (weekly reset)

#### 21. Interview Replay & History Enhancement
- Full replay of any past interview (question-by-question with answers + feedback)
- Highlighted mistakes and weak areas in replay view
- Filter history by: domain, date range, score range, mode
- Compare two interviews side-by-side (same domain)
- **Backend:** `GET /interviews/{id}/replay` (full Q&A with annotations)

#### 22. AI Interviewer Personality Modes
- 3 distinct interviewer personalities beyond Stress/Friendly:
  - **HR Interviewer** — focuses on culture fit, soft skills, behavioral questions
  - **Technical Expert** — deep technical dives, follow-up probing, system design
  - **Strict FAANG** — time pressure, no hints, expects concise optimal answers
- Personality is part of the Mode Layer in dynamic persona engineering
- User selects personality during interview setup

#### 23. Goal-Based Smart Dashboard
- Dashboard adapts based on user's goal (set during onboarding)
- Shows "Readiness Score" (0-100%) for their specific goal
- Recommended next actions based on weak areas
- Time estimate to reach goal based on current pace
- Different dashboard layouts for: Job Prep, Exam Prep, Assessment, Career Switch
- **Backend:** `GET /progress/{user_id}/readiness` returns readiness score + recommendations

#### 24. Error & Edge Case Handling
- **API Failure Retry:** Frontend retries failed requests (3 attempts, exponential backoff)
- **Empty Answer Prevention:** Validate non-empty before submission
- **Resume Mid-Interview:** If user disconnects, session stays "active" — can resume later
- **Session Timeout:** Auto-complete interview after 2 hours of inactivity
- **Rate Limiting:** Prevent spam (max 10 interviews/hour for free tier)
- **Graceful Degradation:** If R2 content unavailable, fall back to ChatGPT-only mode

#### 25. Admin / Content Management Panel
- Protected admin routes (admin role required)
- Manage: domains, concepts, quiz questions, company profiles
- Toggle features on/off (feature flags)
- View user analytics: active users, popular domains, conversion rates
- **Backend:** `GET/POST/PUT/DELETE /admin/domains`, `/admin/concepts`, `/admin/questions`, `/admin/features`
- **Frontend:** `/admin` page with tabbed interface

#### 26. Offline / Low Network Handling (Phase 3)
- Cache daily practice questions locally (localStorage/IndexedDB)
- Queue failed API requests for retry when connection restores
- Show cached dashboard data with "Last updated: X" indicator
- Offline-first for read operations, online-required for write operations

#### 32. Real Interview Behavior — Follow-up Memory + Interruptions (DIFFERENTIATOR)
- **Follow-up Memory:**
  - ChatGPT remembers all previous answers within a session
  - If user makes a mistake → AI asks about it again later in a different form
  - Session context grows with each answer (passed via prompt)
- **Interruptions (Stress Mode only):**
  - AI occasionally interrupts mid-flow:
    - "Wait, that's not precise — can you clarify?"
    - "You're missing something important here"
    - "Let me stop you — what about edge cases?"
  - Adds realism and pressure to stress interviews
- **"I Don't Know" Handling:**
  - If user types "I don't know", empty answer, or vague response:
    - AI gives a short explanation of the concept
    - Asks a simpler follow-up to keep the user learning
    - Does NOT skip or penalize harshly — coaches instead
- **AI Prompt includes:** previous answer history, previous mistakes list, user confidence signals, mode type (stress/friendly)

#### 33. Per-Answer Feedback + Ideal Answer System
- **For EVERY answer, ChatGPT returns structured feedback:**
  ```
  {
    score: 0-100,
    strengths: ["clear explanation", "good example"],
    improvements: ["missing edge case", "no time complexity"],
    missing_concepts: ["memoization", "Big O notation"],
    ideal_answer: "An ideal answer would cover X, Y, Z..."
  }
  ```
- **Backend stores per answer:** score, strengths (JSON), weaknesses (JSON), missing_concepts (JSON), ideal_answer
- **Frontend — During Interview (if feedback enabled):**
  ```
  Score: 70/100
  What you did well:
  - Clear explanation of virtual DOM
  Missing:
  - Time complexity
  - Key optimization detail
  Ideal Answer:
  "An ideal answer would include..."
  ```
- **Frontend — Debrief Page:**
  - Per-question expandable cards
  - Each card shows: your answer, score, strengths, weaknesses, ideal answer
  - Highlight missing keywords (visual diff)
- **Replay Page:** Full feedback preserved for every answer in replay view

#### 34. Personalized "Next Steps" Engine (Dashboard AI)
- **Backend analyzes:**
  - Interview history (last 5-10 interviews)
  - Weak domains (lowest skill radar scores)
  - Quiz performance trends
  - Streak and engagement patterns
- **Returns structured recommendations:**
  ```
  {
    focus_area: "React Hooks",
    reason: "Low score in last 2 interviews (avg 45%)",
    actions: [
      "Review useEffect concepts",
      "Take React quiz (10 questions)",
      "Do React mock interview (Friendly mode)"
    ],
    estimated_improvement: "Expected +15% after completing"
  }
  ```
- **Backend:** `GET /progress/{user_id}/next-steps` returns personalized recommendations
- **Frontend — Dashboard section:**
  ```
  Your Next Steps
  
  Focus Area: React Hooks
  
  Why: You scored low in recent interviews (avg 45%)
  
  Recommended:
  [Review Concepts]  [Take Quiz]  [Practice Interview]
  ```
- **Updates dynamically** after every interview completion
- **Optional "Focus Mode" button:** starts an interview targeting ONLY weak topics
- **Different from Readiness Score:** readiness is the gauge, next-steps is the action plan

#### 35. Granular Sub-Skill Gap Detection
- **Principle:** Track sub-skills (not just domains) for precise gap analysis
- **Sub-Skill Hierarchy:**
  ```
  Domain: Frontend
    └─ JavaScript:
        ├─ closures (score: 85)
        ├─ promises (score: 60)
        ├─ async/await (score: 45)
        └─ event loop (score: 30)
    └─ React:
        ├─ useState (score: 90)
        ├─ useEffect (score: 40)
        ├─ performance optimization (score: 25)
        └─ custom hooks (score: 55)
  ```
- **During Interview:**
  - Each question is tagged with a sub-skill (e.g., "closures", "useEffect")
  - When user answers → backend updates score for that specific sub-skill
  - ChatGPT returns sub-skill tag with each question evaluation
- **Backend:**
  - `user_skills` table expanded: `skill_name` stores sub-skills (e.g., "javascript.closures")
  - `GET /progress/{user_id}/skill-radar` returns sub-skill breakdown per domain
  - `interview_answers` table: `sub_skill` field added per answer
- **AI Output per answer includes:**
  ```
  {
    sub_skill: "react.useEffect",
    score: 45,
    assessment: "weak"
  }
  ```
- **Frontend — Dashboard / Debrief:**
  ```
  Skill Gaps:

  React Hooks:
  - useEffect → Weak (40%)
  - Dependency arrays → Weak (35%)
  - Cleanup functions → Weak (30%)

  JavaScript:
  - Closures → Strong (85%)
  - Async/Await → Medium (60%)
  - Event Loop → Weak (30%)
  ```
- **Next Steps Integration:**
  - Recommendations target specific sub-skills, not generic domains
  - Example: "Practice useEffect cleanup patterns" instead of "Study React"
- **Skill Radar Enhancement:**
  - Radar chart can drill down: click a domain → see sub-skill breakdown
  - Color coding: Green (>75), Yellow (50-75), Red (<50)

---

## Architecture Summary

| Component | Technology | Phase |
|---|---|---|
| ChatGPT App Frontend | OpenAI Apps SDK | Phase 1 & 2 |
| Deterministic Backend | FastAPI (Python) | Phase 1 |
| Hybrid Backend | FastAPI + LLM API Calls | Phase 2 |
| Web Frontend | Next.js / React | Phase 3 |
| Consolidated Backend | FastAPI + LLM API Calls | Phase 3 |
| Content Storage | Cloudflare R2 | All Phases |
| Database | PostgreSQL (Neon/Supabase) | All Phases |

---

## Phase 1 — Zero-Backend-LLM (ChatGPT App)

**Principle:** Backend performs ZERO LLM inference. ChatGPT handles all explanation, tutoring, interviewing, and adaptation.

### Required Features (Hackathon 6 Features)

| # | Feature | Backend Does | ChatGPT Does |
|---|---|---|---|
| 1 | Content Delivery | Serve pre-stored content for tech domains; store session data for all domains | Explain concepts, generate questions for any field |
| 2 | Navigation | Return next/prev topics for pre-stored domains; track session flow for all | Suggest optimal learning/interview path |
| 3 | Grounded Q&A | Return relevant content sections (tech domains); return user history | Answer using content + own knowledge for any field |
| 4 | Rule-Based Quizzes | Grade MCQ from pre-stored question banks; store answers for all domains | Present quizzes, encourage, explain; generate questions for non-tech fields |
| 5 | Progress Tracking | Store skill scores, streaks, interview history, achievements | Celebrate, motivate, suggest next steps |
| 6 | Freemium Gate | Check user tier (free/premium/pro) | Explain premium gracefully |

### Phase 1 Backend APIs (Session-Based, Deterministic)

```
AUTH & USERS
  POST /auth/register                    → Create account
  POST /auth/login                       → Login, get token
  GET  /users/{id}                       → Get user profile
  PUT  /users/{id}                       → Update profile
  POST /users/onboard                    → Store field, goal, level (onboarding)
  POST /users/{id}/resume                → Upload/paste resume text
  GET  /users/{id}/resume                → Get parsed resume data (skills, experience)

CONTENT (pre-stored tech domains — served from R2/DB)
  GET  /content/domains                  → List available pre-stored domains
  GET  /content/domains/{id}             → Domain detail
  GET  /content/domains/{id}/concepts    → Concepts for a domain
  GET  /content/domains/{id}/questions   → MCQ questions for a domain
  GET  /content/domains/{id}/tips        → Interview tips
  GET  /content/search?q={query}         → Search across pre-stored content

INTERVIEWS (session-based — works for ANY field)
  POST /interviews                       → Start interview session
  GET  /interviews/{id}                  → Get interview details
  POST /interviews/{id}/answers          → Submit answer (backend stores it)
  PUT  /interviews/{id}/complete         → End interview, trigger score calc
  GET  /interviews/{id}/debrief          → Get debrief (strengths, weaknesses)
  GET  /interviews/{id}/replay           → Full Q&A replay with annotations
  GET  /interviews/{id}/difficulty       → Current difficulty level (adaptive)

PRACTICE
  GET  /practice/daily/{user_id}         → Daily challenge (3 questions)
  POST /practice/daily/{user_id}/submit  → Submit daily answers

PROGRESS & SKILLS
  GET  /progress/{user_id}               → Overall progress (streak, stats)
  GET  /progress/{user_id}/skill-radar   → Skill scores per topic
  GET  /progress/{user_id}/history       → Interview history list
  GET  /progress/{user_id}/achievements  → Unlocked badges
  GET  /progress/{user_id}/readiness     → Readiness score + recommendations
  GET  /progress/{user_id}/next-steps    → Personalized next steps (focus area + actions)

LEADERBOARD
  GET  /leaderboard                      → Global leaderboard (top users)
  GET  /leaderboard/weekly               → Weekly leaderboard (resets Monday)

ACCESS CONTROL
  GET  /access/check                     → Check user's tier (free/premium/pro)
  GET  /access/plans                     → List available plans

ADMIN (protected — admin role required)
  GET    /admin/domains                  → List all domains
  POST   /admin/domains                  → Create domain
  PUT    /admin/domains/{id}             → Update domain
  DELETE /admin/domains/{id}             → Delete domain
  GET    /admin/concepts                 → List all concepts
  POST   /admin/concepts                 → Create concept
  PUT    /admin/concepts/{id}            → Update concept
  DELETE /admin/concepts/{id}            → Delete concept
  GET    /admin/questions                → List all questions
  POST   /admin/questions                → Create question
  PUT    /admin/questions/{id}           → Update question
  DELETE /admin/questions/{id}           → Delete question
  GET    /admin/features                 → List feature flags
  PUT    /admin/features/{id}            → Toggle feature on/off
  GET    /admin/analytics                → User analytics (active users, popular domains)
```

### Phase 1 Constraints

- **ALLOWED:** Auth APIs, Content APIs, Interview Session APIs, Progress APIs, Search APIs, Access Control
- **FORBIDDEN:** LLM API calls, RAG summarization, Prompt orchestration, Agent loops, Content generation

### Database Schema

```sql
users
  id, name, email, field, goal, level, tier (free/premium/pro),
  role (user/admin), created_at

user_resumes
  id, user_id, raw_text, parsed_skills (JSON), parsed_experience (JSON),
  parsed_education (JSON), target_roles (JSON), uploaded_at

interviews
  id, user_id, domain, mode (stress/friendly), company,
  personality (hr/technical/faang), goal_type (interview/exam/assessment/career_switch),
  difficulty_level (easy/medium/hard), feedback_enabled (bool),
  status (active/completed/abandoned), score, started_at, completed_at

interview_answers
  id, interview_id, question_number, question_text, answer_text,
  score, feedback, difficulty_at_time, sub_skill, star_coverage (JSON), created_at

user_skills
  id, user_id, skill_name, score (0-100), interviews_count, last_updated

user_streaks
  id, user_id, current_streak, longest_streak, last_active_date

achievements
  id, user_id, badge_name, earned_at

leaderboard_scores
  id, user_id, field, domain, total_score, interviews_completed,
  badges_count, streak_days, week_start, updated_at

feature_flags
  id, feature_name, enabled (bool), tier_required, updated_at
```

---

## Phase 2 — Hybrid Intelligence (Premium Features)

**Principle:** Selective backend intelligence, premium-gated, user-initiated, cost-tracked.

### Chosen Hybrid Features (2 of 4)

| Feature | What It Does | Why It Needs LLM | Maps To |
|---|---|---|---|
| B. LLM-Graded Assessments | Evaluate free-form interview answers with detailed feedback | Rule-based can't judge open-ended reasoning, communication, depth | **Stress Mode** |
| A. Adaptive Learning Path | Analyze answer patterns, generate personalized weak-area recommendations | Requires reasoning over learning data across domains | **Skill Radar** |

### Phase 2 Backend APIs (Hybrid, Premium-Gated)

```
POST /premium/evaluate-answer          → LLM grades free-form interview answer
GET  /premium/learning-path/{user_id}  → LLM generates personalized roadmap
```

### Phase 2 Rules

- Feature-scoped (limited to these 2 features only)
- User-initiated (user explicitly requests it)
- Premium-gated (paid users only)
- Isolated (separate `/premium/` API routes)
- Cost-tracked (monitor per-user LLM cost)

---

## Phase 3 — Full Web App (Next.js)

### Phase 3 Architecture

```
Web App (Next.js)
  ↓
Backend (FastAPI — All Features)
  └─ LLM calls (for premium features only)
```

---

## Content Structure (Cloudflare R2 — Tech Domains Only)

Pre-stored content exists ONLY for tech domains. All other domains use ChatGPT's knowledge.

```
content/
├── domains/
│   ├── javascript/
│   │   ├── concepts.json        # Theory & learning content
│   │   ├── questions.json       # Interview questions + answer keys
│   │   └── tips.json            # Interview tips & best practices
│   ├── react/
│   ├── css/
│   ├── html/
│   ├── typescript/
│   ├── system-design/
│   └── behavioral/
├── company-profiles/
│   ├── google.json              # Interview style, focus areas, difficulty
│   ├── amazon.json
│   ├── meta.json
│   └── startup.json
└── metadata/
    └── curriculum.json          # Navigation order, prerequisites, domain map
```

---

## Skills Inventory (All 9 Created)

### Runtime Skills (Required — Part of the Product)

These skills are used by the ChatGPT App to deliver consistent interview coaching. Required by Hackathon 4 Section 8.

| # | Skill | Type | Path | Trigger Keywords | Status |
|---|---|---|---|---|---|
| 1 | **concept-explainer** | Guide | `.claude/skills/concept-explainer/` | "explain", "what is", "how does" | Created |
| 2 | **quiz-master** | Guide | `.claude/skills/quiz-master/` | "quiz", "test me", "practice" | Created |
| 3 | **mock-interviewer** | Guide | `.claude/skills/mock-interviewer/` | "interview me", "mock interview", "stress mode" | Created |
| 4 | **progress-motivator** | Guide | `.claude/skills/progress-motivator/` | "my progress", "streak", "skill radar" | Created |
| 5 | **socratic-tutor** | Guide | `.claude/skills/socratic-tutor/` | "help me think", "I'm stuck", "guide me", "don't tell me" | To Create |

**Note on `socratic-tutor`:** Required by Hackathon 4 Section 8.1. Guides learning through questions rather than giving direct answers. When a user says "I'm stuck" or "help me think", this skill activates Socratic method — asking guiding questions, giving hints, and leading the user to discover the answer themselves. Critical for Teaching Mode and Exam Preparation.

### Development Skills (Professional Quality — Our Build Tools)

These skills are used by us during development to produce consistent, high-quality output.

| # | Skill | Type | Path | Purpose | Status |
|---|---|---|---|---|---|
| 6 | **content-generator** | Builder | `.claude/skills/content-generator/` | Generate interview content in correct JSON format for R2 | Created |
| 7 | **api-endpoint-builder** | Builder | `.claude/skills/api-endpoint-builder/` | Create FastAPI endpoints with consistent patterns | Created |
| 8 | **zero-llm-validator** | Validator | `.claude/skills/zero-llm-validator/` | Audit backend for LLM violations (prevents disqualification) | Created |
| 9 | **test-writer** | Builder | `.claude/skills/test-writer/` | Generate pytest tests for every API endpoint | Created |

### Pre-installed Tools

| Skill | Path | Purpose |
|---|---|---|
| **skill-creator-pro** | `.claude/skills/skill-creator-pro/` | Creates all skills with proper structure |
| **context7-efficient** | `.claude/skills/context7-efficient/` | Fetches real-time library documentation |

### Skill Usage Map (When to Use What)

```
Building content for R2?          → content-generator
Building a FastAPI endpoint?      → api-endpoint-builder
Writing tests?                    → test-writer
Before committing Phase 1 code?  → zero-llm-validator (MANDATORY)
Need library docs?                → context7-efficient
Creating a new skill?             → skill-creator-pro
```

---

## Cost Analysis

### Phase 1 (Zero-Backend-LLM)

| Component | Est. Monthly (10K users) |
|---|---|
| Cloudflare R2 | ~$5 |
| Database (Neon/Supabase) | $0 - $25 |
| Compute (Fly.io/Railway) | ~$10 |
| Domain + SSL | ~$1 |
| **TOTAL** | **$16 - $41** |
| **Cost per User** | **$0.002 - $0.004** |

### Phase 2 (Hybrid — Premium Only)

| Feature | LLM Model | Est. Cost/Request |
|---|---|---|
| LLM-Graded Assessment (Stress Mode) | Claude Sonnet | ~$0.014 |
| Adaptive Learning Path (Skill Radar) | Claude Sonnet | ~$0.018 |

### Monetization

| Tier | Price | Features |
|---|---|---|
| Free | $0 | 3 tech domains, basic quizzes, ChatGPT coaching, 3 interviews/day |
| Premium | $9.99/mo | All tech domains, unlimited interviews, all company modes, progress tracking |
| Pro | $19.99/mo | Premium + Stress Mode (LLM grading) + Skill Radar (adaptive path) |
| Team | $49.99/mo | Pro + Analytics + Multiple seats |

---

## Deliverables Checklist

### Phase 1
- [x] Backend has ZERO LLM API calls
- [x] All 6 required features implemented
- [x] ChatGPT App works correctly
- [x] Universal — works for any field
- [x] Session-based interview tracking
- [x] Progress tracking persists
- [x] Freemium gate is functional

### Phase 2
- [x] Maximum 2 hybrid features (LLM Assessment + Adaptive Path)
- [x] Features are premium-gated
- [x] Features are user-initiated
- [x] Architecture clearly separated (`/premium/` routes)
- [x] Cost tracking implemented

### Phase 3
- [ ] Next.js web app with full dashboard
- [ ] Skill Radar visualization
- [ ] Onboarding flow (field, goal, level, resume)
- [ ] Interview session UI (chat-like + voice mode + adaptive difficulty)
- [ ] AI Interviewer Personality selection (HR, Technical, FAANG)
- [ ] Real-time feedback toggle in interview
- [ ] Behavioral STAR feedback display
- [ ] Resume-based personalized interviews
- [ ] Interview replay with highlighted mistakes
- [ ] Leaderboard (global + weekly)
- [ ] Career Switch flow (skill gap + roadmap)
- [ ] Goal-based smart dashboard with readiness score
- [ ] Admin panel (domains, concepts, questions, feature flags, analytics)
- [ ] Offline/low-network handling (cached daily practice, retry queue)
- [ ] Error handling (retry, empty answer prevention, resume mid-interview)
- [ ] All features functional and responsive
- [ ] Progress tracking persists
- [ ] Freemium gate is functional

### Documentation
- [ ] README is complete
- [ ] Spec Document (`specs/` directory — all feature specs, plans, tasks)
- [ ] Architecture diagram included
- [ ] Cost analysis submitted
- [ ] Demo video recorded (5 min)
- [ ] API documentation (OpenAPI/Swagger)
- [ ] ChatGPT App Manifest (YAML)

---

## Development Protocol — SpecifyPlus (Spec-Driven Development)

We use **SpecifyPlus (SDD)** to build InterviewIQ. Every feature follows a strict cascade where each phase feeds the next. No skipping steps.

### The Cascade (Our Build Order)

```
┌─────────────────────────────────────────────────────────────┐
│  SETUP (once — before any feature work)                     │
│                                                             │
│  1. /sp.constitution    → Project-wide quality standards    │
│     git commit          → Lock standards in git             │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  DEFINE (per feature)                                       │
│                                                             │
│  2. /sp.specify         → WHAT are we building?             │
│  3. /sp.clarify         → Any gaps or ambiguities?          │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  DESIGN (per feature)                                       │
│                                                             │
│  4. /sp.plan            → HOW will we build it?             │
│     /sp.adr             → Document significant decisions    │
│  5. /sp.tasks           → Break into atomic work units      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  VALIDATE (before building)                                 │
│                                                             │
│  6. /sp.analyze         → Spec ↔ Plan ↔ Tasks aligned?     │
│  7. /sp.checklist       → Generate validation checklist     │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  BUILD (per feature)                                        │
│                                                             │
│  8. /sp.implement       → Execute tasks + checkpoints       │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  SHIP (per feature)                                         │
│                                                             │
│  9. /sp.git.commit_pr   → Commit + create PR                │
└─────────────────────────────────────────────────────────────┘

PHRs created AUTOMATICALLY after every step.
ADRs triggered ON-DEMAND when significant decisions detected.
```

### Feature Breakdown (How We Apply the Cascade)

#### Feature 1: Phase 1 Backend — Session-Based APIs
```
/sp.specify  → Define all APIs (auth, content, interviews, progress, access)
/sp.clarify  → Resolve gaps (DB schema, session flow, auth approach)
/sp.plan     → FastAPI project structure, API design, database schema
/sp.tasks    → Atomic tasks: setup, models, each router group, services, tests
/sp.analyze  → Verify all 6 hackathon features have tasks
/sp.checklist → Validation criteria for Phase 1
/sp.implement → Build it (with checkpoints after each API group)
/sp.git.commit_pr → Ship Phase 1 backend
```

#### Feature 2: Phase 1 ChatGPT App — OpenAI Apps SDK
```
/sp.specify  → Define ChatGPT App behavior, dynamic persona, skill triggers
/sp.clarify  → Resolve: manifest format, API connection, persona engineering
/sp.plan     → System prompt structure, action definitions, skill integration
/sp.tasks    → Atomic tasks: manifest, system prompt, actions, testing
/sp.analyze  → Verify all 6 features accessible via ChatGPT
/sp.checklist → Validation criteria
/sp.implement → Build it
/sp.git.commit_pr → Ship Phase 1 ChatGPT App
```

#### Feature 3: Phase 2 — Hybrid Premium Features
```
/sp.specify  → Define Stress Mode (LLM grading) + Skill Radar (adaptive path)
/sp.clarify  → Resolve: LLM model choice, cost caps, premium gating logic
/sp.plan     → Isolated /premium/ routes, LLM integration, cost tracking
/sp.tasks    → Atomic tasks: premium middleware, evaluate-answer, learning-path, tests
/sp.analyze  → Verify hybrid features are isolated, premium-gated
/sp.checklist → Validation criteria
/sp.implement → Build it
/sp.git.commit_pr → Ship Phase 2
```

#### Feature 4: Phase 3 — Next.js Web App
```
/sp.specify  → Define full web app (onboarding, dashboard, interview UI, Skill Radar)
/sp.clarify  → Resolve: component library, auth flow, API integration
/sp.plan     → Next.js project structure, pages, components, state management
/sp.tasks    → Atomic tasks: setup, layout, each page/feature, responsive design, tests
/sp.analyze  → Verify all features covered
/sp.checklist → Validation criteria
/sp.implement → Build it
/sp.git.commit_pr → Ship Phase 3
```

### Project File Structure (SpecifyPlus)

```
FTE/
├── AGENTS.md                              # This file — project blueprint
├── CLAUDE.md                              # AI behavioral instructions
├── .specify/
│   ├── memory/
│   │   └── constitution.md                # Global quality standards
│   └── templates/                         # SDD templates
├── specs/
│   ├── phase1-backend/
│   │   ├── spec.md                        # Phase 1 backend specification
│   │   ├── plan.md                        # Phase 1 backend architecture
│   │   └── tasks.md                       # Phase 1 backend work units
│   ├── phase1-chatgpt-app/
│   │   ├── spec.md
│   │   ├── plan.md
│   │   └── tasks.md
│   ├── phase2-hybrid/
│   │   ├── spec.md
│   │   ├── plan.md
│   │   └── tasks.md
│   └── phase3-webapp/
│       ├── spec.md
│       ├── plan.md
│       └── tasks.md
├── history/
│   ├── prompts/                           # PHRs (auto-generated)
│   │   ├── constitution/
│   │   ├── phase1-backend/
│   │   ├── phase1-chatgpt-app/
│   │   ├── phase2-hybrid/
│   │   ├── phase3-webapp/
│   │   └── general/
│   └── adr/                               # Architecture Decision Records
├── backend/                               # FastAPI application
├── chatgpt-app/                           # ChatGPT App manifest + skills
├── webapp/                                # Next.js application
└── content/                               # Pre-stored content (tech domains for R2)
```

### Available Development Tools (Pre-installed Skills)

| Skill | Path | Purpose | When to Use |
|---|---|---|---|
| **Skill Creator Pro** | `.claude/skills/skill-creator-pro/` | Create any new SKILL.md file with proper structure | Whenever we need to create runtime or development skills |
| **Context7 Efficient** | `.claude/skills/context7-efficient/` | Fetch real-time documentation and up-to-date information | Whenever we need current docs for FastAPI, Next.js, OpenAI Apps SDK, or any library |

**Rules:**
- **Creating skills?** Always use `skill-creator-pro`. Never write SKILL.md files manually.
- **Need docs or real-time info?** Always use `context7-efficient` first. Never rely on stale internal knowledge for library APIs, SDK usage, or framework patterns.

### Key Rules

1. **Never skip the cascade.** Constitution → Spec → Clarify → Plan → Tasks → Analyze → Checklist → Implement → Ship.
2. **Constitution first.** Commit it to git before starting any feature.
3. **One feature at a time.** Complete the full cascade for each feature before starting the next.
4. **Human at every checkpoint.** No autonomous progression past phase boundaries.
5. **PHRs are automatic.** Every interaction is recorded for traceability.
6. **ADRs on demand.** Suggest when significant decisions detected, never auto-create.
7. **Use `skill-creator-pro`** for all skill creation. No manual SKILL.md writing.
8. **Use `context7-efficient`** for all real-time documentation fetching. No guessing APIs.

---

## Complete Implementation Flow

This is the full step-by-step flow for building InterviewIQ from start to finish. Each step must be completed before moving to the next. Update status as we go.

### Visual Flow

```
Step 0: Foundation (DONE)
     ↓
Step 1: Constitution
     ↓
Step 2: Phase 1 Backend ──→ Step 3: Content Creation ──→ Step 4: ChatGPT App
     ↓                                                        ↓
Step 5: Phase 2 Hybrid (premium endpoints)                    │
     ↓                                                        │
Step 6: Phase 3 Web App ←────────────────────────────────────┘
     ↓
Step 7: Documentation & Polish
     ↓
Step 8: Final Validation
     ↓
SUBMIT
```

---

### Step 0: Foundation [DONE]

| Task | Status | Output |
|---|---|---|
| Read requirements | Done | `requirment.md` |
| Choose idea (InterviewIQ) | Done | `idea.md` |
| Create project blueprint | Done | `AGENTS.md` |
| Add SpecifyPlus protocol | Done | Cascade workflow |
| Create all 9 skills | Done | `.claude/skills/` (5 runtime + 4 dev) |
| Define product design (universal, session-based) | Done | This document |
| Review & approve 5 key decisions | Done | Universal, hybrid content, multi-mode, session API, DB sessions |

---

### Step 1: Constitution [DONE]

**Command:** `/sp.constitution`
**Output:** `.specify/memory/constitution.md`

**What gets defined:**

| Standard | Details |
|---|---|
| Zero-LLM Rule | Phase 1 backend must have ZERO LLM API calls. Enforced by `zero-llm-validator` before every commit. |
| Universal Design | System must work for any professional field, not just tech |
| Python Standards | Python 3.11+, type hints, Pydantic models, async where needed |
| API Standards | RESTful, session-based, Pydantic models, consistent error format `{"detail": "..."}`, OpenAPI docs |
| Testing | Every endpoint must have tests. Happy path + error cases. pytest + TestClient. |
| Content Quality | Pre-stored interview content must be factually accurate, follow JSON schemas |
| Security | No hardcoded secrets, `.env` for all keys, auth middleware on protected routes |
| Performance | API response < 500ms, content served from cache/R2 |
| TypeScript Standards | (Phase 3) Strict mode, proper typing, no `any` |
| Frontend Standards | (Phase 3) Responsive, accessible, mobile-first |

**After:** Git commit to lock constitution. No feature work starts until this is committed.

---

### Step 2: Feature 1 — Phase 1 Backend [DONE]

**What we build:** FastAPI session-based backend — universal, works for any field.

**Full API List:**

```
AUTH & USERS
  POST /auth/register                    → Create account
  POST /auth/login                       → Login, get token
  GET  /users/{id}                       → Get user profile
  PUT  /users/{id}                       → Update profile
  POST /users/onboard                    → Store field, goal, level
  POST /users/{id}/resume                → Upload/paste resume text
  GET  /users/{id}/resume                → Get parsed resume data

CONTENT (pre-stored tech domains)
  GET  /content/domains                  → List available pre-stored domains
  GET  /content/domains/{id}             → Domain detail
  GET  /content/domains/{id}/concepts    → Concepts for a domain
  GET  /content/domains/{id}/questions   → MCQ questions for a domain
  GET  /content/domains/{id}/tips        → Interview tips
  GET  /content/search?q={query}         → Search across pre-stored content

INTERVIEWS (session-based — universal)
  POST /interviews                       → Start interview session
  GET  /interviews/{id}                  → Get interview details
  POST /interviews/{id}/answers          → Submit answer
  PUT  /interviews/{id}/complete         → End interview, calc scores
  GET  /interviews/{id}/debrief          → Get debrief
  GET  /interviews/{id}/replay           → Full Q&A replay with annotations
  GET  /interviews/{id}/difficulty       → Current difficulty level

PRACTICE
  GET  /practice/daily/{user_id}         → Daily challenge
  POST /practice/daily/{user_id}/submit  → Submit daily answers

PROGRESS & SKILLS
  GET  /progress/{user_id}               → Overall progress
  GET  /progress/{user_id}/skill-radar   → Skill scores per topic
  GET  /progress/{user_id}/history       → Interview history
  GET  /progress/{user_id}/achievements  → Unlocked badges
  GET  /progress/{user_id}/readiness     → Readiness score + recommendations
  GET  /progress/{user_id}/next-steps    → Personalized next steps (focus area + actions)

LEADERBOARD
  GET  /leaderboard                      → Global leaderboard
  GET  /leaderboard/weekly               → Weekly leaderboard

ACCESS CONTROL
  GET  /access/check                     → Check user tier
  GET  /access/plans                     → List plans

ADMIN (protected — admin role required)
  CRUD /admin/domains                    → Manage domains
  CRUD /admin/concepts                   → Manage concepts
  CRUD /admin/questions                  → Manage questions
  GET/PUT /admin/features                → Toggle feature flags
  GET  /admin/analytics                  → User analytics
```

**SDD Cascade:**

| Step | Command | What | Output |
|---|---|---|---|
| 2.1 | `/sp.specify` | Define all API groups, data models, session flow | `specs/phase1-backend/spec.md` |
| 2.2 | `/sp.clarify` | Resolve: database choice, session design, auth, universal domain handling | Updated spec |
| 2.3 | `/sp.plan` | Project structure, tech decisions, DB schema, API contracts | `specs/phase1-backend/plan.md` |
| 2.4 | `/sp.adr` | Document decisions (database, session design, auth) if significant | `history/adr/*.md` |
| 2.5 | `/sp.tasks` | Atomic work units: setup, models, each router group, services, tests | `specs/phase1-backend/tasks.md` |
| 2.6 | `/sp.analyze` | Verify all 6 hackathon features have complete tasks | Consistency report |
| 2.7 | `/sp.checklist` | Phase 1 validation criteria | Checklist |
| 2.8 | `/sp.implement` | Build backend with checkpoints | Working code in `backend/` |
| 2.9 | `zero-llm-validator` | **MANDATORY** — Audit for LLM violations | Compliance report |
| 2.10 | `/sp.git.commit_pr` | Ship Phase 1 backend | Git commit/PR |

**Skills used:** `api-endpoint-builder`, `test-writer`, `zero-llm-validator`, `context7-efficient`

**Backend project structure:**

```
backend/
├── app/
│   ├── main.py                  # FastAPI app + router includes + CORS
│   ├── config.py                # Settings, env vars
│   ├── database.py              # Database connection + session
│   ├── routers/
│   │   ├── auth.py              # POST /auth/register, /auth/login
│   │   ├── users.py             # GET/PUT /users/{id}, POST /users/onboard, resume
│   │   ├── content.py           # GET /content/domains/*, /content/search
│   │   ├── interviews.py        # POST /interviews, answers, complete, debrief, replay, difficulty
│   │   ├── practice.py          # GET/POST /practice/daily/*
│   │   ├── progress.py          # GET /progress/{user_id}/*, readiness
│   │   ├── leaderboard.py       # GET /leaderboard, /leaderboard/weekly
│   │   ├── access.py            # GET /access/check, /access/plans
│   │   ├── admin.py             # CRUD /admin/domains, concepts, questions, features, analytics
│   │   └── premium.py           # Phase 2 ONLY — /premium/* routes
│   ├── models/
│   │   ├── user.py              # User, UserOnboard, UserResume Pydantic models
│   │   ├── interview.py         # Interview, InterviewAnswer, Replay models
│   │   ├── content.py           # Domain, Concept, Question models
│   │   ├── progress.py          # Progress, SkillRadar, Achievement, Readiness models
│   │   ├── leaderboard.py       # Leaderboard entry models
│   │   ├── admin.py             # Admin CRUD + FeatureFlag models
│   │   └── premium.py           # Phase 2 models
│   ├── services/
│   │   ├── auth.py              # JWT token, password hashing
│   │   ├── content.py           # R2/local content fetching
│   │   ├── interviews.py        # Session management, score calculation, adaptive difficulty
│   │   ├── grading.py           # Rule-based MCQ grading
│   │   ├── resume_parser.py     # Parse resume text → extract skills, experience
│   │   ├── progress.py          # Progress tracking, streak calculation, readiness score
│   │   ├── leaderboard.py       # Leaderboard ranking, weekly reset
│   │   └── premium.py           # Phase 2 ONLY — LLM integration
│   └── middleware/
│       ├── auth.py              # JWT authentication
│       ├── admin_gate.py        # Admin role check
│       ├── rate_limiter.py      # Rate limiting (10 interviews/hour free tier)
│       └── premium_gate.py      # Premium tier check
├── tests/
│   ├── conftest.py              # Fixtures, test client
│   ├── test_auth.py
│   ├── test_users.py
│   ├── test_content.py
│   ├── test_interviews.py
│   ├── test_practice.py
│   ├── test_progress.py
│   ├── test_leaderboard.py
│   ├── test_admin.py
│   ├── test_access.py
│   └── test_premium.py
├── requirements.txt
├── pyproject.toml
└── Dockerfile
```

**Interview Session Flow (How it Works End-to-End):**

```
1. POST /interviews
   Body: {
     "user_id": "...", "domain": "frontend", "mode": "stress",
     "company": "google", "personality": "technical",
     "feedback_enabled": false, "resume_based": true
   }
   → Creates DB row, returns session_id
   → Status: "active", difficulty_level: user's stated level
   → If resume_based: loads parsed resume skills into session context

2. Frontend sends session context to ChatGPT
   → ChatGPT generates first question using dynamic persona
   → Persona includes: domain + mode + personality + resume context (if any)
   → User sees question (text or TTS voice)

3. User answers (text input or voice via Web Speech API)
   POST /interviews/{id}/answers
   Body: {
     "question_text": "Explain closures",
     "answer_text": "A closure is...",
     "question_number": 1
   }
   → Stored in interview_answers table
   → Backend updates running score for adaptive difficulty

4. ChatGPT evaluates answer:
   → If feedback_enabled: gives real-time hints before next question
   → If behavioral question: evaluates STAR coverage (S/T/A/R)
   → Gives feedback, asks next question
   (All intelligence in ChatGPT — zero LLM in backend)

5. GET /interviews/{id}/difficulty
   → Backend returns current difficulty based on running score
   → ChatGPT adjusts: Easy → Medium → Hard (every 2-3 questions)

6. Repeat for 5-10 questions

7. PUT /interviews/{id}/complete
   → Backend calculates: total score, per-topic scores, weak areas
   → Updates user_skills, user_streaks, achievements, leaderboard_scores
   → Returns: { "score": 72, "strengths": [...], "weaknesses": [...] }

8. GET /interviews/{id}/debrief
   → Returns full interview with all Q&A pairs + STAR analysis

9. GET /interviews/{id}/replay (anytime later)
   → Full Q&A replay with annotations, mistakes highlighted
```

**CRITICAL CONSTRAINT:** Zero LLM calls in ALL files except `routers/premium.py` and `services/premium.py`.

---

### Step 3: Content Creation [DONE]

**What we build:** Pre-stored interview content for tech domains + company profiles.

**Content per tech domain:**

| File | Minimum Count | Description |
|---|---|---|
| `concepts.json` | 10 concepts | Theory, explanations, code examples, interview relevance |
| `questions.json` | 20 questions | MCQ with answer keys, explanations, difficulty levels |
| `tips.json` | 5 tips | Interview advice, communication tips, common mistakes |

**Tech domains (pre-stored content):**

| Domain | Free Tier? | Content Focus |
|---|---|---|
| HTML | Yes (free) | Semantic HTML, accessibility, forms, SEO |
| CSS | Yes (free) | Layouts (flex/grid), animations, responsive, specificity |
| JavaScript | Yes (free) | Closures, promises, event loop, prototypes, ES6+ |
| React | No (premium) | Hooks, state, virtual DOM, lifecycle, patterns |
| TypeScript | No (premium) | Type system, generics, utility types, advanced types |
| System Design | No (premium) | Scalability, databases, caching, load balancing |
| Behavioral | No (premium) | STAR method, leadership, conflict, teamwork |

**Note:** Non-tech domains (mechanical, commerce, medicine, etc.) do NOT need pre-stored content. ChatGPT generates everything from its knowledge for those fields.

**Company profiles:** Google, Amazon, Meta, Startup

**Skills used:** `content-generator`

---

### Step 4: Feature 2 — Phase 1 ChatGPT App [DONE]

**What we build:** ChatGPT App with dynamic persona engineering.

**Files:**

```
chatgpt-app/
├── manifest.yaml              # App definition for OpenAI
├── system-prompt.md           # System instructions with dynamic persona + all 4 skills
├── actions/
│   └── openapi.yaml           # API actions connecting to our FastAPI backend
└── README.md                  # Setup instructions
```

**SDD Cascade:**

| Step | Command | What | Output |
|---|---|---|---|
| 4.1 | `/sp.specify` | Define ChatGPT App behavior, dynamic persona, skill triggers | `specs/phase1-chatgpt-app/spec.md` |
| 4.2 | `/sp.clarify` | Resolve: manifest format, persona engineering, action schema | Updated spec |
| 4.3 | `/sp.plan` | System prompt layers, action definitions, skill integration | `specs/phase1-chatgpt-app/plan.md` |
| 4.4 | `/sp.tasks` | Atomic tasks: manifest, system prompt, actions, testing | `specs/phase1-chatgpt-app/tasks.md` |
| 4.5 | `/sp.analyze` | Verify all 6 features + universal coverage | Consistency report |
| 4.6 | `/sp.checklist` | ChatGPT App validation criteria | Checklist |
| 4.7 | `/sp.implement` | Build it with checkpoints | Working ChatGPT App |
| 4.8 | `/sp.git.commit_pr` | Ship Phase 1 ChatGPT App | Git commit/PR |

**System prompt architecture (3-layer dynamic persona):**

```
Layer 1 — Base Role (constant):
  "You are InterviewIQ, an expert interview coach and career mentor.
   Be realistic. Ask one question at a time. Wait for answer. Evaluate."

Layer 2 — Domain (dynamic, from user input):
  "The candidate is a {field} professional.
   Focus on {relevant_skills_for_field}."

Layer 3 — Mode (dynamic, from user choice):
  Friendly: "Be encouraging, give hints, explain after each answer."
  Stress: "Be strict, interrupt weak answers, ask aggressive follow-ups."
```

**ChatGPT App handles:**

| User Type | What ChatGPT Does |
|---|---|
| Frontend Dev | Becomes frontend interviewer — JS, React, CSS questions |
| Mechanical Engineer | Becomes mechanical interviewer — thermo, mechanics, design |
| Commerce Student (exam) | Becomes teacher — explains concepts, tests understanding |
| Commerce Student (job) | Becomes business interviewer — finance, accounting questions |
| Career Switcher | Assesses current skills, interviews for target role |

---

### Step 5: Feature 3 — Phase 2 Hybrid Premium [DONE]

**What we build:** 2 premium-gated LLM-powered features.

**Endpoints:**

```
POST /premium/evaluate-answer          → LLM grades free-form answer
GET  /premium/learning-path/{user_id}  → LLM generates personalized roadmap
```

**SDD Cascade:**

| Step | Command | What | Output |
|---|---|---|---|
| 5.1 | `/sp.specify` | Define Stress Mode grading + Skill Radar adaptive path | `specs/phase2-hybrid/spec.md` |
| 5.2 | `/sp.clarify` | Resolve: LLM model, cost caps, grading rubric | Updated spec |
| 5.3 | `/sp.plan` | Isolated `/premium/` routes, LLM integration, cost tracking | `specs/phase2-hybrid/plan.md` |
| 5.4 | `/sp.adr` | Document LLM model choice and cost strategy | `history/adr/*.md` |
| 5.5 | `/sp.tasks` | Tasks: premium middleware, evaluate, learning-path, tests | `specs/phase2-hybrid/tasks.md` |
| 5.6 | `/sp.analyze` | Verify hybrid features isolated, premium-gated | Consistency report |
| 5.7 | `/sp.checklist` | Phase 2 validation criteria | Checklist |
| 5.8 | `/sp.implement` | Build it with checkpoints | Working premium features |
| 5.9 | `zero-llm-validator` | Verify LLM code ONLY in premium files | Compliance report |
| 5.10 | `/sp.git.commit_pr` | Ship Phase 2 | Git commit/PR |

**Feature A: LLM-Graded Assessments (Stress Mode)**

| Aspect | Detail |
|---|---|
| Endpoint | `POST /premium/evaluate-answer` |
| Input | `{ "interview_id": "...", "answer_text": "...", "domain": "..." }` |
| LLM does | Evaluate accuracy, communication, depth, reasoning |
| Output | `{ "score": 0-100, "feedback": "...", "strengths": [...], "improvements": [...] }` |
| Gated | Premium/Pro users only |
| Cost | ~$0.014 per request |

**Feature B: Adaptive Learning Path (Skill Radar)**

| Aspect | Detail |
|---|---|
| Endpoint | `GET /premium/learning-path/{user_id}` |
| Input | User's progress data from DB |
| LLM does | Analyze patterns, generate personalized study plan |
| Output | `{ "recommendations": [...], "priority_topics": [...], "estimated_time": "..." }` |
| Gated | Pro users only |
| Cost | ~$0.018 per request |

---

### Step 6: Feature 4 — Phase 3 Next.js Web App [NOT STARTED]

**What we build:** Full standalone web application with complete user journey.

**SDD Cascade:**

| Step | Command | What | Output |
|---|---|---|---|
| 6.1 | `/sp.specify` | Define all pages, components, user flows, onboarding | `specs/phase3-webapp/spec.md` |
| 6.2 | `/sp.clarify` | Resolve: UI library, auth flow, state management | Updated spec |
| 6.3 | `/sp.plan` | Next.js structure, components, pages, API integration | `specs/phase3-webapp/plan.md` |
| 6.4 | `/sp.tasks` | Tasks: setup, layout, each page, components, responsive, tests | `specs/phase3-webapp/tasks.md` |
| 6.5 | `/sp.analyze` | Verify all features have pages/components | Consistency report |
| 6.6 | `/sp.checklist` | Web App validation criteria | Checklist |
| 6.7 | `/sp.implement` | Build it with checkpoints | Working web app |
| 6.8 | `/sp.git.commit_pr` | Ship Phase 3 | Git commit/PR |

**Skills used:** `context7-efficient` (Next.js, React docs)

**Complete User Journey (Web App):**

```
LANDING PAGE (/)
  → "Your AI Interview Coach — Any Field, Any Level"
  → [Start Free] → [Login]
     ↓
ONBOARDING (/onboard) — 4 screens
  → Screen 1: "What's your field?"
    [Frontend Dev] [Backend Dev] [Mechanical Eng] [Commerce] [Data Science] [Other: ___]
  → Screen 2: "What's your goal?"
    [Job Interview Prep] [Exam Preparation] [Skill Assessment] [Career Switch]
  → Screen 3: "What's your experience level?"
    [Beginner/Student] [Intermediate] [Advanced]
  → Screen 4 (optional): "Paste your resume for personalized interviews"
    [Paste Resume Text] [Upload PDF] [Skip]
  → POST /users/onboard → stores profile
  → POST /users/{id}/resume → parses & stores resume (if provided)
     ↓
DASHBOARD (/dashboard) — Goal-Based Smart Dashboard
  → Readiness Score: "You are 72% ready for Frontend Interviews"
  → Skill Radar chart (empty initially, fills with data)
  → Streak counter + leaderboard rank
  → Recommended next actions (based on weak areas)
  → Quick actions: [Start Interview] [Quick Practice] [Review Concepts]
  → Recent interview history
  → Achievements
  → Dashboard layout adapts to user's goal (Job Prep / Exam Prep / Assessment / Career Switch)
     ↓
USER ACTIONS:
  │
  ├── INTERVIEW (/interview)
  │   → Setup: domain, company style, mode (stress/friendly), personality (HR/Technical/FAANG)
  │   → Options: question count, feedback toggle (live hints ON/OFF), voice mode toggle
  │   → "Interview based on your resume" option (if resume uploaded)
  │   → POST /interviews → session created
  │   → /interview/session → Chat UI
  │     → Question → User answers (text or voice) → Feedback → Next question
  │     → Adaptive difficulty: Easy → Medium → Hard (auto-adjusts)
  │     → Real-time hints (if enabled): "Be more specific", "Give an example"
  │     → STAR evaluation for behavioral questions (S/T/A/R coverage shown)
  │     → POST /interviews/{id}/answers (each answer stored)
  │   → PUT /interviews/{id}/complete
  │   → /interview/debrief → Score, strengths, weaknesses, STAR analysis, next steps
  │
  ├── QUICK PRACTICE (/practice)
  │   → GET /practice/daily/{user_id}
  │   → 3 MCQ questions → immediate feedback
  │   → Streak increments
  │   → Cached offline for low-network scenarios
  │
  ├── DOMAINS (/domains) — tech domains with pre-stored content
  │   → Domain list with progress bars + lock icons
  │   → /domains/[id] → Concept list
  │   → /domains/[id]/concepts/[conceptId] → Full concept explanation
  │   → /domains/[id]/quiz → MCQ quiz from stored questions
  │
  ├── PROGRESS (/progress)
  │   → Full Skill Radar chart
  │   → Interview history with scores (filter by domain, date, score, mode)
  │   → Interview Replay: click any past interview → full Q&A with mistakes highlighted
  │   → Compare two interviews side-by-side
  │   → Streak stats
  │   → Achievement badges
  │
  ├── LEADERBOARD (/leaderboard)
  │   → Global ranking (top users by score/streak/badges)
  │   → Weekly leaderboard (resets Monday)
  │   → User rank: "Top 15% in Frontend Interviews"
  │   → Filter by: field, domain, timeframe
  │   → Anonymous display (initials + field) for privacy
  │
  ├── CAREER SWITCH (/career-switch)
  │   → Input: current role → target role
  │   → Skill gap analysis (what you have vs what you need)
  │   → Learning roadmap to target role
  │   → Progress toward target role
  │
  ├── COMPANY MODE (/company)
  │   → Google, Amazon, Meta, Startup profiles
  │   → See interview style, focus areas, tips
  │   → [Start {Company} Interview] → goes to interview setup
  │
  ├── PREMIUM (/premium)
  │   → Feature comparison (Free vs Premium vs Pro)
  │   → Upgrade CTA
  │   → If Pro: access LLM grading + Adaptive path
  │
  └── ADMIN (/admin) — protected, admin role only
      → Manage domains (CRUD)
      → Manage concepts (CRUD)
      → Manage quiz questions (CRUD)
      → Toggle features on/off (feature flags)
      → User analytics: active users, popular domains, conversion rates
```

**Pages:**

```
webapp/
├── app/
│   ├── page.tsx                     # Landing page
│   ├── layout.tsx                   # Root layout — nav, footer, theme
│   ├── login/page.tsx               # Login
│   ├── register/page.tsx            # Register
│   ├── onboard/page.tsx             # Onboarding flow (4 steps incl. resume)
│   ├── dashboard/page.tsx           # Goal-based smart dashboard + Skill Radar
│   ├── interview/
│   │   ├── page.tsx                 # Interview setup (domain, company, personality, voice, feedback toggle)
│   │   ├── session/page.tsx         # Live interview (chat UI + voice + adaptive difficulty)
│   │   └── [id]/debrief/page.tsx    # Interview debrief + STAR analysis
│   ├── interview/[id]/replay/page.tsx   # Interview replay (full Q&A, mistakes highlighted)
│   ├── practice/page.tsx            # Daily challenge (offline-cacheable)
│   ├── domains/
│   │   ├── page.tsx                 # Domain list
│   │   └── [id]/
│   │       ├── page.tsx             # Domain detail
│   │       ├── concepts/[cid]/page.tsx  # Concept detail
│   │       └── quiz/page.tsx        # Quiz interface
│   ├── progress/page.tsx            # Full progress dashboard + history filters + compare
│   ├── leaderboard/page.tsx         # Global + weekly leaderboard
│   ├── career-switch/page.tsx       # Career switch flow (skill gap + roadmap)
│   ├── company/page.tsx             # Company mode selection
│   ├── premium/page.tsx             # Premium upgrade
│   └── admin/page.tsx               # Admin panel (domains, concepts, questions, features, analytics)
```

**Key components:**

```
components/
├── SkillRadar.tsx                   # Radar/spider chart
├── ReadinessScore.tsx               # Goal-based readiness gauge (0-100%)
├── QuizCard.tsx                     # MCQ question card
├── InterviewChat.tsx                # Chat-like interview UI
├── VoiceInput.tsx                   # Mic button + speech-to-text (Web Speech API)
├── VoiceOutput.tsx                  # Text-to-speech for interviewer (SpeechSynthesis API)
├── AdaptiveDifficultyBadge.tsx      # Shows current difficulty: Easy/Medium/Hard
├── RealTimeFeedback.tsx             # Live hints panel during interview
├── STARFeedback.tsx                 # STAR coverage visualization (S/T/A/R checkboxes)
├── PersonalitySelector.tsx          # HR / Technical Expert / Strict FAANG selector
├── ResumeUploader.tsx               # Resume paste/upload component
├── InterviewReplay.tsx              # Full interview replay with annotations
├── InterviewCompare.tsx             # Side-by-side interview comparison
├── LeaderboardTable.tsx             # Ranked user table with filters
├── CareerSwitchFlow.tsx             # Skill gap analysis + roadmap UI
├── ProgressBar.tsx                  # Domain progress bar
├── StreakCounter.tsx                # Flame icon + day count
├── CompanySelector.tsx              # Company cards
├── DomainCard.tsx                   # Domain card with lock status
├── AchievementBadge.tsx             # Achievement display
├── PremiumGate.tsx                  # Upgrade prompt
├── OnboardingStep.tsx               # Onboarding step component
├── OfflineIndicator.tsx             # "Last updated: X" + offline status
├── AdminPanel.tsx                   # Admin tabbed interface (domains, concepts, questions, features)
├── Navbar.tsx                       # Top navigation
└── Footer.tsx                       # Footer
```

**API client:**

```
lib/
├── api.ts                           # Fetch wrapper for all backend calls + retry logic (3 attempts, exponential backoff)
├── types.ts                         # TypeScript types matching Pydantic models
├── auth.ts                          # Token management
├── offline.ts                       # localStorage/IndexedDB cache + request queue
└── voice.ts                         # Web Speech API + SpeechSynthesis helpers
```

---

### Step 7: Documentation & Polish [NOT STARTED]

**What we produce:**

| Deliverable | Format | Description |
|---|---|---|
| `README.md` | Markdown | Complete project README — setup, architecture, features, screenshots |
| `specs/` directory | Markdown | Spec documents for all features (spec.md, plan.md, tasks.md per feature) |
| `docs/architecture.png` | PNG | Visual architecture diagram showing all 3 phases |
| `docs/cost-analysis.md` | Markdown | 1-page cost breakdown |
| Auto-generated API docs | OpenAPI/Swagger | FastAPI at `/docs` endpoint |
| `chatgpt-app/manifest.yaml` | YAML | ChatGPT App manifest |
| `docs/demo-script.md` | Markdown | 5-minute demo video script |

**Demo video script (5 minutes):**

| Segment | Duration | Content |
|---|---|---|
| Introduction | 30 sec | Team, InterviewIQ overview, "Any Field, Any Level" |
| Architecture | 1 min | Zero-LLM + session-based + universal design + hybrid premium |
| Web Frontend Demo | 1.5 min | Onboarding → Dashboard → Interview (show mechanical eng!) → Skill Radar |
| ChatGPT App Demo | 1.5 min | "I'm a commerce student" → teaching mode → quiz → progress |
| Phase 2 Features | 30 sec | Stress Mode LLM grading + Adaptive Learning Path |

---

### Step 8: Final Validation [NOT STARTED]

**Pre-submission checklist:**

#### Phase 1 Validation
- [ ] `zero-llm-validator` passes — ZERO LLM in Phase 1 routes
- [ ] All 6 required features work (Content, Navigation, Q&A, Quizzes, Progress, Freemium)
- [ ] All 5 runtime skills functional (concept-explainer, quiz-master, mock-interviewer, progress-motivator, socratic-tutor)
- [ ] ChatGPT App connects to backend and works conversationally
- [ ] Universal — test with tech AND non-tech fields
- [ ] Session-based interview tracking works end-to-end
- [ ] Progress tracking persists
- [ ] Freemium gate blocks premium content
- [ ] All pytest tests pass
- [ ] API docs available at `/docs`

#### Phase 2 Validation
- [ ] Maximum 2 hybrid features
- [ ] Both features premium-gated (403 for free users)
- [ ] Both features user-initiated
- [ ] LLM code only in `premium.py` files
- [ ] Cost tracking logs per-user LLM usage

#### Phase 3 Validation
- [ ] Web app responsive (mobile + desktop)
- [ ] Onboarding flow works (field → goal → level → resume optional)
- [ ] Goal-based smart dashboard with readiness score renders
- [ ] Skill Radar chart renders with real data
- [ ] Interview setup: personality selector (HR/Technical/FAANG) works
- [ ] Interview setup: voice mode toggle works
- [ ] Interview setup: real-time feedback toggle works
- [ ] Interview setup: "Interview based on resume" option works
- [ ] Interview session: adaptive difficulty adjusts during session
- [ ] Interview session: STAR evaluation shows for behavioral questions
- [ ] Interview session: voice input/output works (with text fallback)
- [ ] Interview debrief: STAR analysis displayed
- [ ] Interview replay: full Q&A with mistakes highlighted
- [ ] Interview compare: side-by-side comparison works
- [ ] Quiz interface works end-to-end
- [ ] Leaderboard: global + weekly displays correctly
- [ ] Career Switch: skill gap analysis + roadmap renders
- [ ] Progress dashboard: filter history by domain/date/score/mode
- [ ] Admin panel: CRUD for domains, concepts, questions works
- [ ] Admin panel: feature flags toggle works
- [ ] Admin panel: analytics dashboard renders
- [ ] Offline: daily practice cached, retry queue for failed requests
- [ ] Error handling: empty answer prevented, mid-interview resume works
- [ ] Rate limiting: free tier capped at 10 interviews/hour
- [ ] Company mode works
- [ ] Premium features gated in web UI

#### Documentation Validation
- [ ] README complete with setup instructions
- [ ] Spec Document complete (`specs/` directory with spec.md, plan.md, tasks.md per feature)
- [ ] Architecture diagram included
- [ ] Cost analysis submitted
- [ ] Demo video recorded (5 min, all segments)
- [ ] API documentation accessible
- [ ] ChatGPT App manifest included

---

## Status Tracker

| Step | Phase | Status | Notes |
|---|---|---|---|
| 0 | Foundation | **Done** | AGENTS.md, skills, flow, product design approved |
| 1 | Constitution | **Done** | constitution.md committed, standards locked |
| 2 | Phase 1 Backend | **Done** | 50+ endpoints, 60 tests, zero-LLM validated |
| 3 | Content Creation | **Done** | 7 domains, 70 concepts, 140 questions, 35 tips, 4 company profiles |
| 4 | Phase 1 ChatGPT App | **Done** | 3-layer persona, OpenAPI actions, manifest, 5 skill modes |
| 5 | Phase 2 Hybrid | **Done** | 2 LLM features, Pro-gated, 9 tests, cost tracking |
| 6 | Phase 3 Web App | **Not Started** | — |
| 7 | Documentation | **Not Started** | — |
| 8 | Final Validation | **Not Started** | — |

---

*Last Updated: 2026-04-04*
