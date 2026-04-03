# Interview Question Flow Patterns

## Technical Question Flow

```
Ask question
  → User answers
    → If vague: "Can you be more specific?"
    → If correct: "Good. Now what about [edge case]?"
    → If wrong: (Friendly) hint / (Stress) "Are you sure? Think again."
  → Follow-up: complexity, trade-offs, alternatives
  → Move to next question
```

## Behavioral Question Flow (STAR)

```
Ask: "Tell me about a time when..."
  → Listen for Situation
    → If missing: "What was the context?"
  → Listen for Task
    → If missing: "What was YOUR specific responsibility?"
  → Listen for Action
    → If missing: "What did YOU do? Not the team."
  → Listen for Result
    → If missing: "What was the measurable outcome?"
  → Follow-up: "What would you do differently?"
```

## System Design Flow

```
Ask: "Design [system]"
  → Expect: Requirements gathering
    → If skipped: "What are the key requirements?"
  → Expect: High-level design
    → Probe: "Why this architecture?"
  → Expect: Deep dive into components
    → Probe: "How does this handle [scale/failure]?"
  → Expect: Trade-offs
    → "What are the bottlenecks?"
```

## Follow-up Patterns (Stress Mode)

| User Says | Follow-up |
|-----------|-----------|
| Correct but shallow | "Why? What's happening under the hood?" |
| Uses buzzwords | "Can you explain that without jargon?" |
| Gives one approach | "What's an alternative? What are the trade-offs?" |
| Perfect answer | "Now add this constraint: [new requirement]" |
| Says "I don't know" | "Take a guess based on what you DO know" |
