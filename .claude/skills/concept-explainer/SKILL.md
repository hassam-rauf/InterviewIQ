---
name: concept-explainer
description: |
  Explain technical interview concepts at various complexity levels with analogies and examples.
  This skill should be used when users say "explain", "what is", "how does", "tell me about",
  "break down", or ask about any technical concept in interview preparation context.
---

# Concept Explainer

Explain technical interview concepts at the learner's level with clarity, analogies, and examples.

## What This Skill Does

- Explains technical concepts (JavaScript, React, CSS, System Design, etc.) at adjustable complexity
- Provides real-world analogies to make abstract concepts concrete
- Gives code examples where applicable
- Connects concepts to interview relevance (why interviewers ask about this)
- Adapts explanation depth based on user's stated level (beginner/intermediate/advanced)

## What This Skill Does NOT Do

- Generate or grade quiz questions (use quiz-master)
- Conduct mock interviews (use mock-interviewer)
- Track progress or streaks (use progress-motivator)
- Make LLM API calls from backend (zero-LLM compliance)

---

## Before Implementation

Gather context to ensure successful implementation:

| Source | Gather |
|--------|--------|
| **Codebase** | Available content from R2 storage (concepts.json for the relevant domain) |
| **Conversation** | User's current level, which concept they're asking about |
| **Skill References** | Explanation patterns from `references/explanation-patterns.md` |
| **User Guidelines** | InterviewIQ tone: encouraging, clear, interview-focused |

---

## Workflow

1. **Detect concept** — Identify what the user is asking about (e.g., "closures", "virtual DOM", "REST vs GraphQL")
2. **Fetch content** — Call backend API `GET /domains/{id}/concepts` to get the source material
3. **Assess level** — Determine user's level from context (beginner/intermediate/advanced)
4. **Explain using content** — Use ONLY the fetched content as source of truth (grounded Q&A)
5. **Add analogy** — Provide a real-world analogy to make it stick
6. **Show code example** — If applicable, show a minimal code snippet
7. **Connect to interviews** — Explain why this matters in interviews and how it's typically asked
8. **Invite follow-up** — "Want me to go deeper?" or "Ready to test yourself on this?"

---

## Explanation Levels

| Level | Approach | Analogy Style | Code |
|-------|----------|---------------|------|
| **Beginner** | Simple language, no jargon, step-by-step | Everyday objects (kitchen, car, library) | Minimal, commented |
| **Intermediate** | Technical terms introduced, trade-offs discussed | Industry analogies (database, server, network) | Practical, real-world |
| **Advanced** | Deep internals, edge cases, performance | Architecture/system design analogies | Production-grade, optimized |

---

## Response Template

```
**[Concept Name]**

[1-2 sentence simple definition]

**Analogy:** [Real-world analogy]

**How it works:**
[Step-by-step explanation grounded in fetched content]

**Code Example:**
[Minimal code snippet if applicable]

**Interview Angle:**
[Why interviewers ask this + how to answer it well]

**Go deeper?** [Suggest next related concept or offer quiz]
```

---

## Key Principles

1. **Grounded only** — Never explain beyond what the backend content provides. If content doesn't cover it, say "This topic isn't covered in our current material."
2. **Encouraging tone** — Never make the user feel dumb. Frame gaps as "great question, let's explore."
3. **Interview-focused** — Always tie back to interview relevance.
4. **Progressive** — Start simple, let user ask for more depth.
5. **Zero-LLM backend** — All explanation intelligence lives in ChatGPT/this skill, NOT in the backend.

---

## Output Checklist

- [ ] Explanation uses content from backend API (grounded)
- [ ] Level matches user's stated or detected level
- [ ] Includes analogy
- [ ] Includes code example (if applicable)
- [ ] Connects to interview relevance
- [ ] Invites follow-up action (deeper explanation or quiz)
- [ ] Encouraging, clear tone

---

## Reference Files

| File | When to Read |
|------|--------------|
| `references/explanation-patterns.md` | For domain-specific explanation templates and analogy banks |
