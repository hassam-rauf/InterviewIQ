"""
Phase 2 Premium Services — LLM-powered features.

IMPORTANT: This is the ONLY service file that imports or calls LLM APIs.
All LLM code is isolated here and in routers/premium.py.
"""

import json
import time

import anthropic

from app.config import settings

# Cost tracking (in-memory for hackathon; use DB in production)
_cost_log: list[dict] = []


def _get_client() -> anthropic.Anthropic:
    if not settings.ANTHROPIC_API_KEY:
        raise RuntimeError("ANTHROPIC_API_KEY not configured")
    return anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)


def _log_cost(user_id: int, feature: str, input_tokens: int, output_tokens: int) -> dict:
    # Claude Sonnet pricing: $3/M input, $15/M output
    input_cost = (input_tokens / 1_000_000) * 3.0
    output_cost = (output_tokens / 1_000_000) * 15.0
    total_cost = input_cost + output_cost
    entry = {
        "user_id": user_id,
        "feature": feature,
        "input_tokens": input_tokens,
        "output_tokens": output_tokens,
        "cost_usd": round(total_cost, 6),
        "timestamp": time.time(),
    }
    _cost_log.append(entry)
    return entry


def get_cost_log() -> list[dict]:
    return _cost_log


async def evaluate_answer(
    user_id: int,
    question_text: str,
    answer_text: str,
    domain: str,
    difficulty: str = "medium",
) -> dict:
    """Use LLM to grade a free-form interview answer with detailed feedback."""
    client = _get_client()

    prompt = f"""You are an expert technical interviewer evaluating a candidate's answer.

Domain: {domain}
Difficulty: {difficulty}
Question: {question_text}
Candidate's Answer: {answer_text}

Evaluate the answer and respond with ONLY valid JSON (no markdown, no code fences):
{{
  "score": <0-100>,
  "strengths": ["<strength 1>", "<strength 2>"],
  "improvements": ["<improvement 1>", "<improvement 2>"],
  "missing_concepts": ["<concept 1>", "<concept 2>"],
  "ideal_answer": "<what a perfect answer would include>",
  "assessment": "<one of: excellent, good, fair, weak>"
}}

Be fair but rigorous. Score based on accuracy, completeness, clarity, and depth."""

    message = client.messages.create(
        model=settings.LLM_MODEL,
        max_tokens=1024,
        messages=[{"role": "user", "content": prompt}],
    )

    # Track cost
    cost = _log_cost(
        user_id=user_id,
        feature="evaluate_answer",
        input_tokens=message.usage.input_tokens,
        output_tokens=message.usage.output_tokens,
    )

    # Parse LLM response
    raw_text = message.content[0].text.strip()
    # Remove potential markdown code fences
    if raw_text.startswith("```"):
        raw_text = raw_text.split("\n", 1)[1] if "\n" in raw_text else raw_text[3:]
    if raw_text.endswith("```"):
        raw_text = raw_text[:-3]
    raw_text = raw_text.strip()

    try:
        evaluation = json.loads(raw_text)
    except json.JSONDecodeError:
        evaluation = {
            "score": 50,
            "strengths": ["Answer was provided"],
            "improvements": ["Could not parse detailed evaluation"],
            "missing_concepts": [],
            "ideal_answer": "Unable to generate ideal answer at this time.",
            "assessment": "fair",
        }

    evaluation["cost"] = cost
    return evaluation


async def generate_learning_path(
    user_id: int,
    skills: list[dict],
    interview_history: list[dict],
    user_field: str | None = None,
    user_goal: str | None = None,
) -> dict:
    """Use LLM to analyze user's progress and generate a personalized learning path."""
    client = _get_client()

    skills_summary = "\n".join(
        f"- {s['skill_name']}: {s['score']}/100 ({s['interviews_count']} interviews)"
        for s in skills
    ) or "No skill data yet."

    history_summary = "\n".join(
        f"- {h.get('domain', 'unknown')}: score {h.get('score', 'N/A')}, {h.get('question_count', 0)} questions"
        for h in interview_history[:10]
    ) or "No interview history yet."

    prompt = f"""You are a career coach analyzing a user's interview preparation progress.

User's Field: {user_field or 'Not specified'}
User's Goal: {user_goal or 'interview_prep'}

Skill Scores:
{skills_summary}

Recent Interview History:
{history_summary}

Based on this data, create a personalized learning path. Respond with ONLY valid JSON (no markdown, no code fences):
{{
  "focus_area": "<primary area to focus on>",
  "reason": "<why this area needs attention>",
  "priority_topics": ["<topic 1>", "<topic 2>", "<topic 3>"],
  "recommendations": [
    {{
      "action": "<specific action>",
      "type": "<study, practice, interview, review>",
      "estimated_time": "<e.g., 30 minutes>"
    }}
  ],
  "estimated_improvement": "<expected improvement after completing>",
  "readiness_assessment": "<overall assessment of interview readiness>"
}}

Be specific and actionable. Reference their actual weak areas."""

    message = client.messages.create(
        model=settings.LLM_MODEL,
        max_tokens=1024,
        messages=[{"role": "user", "content": prompt}],
    )

    # Track cost
    cost = _log_cost(
        user_id=user_id,
        feature="learning_path",
        input_tokens=message.usage.input_tokens,
        output_tokens=message.usage.output_tokens,
    )

    # Parse LLM response
    raw_text = message.content[0].text.strip()
    if raw_text.startswith("```"):
        raw_text = raw_text.split("\n", 1)[1] if "\n" in raw_text else raw_text[3:]
    if raw_text.endswith("```"):
        raw_text = raw_text[:-3]
    raw_text = raw_text.strip()

    try:
        path = json.loads(raw_text)
    except json.JSONDecodeError:
        path = {
            "focus_area": "General practice",
            "reason": "Unable to generate detailed analysis at this time.",
            "priority_topics": [],
            "recommendations": [
                {"action": "Complete more interviews to build data", "type": "practice", "estimated_time": "30 minutes"}
            ],
            "estimated_improvement": "Continued practice will improve scores.",
            "readiness_assessment": "Keep practicing!",
        }

    path["cost"] = cost
    return path
