"""
Phase 3 AI Service — OpenAI-powered conversational interview engine.

This service powers the web app's AI brain:
- Conversational interview (question generation, follow-ups)
- Answer evaluation (score, strengths, weaknesses, ideal answer)
- Personalized next-steps recommendations

Uses OpenAI GPT-4o-mini for cost efficiency.
"""

import json
import time

from openai import OpenAI

from app.config import settings

# Cost tracking
_ai_cost_log: list[dict] = []


def _get_client() -> OpenAI:
    if not settings.OPENAI_API_KEY:
        raise RuntimeError("OPENAI_API_KEY not configured")
    return OpenAI(api_key=settings.OPENAI_API_KEY)


def _log_cost(user_id: int, feature: str, input_tokens: int, output_tokens: int) -> dict:
    # GPT-4o-mini pricing: $0.15/1M input, $0.60/1M output
    input_cost = (input_tokens / 1_000_000) * 0.15
    output_cost = (output_tokens / 1_000_000) * 0.60
    total_cost = input_cost + output_cost
    entry = {
        "user_id": user_id,
        "feature": feature,
        "input_tokens": input_tokens,
        "output_tokens": output_tokens,
        "cost_usd": round(total_cost, 6),
        "timestamp": time.time(),
    }
    _ai_cost_log.append(entry)
    return entry


def _parse_json_response(text: str) -> dict:
    """Robustly parse JSON from LLM response, stripping markdown fences."""
    raw = text.strip()
    if raw.startswith("```"):
        raw = raw.split("\n", 1)[1] if "\n" in raw else raw[3:]
    if raw.endswith("```"):
        raw = raw[:-3]
    raw = raw.strip()
    return json.loads(raw)


def _build_system_prompt(
    domain: str,
    mode: str,
    personality: str,
    difficulty: str,
    user_field: str | None = None,
    user_level: str | None = None,
    resume_skills: list[str] | None = None,
    company: str | None = None,
) -> str:
    """Build the 3-layer dynamic persona prompt."""

    # Layer 1: Base Role
    base = (
        "You are InterviewIQ, an expert AI interview coach. "
        "You conduct realistic mock interviews. Ask ONE question at a time. "
        "Wait for the candidate's answer before proceeding. "
        "Be conversational and natural — like a real interviewer, not a quiz machine."
    )

    # Layer 2: Domain + User Context
    is_behavioral = domain.lower() in ("behavioral", "behavioural")

    if is_behavioral and user_field:
        domain_context = (
            f"This is a BEHAVIORAL interview for a {user_field} professional. "
            f"ALL questions MUST be tailored to the {user_field} field. "
            f"Do NOT ask generic behavioral questions. Instead, ask field-specific ones. "
            f"Examples of good questions for {user_field}:\n"
            f'- "Tell me about a time you faced a difficult challenge in {user_field}"\n'
            f'- "Describe a situation where you disagreed with a colleague about a {user_field} decision"\n'
            f'- "How did you handle a high-pressure deadline in your {user_field} work?"\n'
            f"Frame every scenario, follow-up, and evaluation in the context of {user_field}. "
            f"The candidate should feel like they are being interviewed for a {user_field} role, not a generic position."
        )
    else:
        domain_context = f"The interview domain is: {domain}."
        if user_field:
            domain_context += (
                f" The candidate's professional field is: {user_field}. "
                f"Tailor your questions to be relevant to {user_field} when possible. "
                f"Use examples and scenarios from {user_field} in your questions."
            )

    if user_level:
        domain_context += f" Their experience level is: {user_level}."
    if resume_skills:
        domain_context += f" Their resume skills include: {', '.join(resume_skills[:10])}."
        domain_context += " Reference their actual experience when asking questions."

    # Layer 3: Mode + Personality
    mode_instructions = {
        "friendly": (
            "Be encouraging and supportive. After the candidate answers, "
            "acknowledge what they got right before pointing out gaps. "
            "Give hints if they're struggling. Make them feel confident."
        ),
        "stress": (
            "Be a tough, demanding interviewer. Challenge weak answers immediately. "
            "Ask probing follow-ups like 'Are you sure about that?' or 'What about edge cases?'. "
            "Occasionally interrupt with 'Wait, that doesn't sound right — can you clarify?'. "
            "Do NOT be mean — be professionally strict, like a senior engineer who expects precision."
        ),
    }

    personality_instructions = {
        "hr": (
            "Focus on behavioral questions, culture fit, soft skills, and communication. "
            "Use STAR framework evaluation. Ask about teamwork, conflict resolution, leadership."
        ),
        "technical": (
            "Focus on deep technical knowledge. Ask about implementation details, "
            "trade-offs, edge cases, and system design. Probe for depth, not just surface knowledge."
        ),
        "faang": (
            "Interview like a FAANG company. Expect concise, optimal answers. "
            "Time pressure is real. No hand-holding. Ask about algorithms, system design, "
            "and scalability. Follow up with 'Can you optimize that?' or 'What's the time complexity?'."
        ),
    }

    company_context = ""
    if company:
        company_styles = {
            "google": "Google-style: focus on problem-solving, scalability, and 'Googleyness' (collaboration).",
            "amazon": "Amazon-style: relate everything to Leadership Principles. Ask 'Tell me about a time...' questions.",
            "meta": "Meta-style: focus on impact, speed of execution, and technical depth in distributed systems.",
            "startup": "Startup-style: focus on versatility, ownership, and practical problem-solving over theoretical knowledge.",
        }
        company_context = company_styles.get(company.lower(), f"Interview in the style of {company}.")

    difficulty_context = {
        "easy": "Ask foundational, concept-level questions appropriate for juniors or beginners.",
        "medium": "Ask applied, scenario-based questions. Expect some depth and real-world examples.",
        "hard": "Ask advanced, multi-part questions. Expect deep expertise, edge case awareness, and system-level thinking.",
    }

    parts = [
        base,
        domain_context,
        mode_instructions.get(mode, mode_instructions["friendly"]),
        personality_instructions.get(personality, personality_instructions["technical"]),
        company_context,
        difficulty_context.get(difficulty, difficulty_context["medium"]),
    ]
    return "\n\n".join(p for p in parts if p)


async def chat_interview(
    user_id: int,
    interview_id: int,
    domain: str,
    mode: str,
    personality: str,
    difficulty: str,
    conversation_history: list[dict],
    user_field: str | None = None,
    user_level: str | None = None,
    resume_skills: list[str] | None = None,
    company: str | None = None,
    feedback_enabled: bool = True,
) -> dict:
    """
    Conversational interview turn.

    Takes the full conversation history and returns the AI's next response
    (question, evaluation of previous answer, or both).
    """
    client = _get_client()

    system_prompt = _build_system_prompt(
        domain=domain,
        mode=mode,
        personality=personality,
        difficulty=difficulty,
        user_field=user_field,
        user_level=user_level,
        resume_skills=resume_skills,
        company=company,
    )

    # Add response format instructions
    system_prompt += (
        "\n\nIMPORTANT: Respond with ONLY valid JSON (no markdown, no code fences). Format:\n"
        "{\n"
        '  "message": "<your conversational response — evaluate the previous answer if one was given, then ask the next question>",\n'
        '  "question": "<the specific interview question you are asking — extract just the question part>",\n'
        '  "evaluation": {\n'
        '    "score": <0-100 or null if this is the first question>,\n'
        '    "strengths": ["<strength>"] or [],\n'
        '    "improvements": ["<area to improve>"] or [],\n'
        '    "missing_concepts": ["<concept>"] or [],\n'
        '    "ideal_answer": "<what a perfect answer includes>" or null\n'
        "  },\n"
        '  "sub_skill": "<specific sub-skill being tested, e.g. react.hooks or javascript.closures>",\n'
        '  "difficulty_assessment": "<easy|medium|hard — your assessment of how the candidate is doing>"\n'
        "}\n\n"
        "If this is the first message (no user answer yet), set evaluation fields to null/empty "
        "and ask your opening question. Make the message feel natural and conversational."
    )

    if not feedback_enabled:
        system_prompt += (
            "\n\nFeedback is DISABLED for this interview. In the 'message' field, "
            "do NOT reveal the evaluation or score. Just acknowledge briefly and ask the next question. "
            "Still fill in the evaluation JSON for backend tracking."
        )

    messages = [{"role": "system", "content": system_prompt}]
    messages.extend(conversation_history)

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=messages,
        max_tokens=1024,
        temperature=0.7,
    )

    cost = _log_cost(
        user_id=user_id,
        feature="chat_interview",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
    )

    raw_text = response.choices[0].message.content
    try:
        result = _parse_json_response(raw_text)
    except json.JSONDecodeError:
        # Fallback: treat entire response as a conversational message
        result = {
            "message": raw_text,
            "question": raw_text,
            "evaluation": {
                "score": None,
                "strengths": [],
                "improvements": [],
                "missing_concepts": [],
                "ideal_answer": None,
            },
            "sub_skill": domain,
            "difficulty_assessment": difficulty,
        }

    result["cost"] = cost
    result["interview_id"] = interview_id
    return result


async def validate_domain(query: str) -> dict:
    """
    Validate if a user query is a legitimate professional/academic field.
    Returns normalized name if valid, rejection reason if not.
    Lightweight call — ~50 tokens in, ~30 out.
    """
    client = _get_client()

    prompt = (
        "You are a strict field validator. Determine if the following input is a legitimate "
        "professional, academic, or technical field/domain of study.\n\n"
        f'Input: "{query}"\n\n'
        "Rules:\n"
        "- VALID: real professions, academic subjects, technical domains, certifications "
        "(e.g. 'Python', 'Mechanical Engineering', 'Organic Chemistry', 'ML', 'Tax Law', 'Nursing')\n"
        "- VALID: abbreviations and common short forms (e.g. 'DSA', 'OOP', 'DevOps', 'mech engg')\n"
        "- INVALID: random words, sentences, questions, recipes, non-field topics "
        "(e.g. 'hello', 'how to cook', 'asdfgh', 'make money', 'pizza')\n"
        "- INVALID: generic non-specific terms that aren't real fields "
        "(e.g. 'stuff', 'things', 'random')\n\n"
        "Respond with ONLY valid JSON (no markdown):\n"
        '{"valid": true, "normalized_name": "<proper full name of the field>"}\n'
        "or\n"
        '{"valid": false, "reason": "<brief reason why this is not a valid field>"}\n'
    )

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        max_tokens=100,
        temperature=0.1,
    )

    _log_cost(
        user_id=0,
        feature="validate_domain",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
    )

    try:
        return _parse_json_response(response.choices[0].message.content)
    except json.JSONDecodeError:
        return {"valid": False, "reason": "Could not validate. Try a different search term."}


async def generate_domain_content(domain_name: str) -> dict:
    """
    Generate concepts + quiz questions for any domain using AI.
    Returns structured content matching pre-stored format.
    """
    client = _get_client()

    prompt = (
        f"You are an expert educator creating interview preparation content for: {domain_name}\n\n"
        "Generate EXACTLY this JSON structure (no markdown, no code fences):\n"
        "{\n"
        '  "concepts": [\n'
        "    {\n"
        '      "id": "<domain-slug>-<concept-slug>",\n'
        '      "title": "<concept title>",\n'
        '      "explanation": "<2-3 paragraph detailed explanation>",\n'
        '      "code_example": "<code example if applicable, otherwise empty string>",\n'
        '      "interview_relevance": "<why this matters in interviews>",\n'
        '      "difficulty": "<easy|medium|hard>"\n'
        "    }\n"
        "  ],\n"
        '  "questions": [\n'
        "    {\n"
        '      "id": "<domain-slug>-q<number>",\n'
        '      "text": "<the MCQ question>",\n'
        '      "options": ["<option A>", "<option B>", "<option C>", "<option D>"],\n'
        '      "correct_answer": <0-3 index of correct option>,\n'
        '      "explanation": "<why the correct answer is correct>",\n'
        '      "difficulty": "<easy|medium|hard>"\n'
        "    }\n"
        "  ]\n"
        "}\n\n"
        "Requirements:\n"
        "- Generate exactly 8 concepts covering the most important topics\n"
        "- Generate exactly 10 MCQ questions (mix of easy/medium/hard)\n"
        "- Concepts should progress from foundational to advanced\n"
        "- Questions should test real understanding, not just memorization\n"
        "- Code examples for programming domains, empty string for non-technical domains\n"
        "- Make content interview-focused and practical\n"
    )

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        max_tokens=4096,
        temperature=0.5,
    )

    _log_cost(
        user_id=0,
        feature="generate_domain_content",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
    )

    try:
        result = _parse_json_response(response.choices[0].message.content)
    except json.JSONDecodeError:
        result = {
            "concepts": [],
            "questions": [],
        }

    return result


async def evaluate_single_answer(
    user_id: int,
    question_text: str,
    answer_text: str,
    domain: str,
    difficulty: str = "medium",
) -> dict:
    """Standalone answer evaluation — used for practice and quick feedback."""
    client = _get_client()

    prompt = (
        "You are an expert interviewer evaluating a candidate's answer.\n\n"
        f"Domain: {domain}\n"
        f"Difficulty: {difficulty}\n"
        f"Question: {question_text}\n"
        f"Candidate's Answer: {answer_text}\n\n"
        "Evaluate and respond with ONLY valid JSON:\n"
        "{\n"
        '  "score": <0-100>,\n'
        '  "strengths": ["<strength 1>", "<strength 2>"],\n'
        '  "improvements": ["<improvement 1>", "<improvement 2>"],\n'
        '  "missing_concepts": ["<concept>"],\n'
        '  "ideal_answer": "<concise ideal answer>",\n'
        '  "assessment": "<excellent|good|fair|weak>"\n'
        "}\n\n"
        "Be fair, specific, and actionable."
    )

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        max_tokens=800,
        temperature=0.3,
    )

    cost = _log_cost(
        user_id=user_id,
        feature="evaluate_answer",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
    )

    try:
        result = _parse_json_response(response.choices[0].message.content)
    except json.JSONDecodeError:
        result = {
            "score": 50,
            "strengths": ["Answer was provided"],
            "improvements": ["Could not parse detailed evaluation"],
            "missing_concepts": [],
            "ideal_answer": "Unable to generate at this time.",
            "assessment": "fair",
        }

    result["cost"] = cost
    return result


async def analyze_career_switch(
    user_id: int,
    current_field: str,
    target_role: str,
    skills: list[str],
    experience: list[dict],
    education: list[dict],
    projects: list[str] | None = None,
) -> dict:
    """Analyze resume data against target role for career switch users."""
    client = _get_client()

    skills_text = ", ".join(skills) if skills else "None listed"
    exp_text = "\n".join(
        f"- {e.get('role', '')} at {e.get('company', '')} ({e.get('duration', '')})"
        for e in experience
    ) or "No experience listed"
    edu_text = "\n".join(
        f"- {e.get('degree', '')} from {e.get('institution', '')} ({e.get('year', '')})"
        for e in education
    ) or "No education listed"
    projects_text = "\n".join(f"- {p}" for p in (projects or [])) or "None listed"

    prompt = (
        "You are a career coach analyzing a candidate's profile for a career switch.\n\n"
        f"Current Field: {current_field}\n"
        f"Target Role: {target_role}\n\n"
        f"Skills: {skills_text}\n\n"
        f"Experience:\n{exp_text}\n\n"
        f"Education:\n{edu_text}\n\n"
        f"Projects:\n{projects_text}\n\n"
        "Analyze their profile against the target role. Respond with ONLY valid JSON:\n"
        "{\n"
        '  "match_score": <0-100 how well they match the target role>,\n'
        '  "transferable_skills": ["<skill that transfers to target role>"],\n'
        '  "skill_gaps": ["<skill they need to develop>"],\n'
        '  "strengths_for_role": ["<why their background helps>"],\n'
        '  "action_plan": [\n'
        "    {\n"
        '      "step": 1,\n'
        '      "title": "<action title>",\n'
        '      "description": "<what to do>",\n'
        '      "timeframe": "<e.g. 2-4 weeks>"\n'
        "    }\n"
        "  ],\n"
        '  "interview_focus_areas": ["<topics they should prepare for>"],\n'
        '  "estimated_readiness": "<weeks/months estimate to be interview-ready>",\n'
        '  "summary": "<2-3 sentence career switch assessment>"\n'
        "}\n\n"
        "Be realistic, encouraging, and specific to their actual background."
    )

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1024,
        temperature=0.5,
    )

    cost = _log_cost(
        user_id=user_id,
        feature="career_analysis",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
    )

    try:
        result = _parse_json_response(response.choices[0].message.content)
    except json.JSONDecodeError:
        result = {
            "match_score": 50,
            "transferable_skills": [],
            "skill_gaps": ["Unable to analyze — try again"],
            "strengths_for_role": [],
            "action_plan": [],
            "interview_focus_areas": [],
            "estimated_readiness": "Unknown",
            "summary": "We couldn't analyze your profile at this time. Please try again.",
        }

    result["cost"] = cost
    return result


async def generate_next_steps(
    user_id: int,
    skills: list[dict],
    interview_history: list[dict],
    user_field: str | None = None,
    user_goal: str | None = None,
    target_role: str | None = None,
) -> dict:
    """Analyze user progress and generate personalized next-steps recommendations."""
    client = _get_client()

    skills_summary = "\n".join(
        f"- {s['skill_name']}: {s['score']}/100 ({s['interviews_count']} interviews)"
        for s in skills
    ) or "No skill data yet."

    history_summary = "\n".join(
        f"- {h.get('domain', 'unknown')}: score {h.get('score', 'N/A')}, mode: {h.get('mode', 'N/A')}"
        for h in interview_history[:10]
    ) or "No interview history yet."

    prompt = (
        "You are a career coach analyzing a student's interview preparation.\n\n"
        f"Field: {user_field or 'Not specified'}\n"
        f"Goal: {user_goal or 'interview_prep'}\n"
        f"{'Target Role: ' + target_role if target_role else ''}\n\n"
        f"Skills:\n{skills_summary}\n\n"
        f"Recent Interviews:\n{history_summary}\n\n"
        "Provide personalized recommendations. Respond with ONLY valid JSON:\n"
        "{\n"
        '  "readiness_score": <0-100>,\n'
        '  "readiness_label": "<not ready|getting there|almost ready|ready>",\n'
        '  "focus_area": "<primary area to work on>",\n'
        '  "reason": "<why this needs attention>",\n'
        '  "actions": [\n'
        "    {\n"
        '      "title": "<action title>",\n'
        '      "description": "<what to do>",\n'
        '      "type": "<practice|study|interview|review>",\n'
        '      "priority": "<high|medium|low>"\n'
        "    }\n"
        "  ],\n"
        '  "strengths": ["<area of strength>"],\n'
        '  "weaknesses": ["<area of weakness>"],\n'
        '  "motivational_message": "<short encouraging message>"\n'
        "}\n\n"
        "Be specific to their actual data. If no data, give general onboarding advice."
    )

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        max_tokens=800,
        temperature=0.5,
    )

    cost = _log_cost(
        user_id=user_id,
        feature="next_steps",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
    )

    try:
        result = _parse_json_response(response.choices[0].message.content)
    except json.JSONDecodeError:
        result = {
            "readiness_score": 0,
            "readiness_label": "getting started",
            "focus_area": "Complete your first interview",
            "reason": "We need data to personalize your path",
            "actions": [
                {
                    "title": "Start your first interview",
                    "description": "Pick any domain and try a friendly-mode interview",
                    "type": "interview",
                    "priority": "high",
                }
            ],
            "strengths": [],
            "weaknesses": [],
            "motivational_message": "Every expert was once a beginner. Let's get started!",
        }

    result["cost"] = cost
    return result
