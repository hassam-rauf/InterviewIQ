 ---
  User Personas & Journeys

  Persona 1: Matric Student (10th grader preparing for exams)

  Who: 15-16 year old, wants to prepare for board exams or entry tests
  Mindset: Nervous, needs hand-holding, doesn't know interview formats
  Tech comfort: Uses phone mainly, familiar with ChatGPT

  Their journey:

  They open InterviewIQ and say: "I want to prepare for my 11th class entry test"

  Here's the problem — our product is currently designed ONLY for job interview preparation. A matric student doesn't   
  need mock interviews, company modes (Google/Amazon), or behavioral STAR method. They need subject-based Q&A practice. 

  My honest take: We should NOT try to serve this persona. Here's why:
  - The hackathon requirement is a Course Companion FTE — we chose interview coaching as our course topic
  - Trying to also serve exam prep dilutes the product and adds scope we can't finish
  - The judges will evaluate how well we serve our chosen niche, not how broad we go

  However — if you really want to support students, we could frame it as "Technical Interview Prep for All Levels" where   a student preparing for a CS program entry test can still use the JavaScript/HTML/CSS beginner content. The system   
  detects their level and adjusts.

  ---
  Persona 2: University Student / Fresh Graduate

  Who: 20-23 year old, studying CS or just graduated, preparing for first job
  Mindset: Eager but anxious, knows some coding, never done a real interview
  Tech comfort: Uses laptop + phone, comfortable with web apps

  Their journey:

  First Visit (Web App):
  Landing Page
    → Sees "Prepare for your first tech interview"
    → Clicks "Get Started Free"
    → Signs up
    → Onboarding: "What role are you targeting?"
       → Selects "Frontend Developer"
    → "What's your experience level?"
       → Selects "Beginner / Student"
    → Dashboard appears with:
       - 3 free domains unlocked (HTML, CSS, JavaScript)
       - 4 premium domains locked (React, TypeScript, System Design, Behavioral)
       - Skill Radar showing 0% everywhere
       - "Start with HTML basics" suggestion

  Study Session:
  Clicks HTML domain
    → Sees concept list (10 concepts)
    → Reads "Semantic HTML" concept
       → Gets explanation at BEGINNER level (simple language, everyday analogies)
    → Clicks "Test Yourself"
    → Takes 5-question quiz
       → Gets encouraging feedback on each answer
       → Scores 3/5
    → Dashboard updates: HTML 30%, streak day 1

  First Mock Interview (after a few days):
  Clicks "Mock Interview"
    → Setup: Domain = JavaScript, Company = General, Mode = Friendly
    → Interview starts (5 questions)
    → Gets hints when stuck
    → After interview: Debrief with strengths + weak areas
    → Dashboard updates: JavaScript score adjusts

  Progression:
  Day 1-7: Studies free domains (HTML, CSS, JS) → quizzes → friendly interviews
  Day 7: Sees progress on Skill Radar → feels motivated by streak
  Day 14: Hits ceiling on free content → sees premium CTA
  Day 14: Upgrades to Premium → unlocks React, TypeScript, System Design, Behavioral
  Day 21: Tries Stress Mode for the first time → gets challenged → learns faster
  Day 30: Uses Skill Radar (adaptive path) → gets personalized study plan

  ---
  Persona 3: Experienced Developer (Job Switcher)

  Who: 25-35 year old, 2-5 years experience, switching jobs or targeting FAANG
  Mindset: Confident in coding, but rusty on interview format. Knows what Google/Amazon expects.
  Tech comfort: Power user

  Their journey:

  First Visit (ChatGPT App or Web):
  Says: "I'm a frontend developer with 3 years experience, preparing for Google interview"
    → System detects: experienced user, specific company target
    → SKIPS beginner onboarding
    → Goes directly to: "Let's start with a Google-style interview"
    → OR suggests: "Want to check your weak areas first? Take a quick assessment"

  Quick Assessment:
  Takes 10-question diagnostic quiz across all domains
    → Scores: JS 90%, React 70%, System Design 40%, Behavioral 30%
    → Skill Radar instantly shows gaps
    → System suggests: "Focus on System Design and Behavioral — these are where Google interviews eliminate candidates" 

  Targeted Prep:
  Jumps straight to System Design concepts
    → Reads at ADVANCED level (internals, trade-offs, production concerns)
    → Takes quizzes at hard difficulty
    → Does Google-style mock interview in Stress Mode
       → Interviewer pushes back: "What's the time complexity? Can you optimize?"
       → Gets challenged on edge cases
    → Debrief: "Strong on fundamentals, need to work on scalability arguments"

  Premium Features:
  Uses LLM-Graded Assessment → writes free-form answers → gets detailed feedback
  Uses Adaptive Learning Path → gets personalized 2-week study plan for Google interview

  ---
  Key UX Decisions We Need to Make

  1. Onboarding Flow

  Current thinking: Ask 2 questions — target role + experience level. Then personalize.

  Question 1: "What role are you preparing for?"
    → Frontend Developer
    → Backend Developer
    → Full-Stack Developer
    → General Software Engineer

  Question 2: "What's your experience level?"
    → Beginner (student / learning)
    → Intermediate (1-2 years)
    → Advanced (3+ years)

  This determines:
  - Default difficulty level for content
  - Which domains are suggested first
  - Tone of explanations (simple vs technical)

  Do you want to add or change these onboarding questions?

  ---
  2. ChatGPT App vs Web App — Different UX

  ┌────────────────┬─────────────────────────────────────────────┬──────────────────────────────────────────┐
  │     Aspect     │                 ChatGPT App                 │                 Web App                  │
  ├────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ Interaction    │ Conversational (text chat)                  │ Visual (pages, charts, buttons)          │
  ├────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ Skill Radar    │ Text-based bars (████░░ 60%)                │ Actual radar/spider chart                │
  ├────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ Quizzes        │ One question at a time in chat              │ Full quiz page with progress bar         │
  ├────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ Mock Interview │ Feels like real conversation (natural)      │ Chat-like UI but with timer and controls │
  ├────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ Navigation     │ "Show me React concepts" (natural language) │ Click through domain → concept list      │
  ├────────────────┼─────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ Best for       │ Quick practice, on-the-go                   │ Deep study sessions, visual progress     │
  └────────────────┴─────────────────────────────────────────────┴──────────────────────────────────────────┘

  Both connect to the same backend. Different UX, same data.

  ---
  3. Freemium Experience

  Free user sees:
  - 3 domains fully unlocked (HTML, CSS, JavaScript)
  - Premium domains visible but locked with a lock icon
  - "Upgrade to Premium" banner (not aggressive)
  - When they try to access locked content: friendly explanation + upgrade CTA

  What we should NOT do:
  - Block everything behind a paywall
  - Show aggressive popups
  - Make free experience feel crippled

  The free experience should be good enough to hook them. Three full domains is actually a lot of value.

  ---
  4. Stress Mode UX (Differentiator)

  This is our killer feature. The UX needs to feel different from Friendly Mode:

  Friendly Mode feel:
  - Warm colors (green accents)
  - Encouraging messages
  - Hints available
  - No time pressure
  - "Take your time!"

  Stress Mode feel:
  - Sharper colors (red/orange accents)
  - Professional, no hand-holding
  - No hints button
  - Timer visible
  - "Let's move on" after long pauses
  - Follow-up pressure questions

  In the Web App, we can visually toggle between modes. In the ChatGPT App, the tone shift is enough.

  ---
  5. Daily Practice Mode (Engagement Loop)

  Every day:
    → User gets "Daily Challenge" — 3 questions from random domains
    → Takes 2-3 minutes
    → Streak increments
    → After 7 days: "Weekly Report" — shows improvement

  This is how we keep users coming back.

  ---
  What's Missing?

  Based on this UX walkthrough, I see a few gaps:

  1. Onboarding flow — Not in our AGENTS.md yet. We need to decide the questions and how they affect the experience.    
  2. Daily Challenge — Mentioned in idea.md but not formalized as a feature. Should we add it as a Phase 1 feature? It's   just a GET /daily-challenge/{user_id} endpoint that returns 3 random questions. No LLM needed.
  3. Diagnostic Assessment — A quick "test all domains" quiz for experienced users. Currently not in our backend API    
  list. Could be GET /assessment/quick that returns 2 questions per domain.
  4. Web App empty states — What does the dashboard look like when a new user has zero progress? We need to design for  
  this.

  ---







# Updated Version 

 The Big Shift: What Changed

  Your new points change InterviewIQ from a content-based system to a conversation-driven universal system. Here's      
  what's different:

  Before (Our Current AGENTS.md)

  - Pre-stored question banks per domain (HTML, CSS, JS, React...)
  - Backend serves questions from R2 storage
  - Limited to tech interview domains only
  - Content-generator skill creates JSON files

  After (Your New Vision)

  - Universal — works for ANY field (mechanical, commerce, CS, arts, anything)
  - ChatGPT IS the knowledge — no need to pre-store domain-specific questions
  - Backend is structure only — tracks users, sessions, answers, scores, progress
  - Dynamic Persona — ChatGPT's role changes based on user's domain via prompt engineering
  - No hardcoded domains — system adapts to whatever the user says they are

  ---
  Complete UI/UX Flow (Updated)

  Flow 1: First-Time User (Web App)

  LANDING PAGE
    │
    │  User sees: "Your AI Interview Coach — Any Field, Any Level"
    │  CTA: "Start Free" button
    │
    ▼
  ONBOARDING (2-3 questions, conversational style)
    │
    │  Screen 1: "What's your field?"
    │    → Free text input OR quick picks:
    │      [Frontend Dev] [Backend Dev] [Mechanical Eng] [Commerce] [Data Science] [Other: ___]
    │
    │  Screen 2: "What's your goal?"
    │    → [Job Interview Prep] [Exam Preparation] [Skill Assessment] [Career Switch]
    │
    │  Screen 3: "What's your experience level?"
    │    → [Beginner/Student] [Intermediate (1-2 yrs)] [Advanced (3+ yrs)]
    │
    │  Backend: POST /users/onboard → stores {field, goal, level}
    │
    ▼
  DASHBOARD (personalized from day 1)
    │
    │  Shows:
    │  ┌─────────────────────────────────────────┐
    │  │  Welcome, [Name]!                        │
    │  │  Field: Frontend Developer               │
    │  │  Goal: Job Interview Prep                │
    │  │                                          │
    │  │  [Start Mock Interview]  ← big CTA       │
    │  │  [Quick Practice]        ← 5 min quiz    │
    │  │  [Review Concepts]       ← learn mode    │
    │  │                                          │
    │  │  Skill Radar: (empty, shows "Take your   │
    │  │  first interview to see your skills!")    │
    │  │                                          │
    │  │  Streak: 0 days                          │
    │  └─────────────────────────────────────────┘
    │
    ▼
  USER CHOOSES AN ACTION...

  ---
  Flow 2: Mock Interview Session

  USER CLICKS "Start Mock Interview"
    │
    ▼
  INTERVIEW SETUP PAGE
    │
    │  ┌─────────────────────────────────────────┐
    │  │  Interview Setup                         │
    │  │                                          │
    │  │  Domain: [Frontend Dev] (auto from profile)│
    │  │  OR type a different one: [___________]  │
    │  │                                          │
    │  │  Company Style:                          │
    │  │  [General] [Google] [Amazon] [Startup]   │
    │  │                                          │
    │  │  Mode:                                   │
    │  │  [🟢  Friendly] [🔴 Stress]               │
    │  │                                          │
    │  │  Questions: [5] [8] [10]                 │
    │  │                                          │
    │  │  [Start Interview →]                     │
    │  └─────────────────────────────────────────┘
    │
    │  Backend: POST /interviews/start
    │  → Creates session {session_id, user_id, domain, mode, company}
    │
    ▼
  INTERVIEW PAGE (Chat UI)
    │
    │  ┌─────────────────────────────────────────┐
    │  │  🎤 Mock Interview — Frontend Dev        │
    │  │  Mode: 🔴 Stress | Company: Google       │
    │  │  Question 1/8                            │
    │  │─────────────────────────────────────────│
    │  │                                          │
    │  │  Interviewer:                            │
    │  │  "Explain how JavaScript closures work.  │
    │  │   Give me a real-world use case."        │
    │  │                                          │
    │  │  You:                                    │
    │  │  [Type your answer here...          ]    │
    │  │                           [Submit →]     │
    │  │                                          │
    │  └─────────────────────────────────────────┘
    │
    │  What happens behind the scenes:
    │  1. User submits answer
    │  2. Frontend → Backend: POST /interviews/{id}/answer {answer text}
    │  3. Backend stores the answer
    │  4. ChatGPT evaluates + asks follow-up (via dynamic prompt)
    │  5. Backend updates skill scores
    │  6. Next question appears
    │
    │  In Stress Mode, ChatGPT:
    │  - Challenges: "Can you be more specific?"
    │  - Interrupts: "What about edge cases?"
    │  - Pushes: "Why not use a different approach?"
    │
    │  In Friendly Mode, ChatGPT:
    │  - Encourages: "Good start! Let me add to that..."
    │  - Hints: "Think about scope chains..."
    │  - Explains: "Here's why that matters..."
    │
    ▼
  INTERVIEW COMPLETE → DEBRIEF PAGE
    │
    │  ┌─────────────────────────────────────────┐
    │  │  Interview Complete! 🎯                  │
    │  │                                          │
    │  │  Overall: 72/100                         │
    │  │                                          │
    │  │  Strengths:                              │
    │  │  ✅ JavaScript fundamentals solid         │
    │  │  ✅ Good communication                    │
    │  │                                          │
    │  │  Improve:                                │
    │  │  ⚠️ React hooks understanding weak       │
    │  │  ⚠️ System design needs practice          │
    │  │                                          │
    │  │  [Review Answers] [Try Again] [Dashboard]│
    │  └─────────────────────────────────────────┘
    │
    │  Backend: PUT /interviews/{id}/complete
    │  Backend: PUT /users/{id}/progress (update skills, streak)

  ---
  Flow 3: Quick Practice (Daily Challenge)

  USER CLICKS "Quick Practice"
    │
    ▼
  QUICK PRACTICE PAGE
    │
    │  ┌─────────────────────────────────────────┐
    │  │  Daily Challenge 🔥                      │
    │  │  Day 5 streak!                           │
    │  │                                          │
    │  │  Question 1/3:                           │
    │  │  "What is the difference between         │
    │  │   == and === in JavaScript?"             │
    │  │                                          │
    │  │  A) No difference                        │
    │  │  B) === checks type + value              │
    │  │  C) == is faster                         │
    │  │  D) === is deprecated                    │
    │  │                                          │
    │  │  [A] [B] [C] [D]                        │
    │  └─────────────────────────────────────────┘
    │
    │  Backend: GET /practice/daily/{user_id}
    │  → Returns 3 questions based on user's field
    │
    │  NOTE: For tech fields where we HAVE stored questions,
    │  backend serves from database.
    │  For other fields (mechanical, commerce), ChatGPT generates
    │  the questions in the ChatGPT App frontend.

  ---
  Flow 4: Dashboard / Skill Radar

  USER CLICKS "Dashboard"
    │
    ▼
  DASHBOARD PAGE
    │
    │  ┌─────────────────────────────────────────┐
    │  │  Your InterviewIQ Dashboard              │
    │  │                                          │
    │  │  🔥 Streak: 12 days                      │
    │  │  🎤 Interviews: 8 completed              │
    │  │  📈 Improvement: +23% this week          │
    │  │                                          │
    │  │  ┌─── Skill Radar ───┐                  │
    │  │  │    (Spider Chart)  │                  │
    │  │  │                    │                  │
    │  │  │  JS: 80%           │                  │
    │  │  │  React: 55%        │                  │
    │  │  │  CSS: 70%          │                  │
    │  │  │  System Design: 30%│                  │
    │  │  │  Behavioral: 45%   │                  │
    │  │  └────────────────────┘                  │
    │  │                                          │
    │  │  Recent Interviews:                      │
    │  │  • Apr 1 — Frontend (Google) — 72/100    │
    │  │  • Mar 30 — JavaScript — 85/100          │
    │  │  • Mar 28 — React (Stress) — 60/100      │
    │  │                                          │
    │  │  [Start Interview] [Quick Practice]      │
    │  └─────────────────────────────────────────┘
    │
    │  Backend: GET /users/{id}/progress
    │  → Returns all skill scores, history, streak

  ---
  Flow 5: Different User Types

  Mechanical Engineer:
  Onboarding: Field = "Mechanical Engineering", Goal = "Job Interview"
    → Dashboard shows: skills = [Thermodynamics, Mechanics, Machine Design, Materials]
    → Mock Interview: ChatGPT becomes mechanical engineering interviewer
    → Questions: ChatGPT generates from its own knowledge (NOT from stored content)
    → Skill Radar: tracks per-topic within mechanical engineering

  Commerce Student:
  Onboarding: Field = "Commerce", Goal = "Exam Preparation"
    → System clarifies: "Exams or job interviews?"
    → If exams: Teaching mode — ChatGPT explains concepts, tests understanding
    → If interviews: Interview mode — ChatGPT asks business/finance questions
    → Skill Radar: tracks Accounting, Finance, Business Law, etc.

  CS Student (Beginner):
  Onboarding: Field = "Computer Science", Goal = "Job Interview", Level = "Beginner"
    → Dashboard: suggests starting with HTML/CSS basics
    → Friendly mode by default
    → Simple language, more hints
    → Gradual difficulty increase

  ---
  Flow 6: ChatGPT App (Conversational)

  User opens InterviewIQ in ChatGPT
    │
    User: "I'm a mechanical engineer preparing for interviews"
    │
    ChatGPT: "Great! I'll be your interview coach for mechanical engineering.
              Would you like to:
              1. Start a mock interview right now
              2. Practice specific topics
              3. Check your progress

              Also, do you prefer Friendly or Stress mode?"
    │
    User: "Mock interview, stress mode"
    │
    ChatGPT: "Let's begin.

              *clears throat*

              Tell me about the second law of thermodynamics
              and how it applies to heat engine efficiency."
    │
    User: [answers]
    │
    ChatGPT: "You mentioned Carnot efficiency — what's the
              theoretical maximum for a heat engine operating
              between 300K and 600K? Be precise."
    │
    ... (continues for 5-8 questions)
    │
    ChatGPT: "Interview complete. Here's your debrief:
              Score: 68/100
              Strong: Thermodynamics fundamentals
              Weak: Machine design applications
              Streak: 3 days 🔥"

  ---
  What This Means for Our Architecture

  This is a fundamental shift in how the backend works:

  ┌──────────────────┬───────────────────────────────────┬─────────────────────────────────────────────┐
  │      Aspect      │      Before (Content-Based)       │              After (Universal)              │
  ├──────────────────┼───────────────────────────────────┼─────────────────────────────────────────────┤
  │ Question source  │ Pre-stored in R2/database         │ ChatGPT generates from its knowledge        │
  ├──────────────────┼───────────────────────────────────┼─────────────────────────────────────────────┤
  │ Domains          │ Fixed 7 domains with JSON files   │ ANY domain — user declares their field      │
  ├──────────────────┼───────────────────────────────────┼─────────────────────────────────────────────┤
  │ Backend role     │ Serve content + grade quizzes     │ Track users, sessions, answers, skills      │
  ├──────────────────┼───────────────────────────────────┼─────────────────────────────────────────────┤
  │ Skill tracking   │ Fixed skill categories            │ Dynamic — skills detected from user's field │
  ├──────────────────┼───────────────────────────────────┼─────────────────────────────────────────────┤
  │ Content creation │ We create 140+ questions manually │ ChatGPT creates on-the-fly                  │
  ├──────────────────┼───────────────────────────────────┼─────────────────────────────────────────────┤
  │ Scalability      │ Limited to domains we pre-built   │ Infinite — any field works                  │
  └──────────────────┴───────────────────────────────────┴─────────────────────────────────────────────┘



 New Backend API Design

  POST /users/onboard                    → Store user profile (field, goal, level)
  GET  /users/{id}                       → Get user profile
  POST /interviews/start                 → Create interview session
  POST /interviews/{id}/answer           → Store user's answer
  PUT  /interviews/{id}/complete         → End interview, calculate scores
  GET  /interviews/{id}                  → Get interview details + answers
  GET  /users/{id}/progress              → Get skills, streak, history
  GET  /users/{id}/skill-radar           → Get skill scores for radar chart
  GET  /practice/daily/{user_id}         → Get daily challenge questions
  GET  /access/check                     → Freemium gate
  POST /premium/evaluate-answer          → Phase 2: LLM grading
  GET  /premium/learning-path/{user_id}  → Phase 2: Adaptive path

  What Happens to Our Pre-stored Content?

  We can still keep some for tech domains as a bonus:
  - Pre-stored MCQ questions for HTML, CSS, JS, React (Quick Practice mode)
  - Pre-stored concepts as reference material
  - But the core experience doesn't depend on them


