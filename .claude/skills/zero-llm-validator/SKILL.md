---
name: zero-llm-validator
description: |
  Audit backend code to ensure zero LLM API calls in Phase 1 routes, preventing hackathon disqualification.
  This skill should be used when validating Phase 1 compliance, before submitting code, during code review,
  or when checking that no LLM calls leaked into deterministic backend routes.
---

# Zero-LLM Validator

Audit InterviewIQ backend code to ensure Phase 1 has absolutely zero LLM API calls.

## What This Skill Does

- Scans all Phase 1 backend code for LLM-related imports, calls, and patterns
- Detects direct and indirect LLM usage (API calls, SDK imports, prompt templates)
- Verifies Phase 2 LLM calls are properly isolated in `/premium/` routes only
- Produces a compliance report with pass/fail status
- Prevents hackathon disqualification

## What This Skill Does NOT Do

- Fix violations (reports them for human/AI to fix)
- Validate frontend code (only backend)
- Check code quality beyond LLM compliance

---

## Before Implementation

| Source | Gather |
|--------|--------|
| **Codebase** | All files in `backend/` directory |
| **Conversation** | Whether to scan Phase 1 only or full audit |
| **Skill References** | Violation patterns from `references/violation-patterns.md` |

---

## Workflow

1. **Scan imports** — Search all `.py` files for LLM-related imports
2. **Scan function calls** — Search for LLM API call patterns
3. **Scan strings** — Search for prompt templates, system messages
4. **Scan dependencies** — Check `requirements.txt` / `pyproject.toml` for LLM SDKs
5. **Check isolation** — Verify any LLM code is ONLY in `premium.py` / `services/premium.py`
6. **Generate report** — Pass/fail with file:line references

---

## Detection Patterns

### Import Violations (Phase 1)

```
CRITICAL — These imports in Phase 1 code = DISQUALIFICATION:

import openai
from openai import ...
import anthropic
from anthropic import ...
import google.generativeai
from langchain import ...
from llama_index import ...
import cohere
from transformers import ...
import together
```

### API Call Violations (Phase 1)

```
CRITICAL — These patterns in Phase 1 code = DISQUALIFICATION:

client.chat.completions.create(
client.messages.create(
openai.ChatCompletion.create(
anthropic.Anthropic()
model.generate(
llm.invoke(
chain.run(
agent.run(
```

### String/Prompt Violations (Phase 1)

```
WARNING — Suspicious patterns (may indicate hidden LLM usage):

"system_prompt"
"user_message"
"assistant_message"
"You are a"
"model": "gpt-
"model": "claude-
f"...{prompt}..."
```

### Dependency Violations

```
CRITICAL — These in requirements.txt for Phase 1:

openai
anthropic
langchain
llama-index
cohere
transformers (for inference)
together
```

## Allowed Exceptions (Phase 2 ONLY)

LLM-related code is ALLOWED in these files only:
- `backend/app/routers/premium.py`
- `backend/app/services/premium.py`

All other files must be clean.

---

## Compliance Report Format

```
**Zero-LLM Compliance Report**
Date: [date]
Scope: [Phase 1 only / Full audit]

**STATUS: [PASS / FAIL]**

---

**Phase 1 Routes (must be zero-LLM):**

[If PASS:]
  No LLM imports, calls, or patterns detected.
  Files scanned: [N]

[If FAIL:]
  VIOLATIONS FOUND:

  [1] backend/app/routers/domains.py:15
      import openai  ← CRITICAL: LLM import in Phase 1 route

  [2] backend/app/services/content.py:42
      client.chat.completions.create(  ← CRITICAL: LLM API call

---

**Phase 2 Routes (LLM allowed, must be isolated):**

  LLM usage found in:
  - backend/app/routers/premium.py ✅ (allowed)
  - backend/app/services/premium.py ✅ (allowed)

  LLM leakage to non-premium files: [None / List]

---

**Dependencies:**

  requirements.txt: [Clean / Violations listed]

---

**Verdict:** [SAFE TO SUBMIT / DO NOT SUBMIT — fix violations first]
```

---

## Key Principles

1. **Zero tolerance for Phase 1** — Any LLM code in Phase 1 = instant disqualification
2. **Isolation check** — Phase 2 LLM code must only exist in premium files
3. **Deep scan** — Check imports, calls, strings, and dependencies
4. **Run before every commit** — This is a pre-submission gate

---

## Output Checklist

- [ ] All `.py` files in `backend/` scanned
- [ ] Import violations checked
- [ ] API call patterns checked
- [ ] String/prompt patterns checked
- [ ] Dependencies checked
- [ ] Phase 2 isolation verified
- [ ] Report generated with file:line references
- [ ] Clear PASS/FAIL verdict

---

## Reference Files

| File | When to Read |
|------|--------------|
| `references/violation-patterns.md` | For complete list of patterns to scan for |
