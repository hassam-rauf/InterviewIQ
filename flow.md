# InterviewIQ — Complete UI/UX Flow

> All 31+ features mapped across every screen, interaction, state, and edge case.

---

## Flow Overview (Visual Map)

```
┌─────────────────────────────────────────────────────────────────────┐
│                        LANDING PAGE (/)                             │
│  "Your AI Interview Coach — Any Field, Any Level"                  │
│  [Start Free]  [Login]  [See Features]                             │
└──────────────┬──────────────────────────────┬───────────────────────┘
               │                              │
        ┌──────▼──────┐               ┌───────▼───────┐
        │  REGISTER   │               │    LOGIN      │
        │  (/register)│               │   (/login)    │
        └──────┬──────┘               └───────┬───────┘
               │                              │
               └──────────────┬───────────────┘
                              │
                    ┌─────────▼─────────┐
                    │    ONBOARDING     │
                    │   (/onboard)      │
                    │   4-step wizard   │
                    └─────────┬─────────┘
                              │
                    ┌─────────▼─────────────────────────────────────┐
                    │           SMART DASHBOARD (/dashboard)        │
                    │  Goal-based layout • Readiness Score          │
                    │  Skill Radar • Streak • Quick Actions         │
                    └──┬────┬────┬────┬────┬────┬────┬────┬────┬───┘
                       │    │    │    │    │    │    │    │    │
    ┌──────────────────┘    │    │    │    │    │    │    │    └──────────────┐
    │         ┌─────────────┘    │    │    │    │    │    └────────┐         │
    │         │    ┌─────────────┘    │    │    │    └─────┐      │         │
    │         │    │    ┌─────────────┘    │    └───┐      │      │         │
    ▼         ▼    ▼    ▼                  ▼        ▼      ▼      ▼         ▼
INTERVIEW  PRACTICE DOMAINS PROGRESS  LEADERBOARD CAREER COMPANY PREMIUM  ADMIN
```

---

## Screen 1: Landing Page (`/`)

```
┌────────────────────────────────────────────────────────────┐
│  NAVBAR: [Logo: InterviewIQ]          [Login] [Start Free] │
├────────────────────────────────────────────────────────────┤
│                                                            │
│              Your AI Interview Coach                       │
│              Any Field. Any Level.                         │
│                                                            │
│   "Whether you're a software engineer, mechanical          │
│    engineer, commerce student, or doctor — InterviewIQ     │
│    coaches you for YOUR specific interview."               │
│                                                            │
│         [ Start Free — No Credit Card ]                    │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  HOW IT WORKS (3 steps)                                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                │
│  │ 1. Tell  │  │ 2. Pick  │  │ 3. Get   │                │
│  │ us your  │  │ your     │  │ coached  │                │
│  │ field    │→ │ goal     │→ │ by AI    │                │
│  └──────────┘  └──────────┘  └──────────┘                │
├────────────────────────────────────────────────────────────┤
│  KEY FEATURES                                              │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐             │
│  │Stress  │ │Skill   │ │Any     │ │Company │             │
│  │Mode    │ │Radar   │ │Field   │ │Styles  │             │
│  │        │ │        │ │        │ │Google, │             │
│  │Tough   │ │Visual  │ │CS to   │ │Amazon, │             │
│  │inter-  │ │gap     │ │Medicine│ │Meta    │             │
│  │viewer  │ │tracker │ │        │ │        │             │
│  └────────┘ └────────┘ └────────┘ └────────┘             │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐             │
│  │Voice   │ │Resume  │ │STAR    │ │Career  │             │
│  │Mode    │ │Based   │ │Eval    │ │Switch  │             │
│  │        │ │        │ │        │ │        │             │
│  │Speak   │ │Persona-│ │Behav-  │ │Role    │             │
│  │answers │ │lized   │ │ioral   │ │trans-  │             │
│  │        │ │Qs      │ │coach   │ │ition   │             │
│  └────────┘ └────────┘ └────────┘ └────────┘             │
├────────────────────────────────────────────────────────────┤
│  WORKS FOR EVERYONE                                        │
│  "Frontend Dev" "Mechanical Eng" "Commerce" "Data Science" │
│  "Medicine" "Arts" "Law" "Finance" + Any Field             │
├────────────────────────────────────────────────────────────┤
│  PRICING                                                   │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐               │
│  │  FREE    │  │  PREMIUM  │  │   PRO    │               │
│  │  $0/mo   │  │  $9.99/mo │  │ $19.99/mo│               │
│  │ 3 domains│  │ All domain│  │ + LLM    │               │
│  │ 3 int/day│  │ Unlimited │  │ grading  │               │
│  │          │  │ Companies │  │ + Adapt.  │               │
│  │[Start]   │  │[Upgrade]  │  │[Upgrade] │               │
│  └──────────┘  └───────────┘  └──────────┘               │
├────────────────────────────────────────────────────────────┤
│  FOOTER: About | Privacy | Terms | Contact                 │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 2: Register (`/register`)

```
┌────────────────────────────────────────────────────────────┐
│  NAVBAR: [Logo: InterviewIQ]                    [Login]    │
├────────────────────────────────────────────────────────────┤
│                                                            │
│              Create Your Account                           │
│                                                            │
│   ┌──────────────────────────────────────┐                │
│   │  Full Name                           │                │
│   └──────────────────────────────────────┘                │
│   ┌──────────────────────────────────────┐                │
│   │  Email                               │                │
│   └──────────────────────────────────────┘                │
│   ┌──────────────────────────────────────┐                │
│   │  Password                            │                │
│   └──────────────────────────────────────┘                │
│                                                            │
│         [ Create Account ]                                 │
│                                                            │
│   Already have an account? [Login]                         │
│                                                            │
│   -- or --                                                 │
│   [Continue with Google]                                   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 3: Login (`/login`)

```
┌────────────────────────────────────────────────────────────┐
│  NAVBAR: [Logo: InterviewIQ]                  [Register]   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│              Welcome Back                                  │
│                                                            │
│   ┌──────────────────────────────────────┐                │
│   │  Email                               │                │
│   └──────────────────────────────────────┘                │
│   ┌──────────────────────────────────────┐                │
│   │  Password                            │                │
│   └──────────────────────────────────────┘                │
│                                                            │
│   [Forgot Password?]                                       │
│                                                            │
│         [ Login ]                                          │
│                                                            │
│   Don't have an account? [Register]                        │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 4: Onboarding (`/onboard`) — 4-Step Wizard

### Step 1 of 4 — Your Field

```
┌────────────────────────────────────────────────────────────┐
│  [===.......] Step 1 of 4                                  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│       What's your professional field?                      │
│                                                            │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │ Frontend   │ │ Backend    │ │ Full Stack │             │
│  │ Developer  │ │ Developer  │ │ Developer  │             │
│  └────────────┘ └────────────┘ └────────────┘             │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │ Data       │ │ Mechanical │ │ Electrical │             │
│  │ Science    │ │ Engineer   │ │ Engineer   │             │
│  └────────────┘ └────────────┘ └────────────┘             │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │ Commerce / │ │ Medicine / │ │ Law /      │             │
│  │ Business   │ │ Healthcare │ │ Legal      │             │
│  └────────────┘ └────────────┘ └────────────┘             │
│  ┌────────────────────────────────────────┐                │
│  │ Other: Type your field...              │                │
│  └────────────────────────────────────────┘                │
│                                                            │
│                              [Next ->]                     │
└────────────────────────────────────────────────────────────┘
```

### Step 2 of 4 — Your Goal

```
┌────────────────────────────────────────────────────────────┐
│  [=====.....] Step 2 of 4                                  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│       What's your goal?                                    │
│                                                            │
│  ┌─────────────────────────────────────────────┐           │
│  │  Job Interview Preparation                  │           │
│  │  Practice for upcoming interviews           │           │
│  └─────────────────────────────────────────────┘           │
│  ┌─────────────────────────────────────────────┐           │
│  │  Exam Preparation                           │           │
│  │  Study concepts and test knowledge          │           │
│  └─────────────────────────────────────────────┘           │
│  ┌─────────────────────────────────────────────┐           │
│  │  Skill Assessment                           │           │
│  │  Find out where you stand                   │           │
│  └─────────────────────────────────────────────┘           │
│  ┌─────────────────────────────────────────────┐           │
│  │  Career Switch                              │           │
│  │  Transition to a new role                   │           │
│  └─────────────────────────────────────────────┘           │
│                                                            │
│                         [<- Back]  [Next ->]               │
└────────────────────────────────────────────────────────────┘
```

### Step 3 of 4 — Your Level

```
┌────────────────────────────────────────────────────────────┐
│  [========..] Step 3 of 4                                  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│       What's your experience level?                        │
│                                                            │
│  ┌─────────────────────────────────────────────┐           │
│  │  Beginner / Student                         │           │
│  │  New to the field or currently studying      │           │
│  └─────────────────────────────────────────────┘           │
│  ┌─────────────────────────────────────────────┐           │
│  │  Intermediate                               │           │
│  │  1-3 years experience or solid fundamentals │           │
│  └─────────────────────────────────────────────┘           │
│  ┌─────────────────────────────────────────────┐           │
│  │  Advanced / Senior                          │           │
│  │  3+ years experience, deep expertise        │           │
│  └─────────────────────────────────────────────┘           │
│                                                            │
│                         [<- Back]  [Next ->]               │
└────────────────────────────────────────────────────────────┘
```

### Step 4 of 4 — Resume (Optional)

```
┌────────────────────────────────────────────────────────────┐
│  [==========] Step 4 of 4                                  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│       Want personalized interviews?                        │
│       Add your resume for tailored questions               │
│                                                            │
│  ┌─────────────────────────────────────────────┐           │
│  │                                             │           │
│  │  Paste your resume text here...             │           │
│  │                                             │           │
│  │                                             │           │
│  │                                             │           │
│  └─────────────────────────────────────────────┘           │
│                                                            │
│  -- or --                                                  │
│                                                            │
│  [Upload PDF]                                              │
│                                                            │
│  Parsed preview:                                           │
│  Skills: React, TypeScript, Node.js, PostgreSQL            │
│  Experience: 2 years frontend at XYZ Corp                  │
│  Education: BS Computer Science                            │
│                                                            │
│                   [<- Back]  [Skip]  [Save & Continue ->]  │
└────────────────────────────────────────────────────────────┘

-> POST /users/onboard (field, goal, level)
-> POST /users/{id}/resume (if provided)
-> Redirect to /dashboard
```

---

## Screen 5: Smart Dashboard (`/dashboard`) — Goal-Based Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  NAVBAR: [Logo]  Dashboard  Interview  Practice  Progress        │
│                  Domains  Leaderboard  Company       [Profile] [+]│
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Welcome back, Shehroz!              Goal: Job Interview Prep     │
│                                                                   │
│  ┌──────────────────────┐  ┌──────────────────────────────────┐  │
│  │   READINESS SCORE    │  │        SKILL RADAR               │  │
│  │                      │  │                                  │  │
│  │      ┌─────┐         │  │         JavaScript               │  │
│  │      │     │         │  │           /    \                  │  │
│  │      │ 72% │         │  │     CSS /   *    \ React         │  │
│  │      │     │         │  │        |  /    \   |              │  │
│  │      └─────┘         │  │        |/        \ |              │  │
│  │                      │  │   HTML *----------* TypeScript    │  │
│  │  "You are 72% ready  │  │        \        /                │  │
│  │   for Frontend        │  │         \  *  /                  │  │
│  │   Interviews"         │  │       System Design              │  │
│  │                      │  │                                  │  │
│  │  Est. time to 90%:   │  │                                  │  │
│  │  ~2 weeks            │  │                                  │  │
│  └──────────────────────┘  └──────────────────────────────────┘  │
│                                                                   │
│  ┌──────────────────────┐  ┌──────────────────────────────────┐  │
│  │   STREAK & RANK      │  │   RECOMMENDED NEXT ACTIONS       │  │
│  │                      │  │                                  │  │
│  │   12-day streak      │  │   1. Practice JavaScript closures│  │
│  │   Top 15% in         │  │      (weak area — scored 45%)   │  │
│  │      Frontend         │  │   2. Try a Stress Mode interview│  │
│  │                      │  │      (never attempted)           │  │
│  │   Longest: 18 days   │  │   3. Review React hooks patterns │  │
│  └──────────────────────┘  │      (trending down)             │  │
│                            └──────────────────────────────────┘  │
│                                                                   │
│  QUICK ACTIONS                                                    │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │  Start   │ │  Quick   │ │  Review  │ │  Career  │            │
│  │Interview │ │ Practice │ │ Concepts │ │  Switch  │            │
│  │    ->    │ │    ->    │ │    ->    │ │    ->    │            │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘            │
│  ┌──────────┐ ┌──────────┐                                       │
│  │  Resume  │ │  View    │                                       │
│  │Interview │ │Leaderboard│                                      │
│  │  (from   │ │          │                                       │
│  │  your CV)│ │          │                                       │
│  └──────────┘ └──────────┘                                       │
│                                                                   │
│  RECENT INTERVIEWS                                                │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Date       | Domain     | Mode     | Score | Actions       │  │
│  |------------|------------|----------|-------|---------------|  │
│  │ Apr 3      | JavaScript | Stress   | 78%   | [Replay] [Compare]│
│  │ Apr 2      | React      | Friendly | 85%   | [Replay] [Compare]│
│  │ Mar 31     | CSS        | Stress   | 62%   | [Replay] [Compare]│
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ACHIEVEMENTS                                                     │
│  [First Interview] [7-Day Streak] [Perfect Score]                │
│  [10 Interviews] [Stress Survivor] [All Domains]                 │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘

DASHBOARD ADAPTS BY GOAL:
┌─────────────────────────────────────────────────────────┐
│ Job Prep     -> Readiness score + interview stats       │
│ Exam Prep    -> Topic completion % + quiz scores        │
│ Assessment   -> Skill Radar prominent + gap analysis    │
│ Career Switch-> Current vs Target skills + roadmap      │
└─────────────────────────────────────────────────────────┘
```

---

## Screen 6: Interview Setup (`/interview`)

```
┌──────────────────────────────────────────────────────────────────┐
│  NAVBAR: [Logo]  Dashboard  Interview  Practice  ...             │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│              Set Up Your Interview                                │
│                                                                   │
│  DOMAIN                                                           │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                    │
│  │  JS    │ │ React  │ │  CSS   │ │ HTML   │                    │
│  │  ok    │ │ locked │ │        │ │        │                    │
│  └────────┘ └────────┘ └────────┘ └────────┘                    │
│  ┌────────┐ ┌────────┐ ┌────────┐                                │
│  │  TS    │ │Sys.Des.│ │Behav.  │                                │
│  │ locked │ │ locked │ │        │                                │
│  └────────┘ └────────┘ └────────┘                                │
│  ┌──────────────────────────────────┐                             │
│  │ Or type any domain: "Mechanical" │                             │
│  └──────────────────────────────────┘                             │
│                                                                   │
│  INTERVIEW MODE                                                   │
│  ┌─────────────────┐  ┌─────────────────┐                        │
│  │  Friendly       │  │  Stress         │                        │
│  │  Hints, patience│  │  Tough, follow  │                        │
│  │  encouragement  │  │  ups, pressure  │                        │
│  └─────────────────┘  └─────────────────┘                        │
│                                                                   │
│  INTERVIEWER PERSONALITY                                          │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │  HR          │ │  Technical   │ │  Strict FAANG│             │
│  │  Interviewer │ │  Expert      │ │  Interviewer │             │
│  │              │ │              │ │              │             │
│  │  Culture fit,│ │  Deep dives, │ │  Time press, │             │
│  │  soft skills,│ │  system desgn│ │  no hints,   │             │
│  │  behavioral  │ │  follow-ups  │ │  optimal only│             │
│  └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
│  COMPANY STYLE (optional — Premium)                               │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                    │
│  │ Google │ │ Amazon │ │  Meta  │ │Startup │                    │
│  └────────┘ └────────┘ └────────┘ └────────┘                    │
│                                                                   │
│  OPTIONS                                                          │
│  ┌────────────────────────────────────────────┐                   │
│  │ Questions:    [5] [10] [15]                │                   │
│  │                                            │                   │
│  │ Real-time feedback:  [ON *---] / [---* OFF]│                   │
│  │ (live hints during interview)              │                   │
│  │                                            │                   │
│  │ Voice mode:          [ON *---] / [---* OFF]│                   │
│  │ (speak answers, hear questions)            │                   │
│  │                                            │                   │
│  │ [x] Interview based on my resume           │                   │
│  │   (personalized questions from your skills)│                   │
│  └────────────────────────────────────────────┘                   │
│                                                                   │
│         [ Start Interview -> ]                                    │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 7: Live Interview Session (`/interview/session`)

### Text Mode

```
┌──────────────────────────────────────────────────────────────────┐
│  JavaScript Interview | Stress Mode | Tech Expert | Q 3/10       │
│  Difficulty: **MEDIUM**                        [End Interview]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─ INTERVIEWER ────────────────────────────────────────────┐    │
│  │ "Explain how JavaScript closures work. Give me a         │    │
│  │  real-world use case where closures solve a problem      │    │
│  │  that couldn't be solved without them."                  │    │
│  │                                               [Speaker]  │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                   │
│                                YOUR ANSWER (Q2):                  │
│       ┌──────────────────────────────────────────────────┐       │
│       │ "A closure is a function that has access to       │       │
│       │  variables from its outer scope even after the    │       │
│       │  outer function has returned. For example, in     │       │
│       │  a counter..."                                    │       │
│       └──────────────────────────────────────────────────┘       │
│                                                                   │
│  ┌─ FEEDBACK (if enabled) ──────────────────────────────────┐    │
│  │  Good: Correct definition                                 │    │
│  │  Improve: Missing practical use case                      │    │
│  │  Tip: Mention data privacy or module patterns             │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─ STAR COVERAGE (behavioral questions only) ──────────────┐    │
│  │  [S Situation] [T Task] [ Action] [ Result]               │    │
│  │  "You covered the context well. Now explain what          │    │
│  │   YOU specifically did and the measurable outcome."       │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─ ADAPTIVE DIFFICULTY ────────────────────────────────────┐    │
│  │  [EASY done] -> [MEDIUM current] -> [HARD next if good]  │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │  Type your answer...                                       │   │
│  │                                                            │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                             [Submit Answer]      │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### Voice Mode

```
┌──────────────────────────────────────────────────────────────────┐
│  JavaScript Interview | Stress Mode | Tech Expert | Q 3/10       │
│  Difficulty: **HARD**                          [End Interview]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─ INTERVIEWER (playing audio...) ─────────────────────────┐    │
│  │  "Explain how JavaScript closures work..."                │    │
│  │  [>────────────*───] 0:08 / 0:12                          │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│                                                                   │
│                    ┌─────────────┐                                │
│                    │             │                                │
│                    │   MIC HOLD  │                                │
│                    │  TO SPEAK   │                                │
│                    │             │                                │
│                    └─────────────┘                                │
│                                                                   │
│              "Press and hold to record your answer"               │
│              [Switch to Text Mode]                                │
│                                                                   │
│  Live transcript:                                                 │
│  "A closure is a function that remembers..."                     │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 8: Interview Debrief (`/interview/[id]/debrief`)

```
┌──────────────────────────────────────────────────────────────────┐
│  Interview Complete!                                              │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─── Score Summary ────────────────────────────────────────┐    │
│  │                                                           │    │
│  │         Overall Score: 78 / 100                           │    │
│  │         [================----]                            │    │
│  │                                                           │    │
│  │  Domain: JavaScript | Mode: Stress | Tech Expert          │    │
│  │  Questions: 10 | Duration: 23 min | Difficulty: Hard      │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Strengths ─────────────┐  ┌─── Areas to Improve ──────┐   │
│  │ + Strong closure concepts │  │ - Event loop incomplete    │   │
│  │ + Good practical examples │  │ - Promise chaining gaps    │   │
│  │ + Clear communication     │  │ - Time complexity vague    │   │
│  └───────────────────────────┘  └────────────────────────────┘   │
│                                                                   │
│  ┌─── STAR Analysis (if behavioral Qs were asked) ──────────┐   │
│  │  Q7: "Tell me about a time you led a project"            │   │
│  │  [S ok] [T ok] [A missing] [R missing]                    │   │
│  │                                                           │   │
│  │  Ideal STAR Answer:                                       │   │
│  │  "In my previous role (S), I was tasked with... (T).      │   │
│  │   I specifically did X, Y, Z (A) which resulted in        │   │
│  │   a 30% improvement in... (R)"                            │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─── Question-by-Question Breakdown ───────────────────────┐    │
│  │  Q1: "Explain closures"              Score: 90  [Easy]   │    │
│  │  Q2: "Event loop with setTimeout"    Score: 75  [Medium] │    │
│  │  Q3: "Microtask queue ordering"      Score: 60  [Medium] │    │
│  │  Q4: "Promise.all error handling"    Score: 85  [Hard]   │    │
│  │  Q5: "Memory leaks in closures"      Score: 70  [Hard]   │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Next Steps ───────────────────────────────────────────┐    │
│  │  [Retry Same Interview]  [New Interview]  [View Replay]  │    │
│  │  [Back to Dashboard]                                      │    │
│  └───────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 9: Interview Replay (`/interview/[id]/replay`)

```
┌──────────────────────────────────────────────────────────────────┐
│  INTERVIEW REPLAY                                                 │
│                                                                   │
│  JavaScript Interview | Google | Stress | Apr 3, 2026            │
│  Score: 78/100                                                    │
│                                                                   │
│  ┌─── Timeline ─────────────────────────────────────────────┐    │
│  │  Q1 *────Q2 *────Q3 O────Q4 *────Q5 *                   │    │
│  │   90      75      60      85      70                      │    │
│  │                   ^ weak                                  │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Q3 (highlighted as weak) ─────────────────────────────┐    │
│  │  Question: "Explain microtask queue ordering"             │    │
│  │  Difficulty: Medium                                       │    │
│  │                                                           │    │
│  │  Your Answer:                                             │    │
│  │  "Microtasks run after the current task..."               │    │
│  │                                                 Score: 60 │    │
│  │                                                           │    │
│  │  Feedback:                                                │    │
│  │  "Partially correct but missed the relationship           │    │
│  │   between Promise callbacks and queueMicrotask..."        │    │
│  │                                                           │    │
│  │  [MISTAKE] Missing: queueMicrotask vs Promise ordering    │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  [< Previous Q]  [Next Q >]                                      │
│                                                                   │
│  [Compare with Another Interview v]                               │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 10: Interview Compare (Side-by-Side)

```
┌──────────────────────────────────────────────────────────────────┐
│  COMPARE INTERVIEWS                                               │
│                                                                   │
│  ┌─── Apr 3 Interview ──────┐  ┌─── Mar 28 Interview ──────┐   │
│  │  JavaScript | Stress      │  │  JavaScript | Stress       │   │
│  │  Score: 78                │  │  Score: 62                 │   │
│  │                           │  │                            │   │
│  │  Q1: Closures       90   │  │  Q1: Closures        70   │   │
│  │  Q2: Event Loop     75   │  │  Q2: Event Loop      55   │   │
│  │  Q3: Microtasks     60   │  │  Q3: Microtasks      45   │   │
│  │  Q4: Promises       85   │  │  Q4: Promises        68   │   │
│  │  Q5: Memory Leaks   70   │  │  Q5: Memory Leaks    55   │   │
│  └───────────────────────────┘  └────────────────────────────┘   │
│                                                                   │
│  IMPROVEMENT SUMMARY:                                             │
│  Overall: +16 points (+26% improvement)                          │
│  Biggest gain: Closures (+20)                                    │
│  Still weak: Microtasks (60 — improved but needs work)           │
│                                                                   │
│  [Back to Progress]  [Start New Interview]                       │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 11: Daily Practice (`/practice`)

```
┌──────────────────────────────────────────────────────────────────┐
│  DAILY PRACTICE                                                   │
│                                                                   │
│  Daily Challenge — 3 Questions                                    │
│  Streak: 7 days | Complete to keep your streak!                  │
│  [Cached offline — available without internet]                   │
│                                                                   │
│  ┌─── Question 1 of 3 ─────────────────────────────────────┐    │
│  │  What is the output of:                                   │    │
│  │  ```                                                      │    │
│  │  console.log(typeof null);                                │    │
│  │  ```                                                      │    │
│  │                                                           │    │
│  │  ( ) A) "null"                                            │    │
│  │  (*) B) "object"     <- selected                          │    │
│  │  ( ) C) "undefined"                                       │    │
│  │  ( ) D) "string"                                          │    │
│  │                                                           │    │
│  │  [Submit Answer]                                          │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  After answer:                                                    │
│  ┌─── Feedback ─────────────────────────────────────────────┐    │
│  │  Correct! "object" — this is a known JavaScript bug       │    │
│  │  that has persisted since the language's creation.         │    │
│  │  typeof null returns "object" due to how types were       │    │
│  │  represented internally in early JS.                      │    │
│  │                                                [Next ->]  │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  After all 3:                                                     │
│  ┌─── Daily Summary ────────────────────────────────────────┐    │
│  │  Score: 2/3 | Streak: 8 days! | +10 XP                   │    │
│  │  [Back to Dashboard]  [Start Full Interview]              │    │
│  └───────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 12: Domains (`/domains`)

```
┌──────────────────────────────────────────────────────────────────┐
│  DOMAINS                                                          │
│                                                                   │
│  Browse Tech Domains (pre-stored content)                        │
│                                                                   │
│  FREE TIER:                                                       │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │   HTML       │ │    CSS       │ │  JavaScript  │             │
│  │  Progress:   │ │  Progress:   │ │  Progress:   │             │
│  │  [====--] 60%│ │  [==----] 30%│ │  [======] 85%│             │
│  │  [Continue]  │ │  [Continue]  │ │  [Continue]  │             │
│  └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
│  PREMIUM (locked for free users):                                │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │   React      │ │ TypeScript   │ │System Design │             │
│  │   [Locked]   │ │   [Locked]   │ │   [Locked]   │             │
│  │  [Upgrade]   │ │  [Upgrade]   │ │  [Upgrade]   │             │
│  └──────────────┘ └──────────────┘ └──────────────┘             │
│  ┌──────────────┐                                                │
│  │ Behavioral   │                                                │
│  │   [Locked]   │                                                │
│  │  [Upgrade]   │                                                │
│  └──────────────┘                                                │
│                                                                   │
│  Note: Non-tech domains (Mechanical, Commerce, Medicine, etc.)   │
│  don't need pre-stored content — ChatGPT generates everything.   │
│  Just start an interview with any domain name!                   │
└──────────────────────────────────────────────────────────────────┘
```

### Domain Detail (`/domains/[id]`)

```
┌──────────────────────────────────────────────────────────────────┐
│  JAVASCRIPT — 10 Concepts | 20 Questions                         │
│                                                                   │
│  Concepts:                                                        │
│  1. Closures                    [completed]                      │
│  2. Promises & Async/Await      [completed]                      │
│  3. Event Loop                  [in progress]                    │
│  4. Prototypal Inheritance      [not started]                    │
│  5. ES6+ Features               [not started]                    │
│  6. Hoisting & Scope            [not started]                    │
│  7. this Keyword                [not started]                    │
│  8. Error Handling              [not started]                    │
│  9. Modules                     [not started]                    │
│  10. Memory Management          [not started]                    │
│                                                                   │
│  [Take Quiz (20 MCQs)]   [Start Interview on This Domain]       │
└──────────────────────────────────────────────────────────────────┘
```

### Concept Detail (`/domains/[id]/concepts/[cid]`)

```
┌──────────────────────────────────────────────────────────────────┐
│  JAVASCRIPT > Closures                                            │
│                                                                   │
│  What is a Closure?                                               │
│  A closure is a function bundled together with references to      │
│  its surrounding state (the lexical environment)...               │
│                                                                   │
│  Code Example:                                                    │
│  ┌────────────────────────────────────────────────────────┐      │
│  │  function createCounter() {                             │      │
│  │    let count = 0;                                       │      │
│  │    return function() {                                  │      │
│  │      return ++count;                                    │      │
│  │    };                                                   │      │
│  │  }                                                      │      │
│  └────────────────────────────────────────────────────────┘      │
│                                                                   │
│  Interview Relevance:                                             │
│  Closures are asked in 80%+ of JavaScript interviews...          │
│                                                                   │
│  [<- Previous Concept]  [Next Concept ->]  [Take Quiz]           │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 13: Leaderboard (`/leaderboard`)

```
┌──────────────────────────────────────────────────────────────────┐
│  LEADERBOARD                                                      │
│                                                                   │
│  [Global]  [Weekly]                                               │
│  Filter: [All Fields v]  [All Domains v]  [This Week v]          │
│                                                                   │
│  Your Rank: #47 — Top 15% in Frontend Interviews                 │
│                                                                   │
│  ┌─ Rank ── User ──────── Field ──────── Score ── Streak ───┐   │
│  │   1      S.A.          Frontend        945      32 days   │   │
│  │   2      M.K.          Backend         920      28 days   │   │
│  │   3      R.J.          Full Stack      898      45 days   │   │
│  │   4      A.N.          Data Science    876      21 days   │   │
│  │   5      K.L.          Frontend        865      18 days   │   │
│  │   ...                                                      │   │
│  │  47      S.H. (You)    Frontend        712       8 days   │   │
│  │   ...                                                      │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  WEEKLY LEADERBOARD (resets Monday):                             │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  1. A.B. — 3 interviews, 245 points this week             │  │
│  │  2. S.H. (You) — 2 interviews, 178 points this week      │  │
│  │  3. C.D. — 2 interviews, 165 points this week            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  Anonymous display: only initials + field shown for privacy      │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 14: Career Switch (`/career-switch`)

```
┌──────────────────────────────────────────────────────────────────┐
│  CAREER SWITCH                                                    │
│                                                                   │
│  Plan Your Career Transition                                      │
│                                                                   │
│  Current Role: [Frontend Developer v]                             │
│  Target Role:  [Data Scientist v]                                 │
│                                                                   │
│  [Analyze Skill Gap ->]                                           │
│                                                                   │
│  ┌─── Skill Gap Analysis ───────────────────────────────────┐    │
│  │                                                           │    │
│  │  Skills You Have          Skills You Need                 │    │
│  │  [ok] JavaScript          [x] Python (priority)           │    │
│  │  [ok] React               [x] Machine Learning            │    │
│  │  [ok] SQL (basic)         [x] Statistics & Probability    │    │
│  │  [ok] Git                 [x] Data Visualization          │    │
│  │  [ok] Problem Solving     [x] Pandas / NumPy              │    │
│  │                           [~] SQL (need advanced)         │    │
│  │                                                           │    │
│  │  Gap Score: 65% (you need to learn 65% new skills)       │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Learning Roadmap ─────────────────────────────────────┐    │
│  │  Phase 1 (Weeks 1-4):  Python fundamentals + Statistics  │    │
│  │  Phase 2 (Weeks 5-8):  Pandas, NumPy, Data Viz           │    │
│  │  Phase 3 (Weeks 9-12): ML basics + projects              │    │
│  │  Phase 4 (Weeks 13-16): Interview prep for DS roles      │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Progress Toward Target Role ──────────────────────────┐    │
│  │  [=====-----------] 35% complete                          │    │
│  │  Next milestone: Complete Python fundamentals             │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  [Start Interview for Target Role]  [Track Progress]             │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 15: Progress & History (`/progress`)

```
┌──────────────────────────────────────────────────────────────────┐
│  PROGRESS                                                         │
│                                                                   │
│  ┌─── Skill Radar (full size) ──────────────────────────────┐    │
│  │              JavaScript: 85                               │    │
│  │         React: 70  /      \  CSS: 60                     │    │
│  │                   /   *    \                               │    │
│  │          HTML: 55 \        / TypeScript: 45               │    │
│  │                    \      /                                │    │
│  │              System Design: 30                            │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Stats ────────────────────────────────────────────────┐    │
│  │  Total Interviews: 12 | Avg Score: 74 | Best: 92        │    │
│  │  Current Streak: 8 | Longest: 15 | Quizzes: 24          │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Interview History ────────────────────────────────────┐    │
│  │  Filters: [Domain v] [Date Range v] [Score v] [Mode v]   │    │
│  │                                                           │    │
│  │  Apr 3  | JS (Stress/Google/Technical)    78  [Replay]   │    │
│  │  Apr 2  | React (Friendly/Meta/HR)        65  [Replay]   │    │
│  │  Apr 1  | Behavioral (Stress/FAANG)       82  [Replay]   │    │
│  │  Mar 30 | JS (Friendly/Startup)           62  [Replay]   │    │
│  │                                                           │    │
│  │  [Compare: select 2 interviews ->]                       │    │
│  └───────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─── Achievements ─────────────────────────────────────────┐    │
│  │  Unlocked:                                                │    │
│  │  [First Interview]  [7-Day Streak]  [Quiz Master]        │    │
│  │  [Score 90+]  [All Domains]  [10 Interviews]             │    │
│  │                                                           │    │
│  │  Locked:                                                  │    │
│  │  [30-Day Streak]  [Perfect Score]  [50 Interviews]       │    │
│  │  [Stress Survivor]  [All Companies]                      │    │
│  └───────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 16: Company Mode (`/company`)

```
┌──────────────────────────────────────────────────────────────────┐
│  COMPANY MODE (Premium)                                           │
│                                                                   │
│  Practice for specific company interview styles                  │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐                      │
│  │  Google           │  │  Amazon           │                      │
│  │                   │  │                   │                      │
│  │  Focus: Problem   │  │  Focus: Leadership│                      │
│  │  solving, system  │  │  principles, bar  │                      │
│  │  design, coding   │  │  raiser, customer │                      │
│  │                   │  │  obsession        │                      │
│  │  Difficulty: Hard │  │  Difficulty: Hard │                      │
│  │  Style: Technical │  │  Style: Behavioral│                      │
│  │                   │  │  + Technical      │                      │
│  │  [Start Google    │  │  [Start Amazon    │                      │
│  │   Interview]      │  │   Interview]      │                      │
│  └──────────────────┘  └──────────────────┘                      │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐                      │
│  │  Meta             │  │  Startup          │                      │
│  │                   │  │                   │                      │
│  │  Focus: Product   │  │  Focus: Breadth,  │                      │
│  │  sense, move fast,│  │  adaptability,    │                      │
│  │  social impact    │  │  scrappy problem  │                      │
│  │                   │  │  solving          │                      │
│  │  Difficulty: Hard │  │  Difficulty: Med  │                      │
│  │  Style: Mixed     │  │  Style: Practical │                      │
│  │                   │  │                   │                      │
│  │  [Start Meta      │  │  [Start Startup   │                      │
│  │   Interview]      │  │   Interview]      │                      │
│  └──────────────────┘  └──────────────────┘                      │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 17: Premium & Pricing (`/premium`)

```
┌──────────────────────────────────────────────────────────────────┐
│  UPGRADE YOUR INTERVIEW PREP                                      │
│                                                                   │
│  ┌─── Free ──────┐ ┌─── Premium ───┐ ┌─── Pro ──────────┐      │
│  │  $0/mo        │ │  $9.99/mo     │ │  $19.99/mo       │      │
│  │               │ │               │ │                   │      │
│  │  3 tech       │ │  All tech     │ │  Everything in    │      │
│  │  domains      │ │  domains      │ │  Premium +        │      │
│  │               │ │               │ │                   │      │
│  │  3 interviews │ │  Unlimited    │ │  LLM Grading     │      │
│  │  per day      │ │  interviews   │ │  (Stress Mode)   │      │
│  │               │ │               │ │                   │      │
│  │  Basic quiz   │ │  All company  │ │  Adaptive Path   │      │
│  │               │ │  modes        │ │  (Skill Radar)   │      │
│  │  Daily        │ │               │ │                   │      │
│  │  practice     │ │  Full progress│ │  Priority support│      │
│  │               │ │  tracking     │ │                   │      │
│  │  [Current]    │ │  [Upgrade]    │ │  [Upgrade]       │      │
│  └───────────────┘ └───────────────┘ └───────────────────┘      │
│                                                                   │
│  ┌─── Team ─────────────────────────────────────────────────┐    │
│  │  $49.99/mo — Pro + Analytics + Multiple Seats             │    │
│  │  [Contact Sales]                                          │    │
│  └───────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

### Premium Gate (shown when free user tries premium feature)

```
┌──────────────────────────────────────────────────────────────────┐
│  This feature requires Premium                                    │
│                                                                   │
│  React domain is available on Premium ($9.99/mo)                 │
│  Includes: All tech domains, unlimited interviews, company modes │
│                                                                   │
│  [Upgrade Now]  [Maybe Later]                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 18: Admin Panel (`/admin`)

```
┌──────────────────────────────────────────────────────────────────┐
│  ADMIN PANEL — Admin Role Required                                │
│                                                                   │
│  [Domains]  [Concepts]  [Questions]  [Features]  [Analytics]     │
│                                                                   │
│  --- Domains Tab ---                                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  JavaScript    | 10 concepts | 20 questions  [Edit] [Del]  │  │
│  │  React         | 8 concepts  | 15 questions  [Edit] [Del]  │  │
│  │  CSS           | 9 concepts  | 18 questions  [Edit] [Del]  │  │
│  │  HTML          | 7 concepts  | 12 questions  [Edit] [Del]  │  │
│  │  TypeScript    | 8 concepts  | 16 questions  [Edit] [Del]  │  │
│  │  System Design | 6 concepts  | 10 questions  [Edit] [Del]  │  │
│  │  Behavioral    | 5 concepts  | 10 questions  [Edit] [Del]  │  │
│  │  [+ Add Domain]                                             │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  --- Features Tab ---                                             │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Feature              Status     Tier Required             │  │
│  │  Voice Mode           [ON/OFF]   Premium                   │  │
│  │  Leaderboard          [ON/OFF]   Free                      │  │
│  │  Resume Upload        [ON/OFF]   Free                      │  │
│  │  Career Switch        [ON/OFF]   Free                      │  │
│  │  Real-Time Feedback   [ON/OFF]   Free                      │  │
│  │  STAR Evaluation      [ON/OFF]   Free                      │  │
│  │  LLM Grading          [ON/OFF]   Pro                       │  │
│  │  Adaptive Path        [ON/OFF]   Pro                       │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  --- Analytics Tab ---                                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Active Users: 1,247          | New This Week: 89          │  │
│  │  Most Popular Domain: JavaScript (43%)                     │  │
│  │  Avg Interviews/Day: 312                                   │  │
│  │  Free -> Premium Conversion: 8.2%                          │  │
│  │  Premium -> Pro Conversion: 12.5%                          │  │
│  │  Most Used Mode: Stress (57%)                              │  │
│  │  Avg Session Duration: 18 min                              │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Error & Offline States

### Offline State

```
┌──────────────────────────────────────────────────────────────────┐
│  [Offline Indicator Bar — top of screen]                          │
│  "You're offline. Showing cached data. Last updated: 2 min ago"  │
│                                                                   │
│  Dashboard: shows cached skill radar + stats                     │
│  Daily Practice: cached 3 questions still work                   │
│  Interview: [Unavailable — requires internet]                    │
│  Leaderboard: [Showing cached — may be outdated]                │
└──────────────────────────────────────────────────────────────────┘
```

### API Error with Retry

```
┌──────────────────────────────────────────────────────────────────┐
│  "Something went wrong. Retrying... (attempt 2 of 3)"           │
│  [========--------]                                              │
│                                                                   │
│  After 3 fails:                                                   │
│  "Unable to connect. Please check your connection."              │
│  [Retry Now]  [Go Offline]                                       │
└──────────────────────────────────────────────────────────────────┘
```

### Mid-Interview Disconnect

```
┌──────────────────────────────────────────────────────────────────┐
│  On reconnect / next login:                                       │
│  "You have an unfinished interview (JavaScript, Q3/5)"           │
│  [Resume Interview]  [Abandon & Start New]                       │
└──────────────────────────────────────────────────────────────────┘
```

### Empty Answer Prevention

```
┌──────────────────────────────────────────────────────────────────┐
│  [Submit Answer] <- disabled / greyed out                        │
│  "Please type your answer before submitting"                     │
└──────────────────────────────────────────────────────────────────┘
```

### Rate Limit (Free Tier)

```
┌──────────────────────────────────────────────────────────────────┐
│  "You've reached the free tier limit (10 interviews/hour)"       │
│  "Next interview available in: 23 minutes"                       │
│  [Upgrade to Premium — Unlimited Interviews]                     │
└──────────────────────────────────────────────────────────────────┘
```

### Session Timeout

```
┌──────────────────────────────────────────────────────────────────┐
│  After 2 hours of inactivity:                                     │
│  "Interview auto-completed due to inactivity"                    │
│  [View Debrief]  [Start New Interview]                           │
└──────────────────────────────────────────────────────────────────┘
```

---

## Master Navigation Map

```
/                            -> Landing Page
/login                       -> Login
/register                    -> Register
/onboard                     -> Onboarding (4 steps: field -> goal -> level -> resume)
/dashboard                   -> Goal-Based Smart Dashboard
/interview                   -> Interview Setup (domain, company, personality, mode, options)
/interview/session           -> Live Interview (chat + voice + adaptive + STAR + feedback)
/interview/[id]/debrief      -> Interview Debrief (score + STAR analysis + breakdown)
/interview/[id]/replay       -> Interview Replay (full Q&A, mistakes highlighted)
/practice                    -> Daily Challenge (3 MCQs, offline-cacheable)
/domains                     -> Domain List (free/premium with locks)
/domains/[id]                -> Domain Detail (concepts + quiz)
/domains/[id]/concepts/[cid] -> Concept Explanation
/domains/[id]/quiz           -> MCQ Quiz
/progress                    -> Full Progress (Skill Radar + history + achievements + filters)
/leaderboard                 -> Global + Weekly Leaderboard
/career-switch               -> Career Switch (skill gap + roadmap)
/company                     -> Company Profiles (Google, Amazon, Meta, Startup)
/premium                     -> Pricing & Upgrade
/admin                       -> Admin Panel (domains, concepts, questions, features, analytics)
```

---

## Screen Count Summary

| # | Screen | Route | Features Covered |
|---|---|---|---|
| 1 | Landing Page | `/` | Marketing, pricing, social proof |
| 2 | Register | `/register` | Account creation |
| 3 | Login | `/login` | Authentication |
| 4 | Onboarding (4 steps) | `/onboard` | Field, goal, level, resume upload |
| 5 | Smart Dashboard | `/dashboard` | Readiness score, skill radar, streak, recommendations, achievements |
| 6 | Interview Setup | `/interview` | Domain, mode, personality, company, voice, feedback, resume toggle |
| 7 | Live Interview | `/interview/session` | Chat UI, voice mode, adaptive difficulty, STAR, real-time feedback |
| 8 | Interview Debrief | `/interview/[id]/debrief` | Score, strengths, weaknesses, STAR analysis, question breakdown |
| 9 | Interview Replay | `/interview/[id]/replay` | Full Q&A replay, mistakes highlighted, timeline |
| 10 | Interview Compare | (modal/overlay) | Side-by-side comparison, improvement tracking |
| 11 | Daily Practice | `/practice` | 3 MCQs, streak, offline-cacheable |
| 12 | Domains | `/domains` | Domain list, progress bars, free/premium locks |
| 13 | Domain Detail | `/domains/[id]` | Concepts list, quiz link |
| 14 | Concept Detail | `/domains/[id]/concepts/[cid]` | Full explanation, code examples |
| 15 | Leaderboard | `/leaderboard` | Global ranking, weekly, filters |
| 16 | Career Switch | `/career-switch` | Skill gap, roadmap, progress to target |
| 17 | Progress | `/progress` | Skill radar, history with filters, achievements |
| 18 | Company Mode | `/company` | Google, Amazon, Meta, Startup profiles |
| 19 | Premium | `/premium` | Pricing tiers, upgrade CTAs |
| 20 | Admin Panel | `/admin` | CRUD domains/concepts/questions, feature flags, analytics |

**Total: 20 unique screens + error/offline states**

---

*Last Updated: 2026-04-03*
