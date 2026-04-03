---
name: content-generator
description: |
  Generate interview questions, concepts, and tips in structured JSON format for R2 storage.
  This skill should be used when creating content for any interview domain (JavaScript, React,
  CSS, System Design, Behavioral), populating question banks, or building course material.
---

# Content Generator

Generate structured interview preparation content in the exact JSON format required by InterviewIQ's R2 storage.

## What This Skill Does

- Generates `concepts.json` — theory and learning content per domain
- Generates `questions.json` — MCQ interview questions with answer keys and explanations
- Generates `tips.json` — interview tips and best practices per domain
- Generates `company-profiles/*.json` — company-specific interview styles
- Ensures consistent JSON schema across all content files
- Produces content at multiple difficulty levels (easy, medium, hard)

## What This Skill Does NOT Do

- Deploy content to R2 (manual or CI/CD step)
- Generate free-form questions (MCQ format only for Phase 1)
- Create content outside interview preparation scope

---

## Before Implementation

| Source | Gather |
|--------|--------|
| **Codebase** | Existing content files for schema consistency |
| **Conversation** | Which domain, how many questions, difficulty distribution |
| **Skill References** | JSON schemas from `references/content-schemas.md` |
| **User Guidelines** | Content must be factually accurate, interview-relevant |

---

## Workflow

1. **Identify domain** — Which domain (javascript, react, css, html, typescript, system-design, behavioral)
2. **Check existing** — Read existing content to avoid duplicates
3. **Generate concepts** — Create `concepts.json` following schema
4. **Generate questions** — Create `questions.json` with answer keys
5. **Generate tips** — Create `tips.json` with interview advice
6. **Validate** — Ensure all JSON is valid and follows schema
7. **Write files** — Save to `content/domains/{domain}/`

---

## Content Distribution Per Domain

| Difficulty | Questions | Concepts | Tips |
|------------|-----------|----------|------|
| Easy | 40% | 40% (foundational) | 30% |
| Medium | 40% | 40% (applied) | 50% |
| Hard | 20% | 20% (advanced) | 20% |

**Minimum per domain:** 20 questions, 10 concepts, 5 tips

---

## Key Principles

1. **Factually accurate** — All concepts and answers must be technically correct
2. **Interview-relevant** — Every piece of content ties to real interview scenarios
3. **Schema-strict** — Follow exact JSON schemas (see references)
4. **No duplicates** — Check existing content before generating
5. **Difficulty balanced** — Follow the 40/40/20 distribution

---

## Output Checklist

- [ ] JSON files follow exact schema from `references/content-schemas.md`
- [ ] All questions have correct answer keys with explanations
- [ ] Difficulty levels are balanced (40/40/20)
- [ ] Content is factually accurate
- [ ] No duplicate questions or concepts
- [ ] Files saved to correct `content/domains/{domain}/` path

---

## Reference Files

| File | When to Read |
|------|--------------|
| `references/content-schemas.md` | Always — for JSON schema definitions |
