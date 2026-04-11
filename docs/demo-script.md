# InterviewIQ — Demo Script (5 Minutes)

## Segment 1: Introduction (0:00–0:30)

**[Screen: Landing page at localhost:3000]**

> "Hi, I'm Shehroz. This is InterviewIQ — an AI-powered interview coach that works for any field, any level. Whether you're a software developer, mechanical engineer, or commerce student — InterviewIQ adapts to you."

> "It's built as a Digital Full-Time Equivalent — available 168 hours a week, for unlimited students."

**Key points to show:**
- Landing page hero: "Any Field. Any Level."
- Three pricing tiers (Free / Premium / Pro)

---

## Segment 2: Architecture (0:30–1:30)

**[Screen: Architecture diagram or slides]**

> "InterviewIQ is built in 3 phases."

> "Phase 1 — the backend has ZERO LLM API calls. It's a pure FastAPI server with 50+ endpoints handling auth, sessions, content, progress tracking, and more. ChatGPT is the knowledge brain — it generates questions, evaluates answers, and teaches."

> "Phase 2 adds 2 premium LLM features using Anthropic Claude — LLM-graded assessments for Stress Mode, and an Adaptive Learning Path. These are isolated to exactly 2 files and gated to Pro tier users."

> "Phase 3 is a full Next.js web app with 15 pages — dashboard, interview UI, Skill Radar, leaderboard, admin panel."

**Key points to show:**
- Backend Swagger docs at localhost:8000/docs (scroll through endpoints)
- `services/premium.py` — the ONLY file with `import anthropic`
- 67 tests passing

---

## Segment 3: Web App Demo (1:30–3:00)

**[Screen: Web app at localhost:3000]**

### Registration & Onboarding
> "Let's register a new user."

- Register with name, email, password
- Onboarding flow: select "Mechanical Engineering" as field
- Goal: "Job Interview Prep"
- Level: "Intermediate"
- Skip resume for now

### Dashboard
> "Here's the dashboard — streak counter, interview stats, Skill Radar chart, and quick actions."

### Start an Interview
> "Let's start an interview. I'll pick a custom domain — Mechanical Engineering."

- Select domain: Other → "Mechanical Engineering"
- Mode: Friendly
- Personality: Technical Expert
- Start interview

### Interview Session
> "The interview runs in a chat-style UI with adaptive difficulty. I'll answer a few questions."

- Answer 2-3 questions
- Point out the difficulty badge changing
- Complete the interview

### Debrief
> "After completing, I get a full debrief — overall score, strengths, weaknesses, and expandable per-question breakdown."

---

## Segment 4: ChatGPT App Demo (3:00–4:30)

**[Screen: ChatGPT with InterviewIQ GPT]**

> "InterviewIQ also works as a ChatGPT App with a 3-layer dynamic persona."

### Demo conversation:
1. "I'm a commerce student preparing for my accounting exam"
   - Show ChatGPT switching to teaching mode
2. "Quiz me on financial statements"
   - Show quiz interaction
3. "Switch to interview mode — I want stress mode"
   - Show personality change, tougher questions
4. "Show my progress"
   - Show progress tracking via API actions

> "Notice how the same system works for commerce, engineering, CS — any field. ChatGPT IS the knowledge brain."

---

## Segment 5: Premium Features (4:30–5:00)

**[Screen: API or Web App]**

> "For Pro users, we have two LLM-powered features."

- Show `POST /premium/evaluate-answer` — Claude grades a free-form answer with score, strengths, improvements, and ideal answer
- Show `GET /premium/learning-path` — personalized study plan based on skill gaps

> "These cost about $0.014 per request, are isolated to 2 files, and gated to Pro tier. 97% margin per user."

> "That's InterviewIQ — your AI interview coach, any field, any level. Thank you!"

---

## Demo Checklist

Before recording:

- [ ] Backend running at localhost:8000
- [ ] Web app running at localhost:3000
- [ ] Fresh database (delete interviewiq.db for clean state)
- [ ] ChatGPT App configured with actions pointing to backend
- [ ] Anthropic API key set in .env (for premium demo)
- [ ] Browser in incognito mode (clean state)
- [ ] Screen resolution: 1920×1080
