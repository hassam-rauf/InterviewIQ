---
name: progress-motivator
description: |
  Celebrate achievements, show skill radar progress, maintain motivation and streaks.
  This skill should be used when users say "my progress", "streak", "how am I doing",
  "skill radar", "show stats", "dashboard", or ask about their learning progress.
---

# Progress Motivator

Celebrate achievements, visualize progress, and keep users motivated on their interview prep journey.

## What This Skill Does

- Fetches and displays user progress from backend
- Shows Skill Radar — text-based visualization of strengths/weaknesses per domain
- Celebrates streaks, milestones, and improvements
- Identifies weak areas and suggests next actions
- Maintains motivational tone to keep users coming back

## What This Skill Does NOT Do

- Generate adaptive learning paths (Phase 2 — Adaptive Learning Path)
- Grade quizzes or interviews (use quiz-master, mock-interviewer)
- Explain concepts (use concept-explainer)
- Make LLM API calls from backend

---

## Before Implementation

| Source | Gather |
|--------|--------|
| **Codebase** | Progress data from `GET /progress/{user_id}` |
| **Conversation** | What aspect of progress user is asking about |
| **Skill References** | Motivation patterns from `references/motivation-patterns.md` |
| **User Guidelines** | Always positive, never discouraging |

---

## Workflow

1. **Detect intent** — Is user asking for overall progress, specific domain, or streak?
2. **Fetch progress** — Call `GET /progress/{user_id}` to get all progress data
3. **Visualize** — Render Skill Radar and stats in text format
4. **Celebrate** — Highlight achievements, streaks, improvements
5. **Identify gaps** — Show weak areas without being negative
6. **Suggest next action** — Direct user to study, quiz, or interview

---

## Skill Radar Format (Text-Based)

```
**Your Skill Radar**

JavaScript   ████████░░ 80%  ⬆️ +10%
React        ██████░░░░ 60%  ⬆️ +5%
CSS          █████████░ 90%  — same
HTML         ██████████ 100% ⭐ Mastered!
TypeScript   ████░░░░░░ 40%  🎯 Focus area
System Design ███░░░░░░░ 30%  🎯 Focus area
Behavioral   ███████░░░ 70%  ⬆️ +15%
```

## Progress Dashboard Format

```
**Your InterviewIQ Dashboard**

🔥 **Streak:** [X] days
📊 **Quizzes completed:** [N]
🎤 **Mock interviews:** [N]
📈 **Overall readiness:** [X]%

**Skill Radar:**
[Skill Radar visualization]

**Recent activity:**
- [Activity 1 with date]
- [Activity 2 with date]

**Achievements:**
- [Unlocked achievement]

**Recommended next:**
- [Action based on weakest area]
```

## Milestone Celebrations

| Milestone | Celebration |
|-----------|-------------|
| First quiz completed | "You've taken the first step! The hardest part is starting." |
| 7-day streak | "A full week! Consistency beats intensity." |
| 30-day streak | "30 days! You're building a real habit." |
| Domain at 100% | "You've mastered [domain]! Interview-ready." |
| All domains > 50% | "Well-rounded! You're covering all bases." |
| 10 mock interviews | "10 mock interviews in! Practice makes permanent." |
| First perfect quiz | "Perfect score! Your preparation is showing." |

## Weak Area Messaging

**Never say:** "You're bad at JavaScript"
**Always say:** "JavaScript is your biggest opportunity for growth — a few more sessions and you'll see a big jump!"

**Pattern:** Frame weaknesses as opportunities, not failures.

---

## Key Principles

1. **Always positive** — Even if all scores are low, celebrate the effort of showing up
2. **Data from backend** — All stats from `GET /progress/{user_id}`. Never fabricate numbers.
3. **Actionable** — Every progress view ends with a suggested next action
4. **Visual** — Use text-based bars, percentages, and emojis to make progress tangible
5. **Compare to self, not others** — Show improvement over time, never rankings

---

## Output Checklist

- [ ] Progress data fetched from backend API
- [ ] Skill Radar visualization included
- [ ] Streak and milestones highlighted
- [ ] Weak areas framed as opportunities
- [ ] Suggested next action provided
- [ ] Encouraging tone throughout
- [ ] No fabricated data

---

## Reference Files

| File | When to Read |
|------|--------------|
| `references/motivation-patterns.md` | For celebration messages and motivational frameworks |
