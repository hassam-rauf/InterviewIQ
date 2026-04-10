import json
import os

from app.config import settings

# In-memory content cache
_content_cache: dict[str, dict] = {}

# Domain metadata: which domains are free vs premium
DOMAIN_TIERS: dict[str, str] = {
    "html": "free",
    "css": "free",
    "javascript": "free",
    "react": "premium",
    "typescript": "premium",
    "system-design": "premium",
    "behavioral": "premium",
}

DOMAIN_NAMES: dict[str, str] = {
    "html": "HTML",
    "css": "CSS",
    "javascript": "JavaScript",
    "react": "React",
    "typescript": "TypeScript",
    "system-design": "System Design",
    "behavioral": "Behavioral",
}


def load_content() -> None:
    global _content_cache
    _content_cache = {}
    content_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "..", "content", "domains")
    content_dir = os.path.abspath(content_dir)

    if not os.path.exists(content_dir):
        return

    for domain_id in os.listdir(content_dir):
        domain_path = os.path.join(content_dir, domain_id)
        if not os.path.isdir(domain_path):
            continue
        _content_cache[domain_id] = {
            "concepts": _load_json(os.path.join(domain_path, "concepts.json")),
            "questions": _load_json(os.path.join(domain_path, "questions.json")),
            "tips": _load_json(os.path.join(domain_path, "tips.json")),
        }


def _load_json(path: str) -> list:
    if not os.path.exists(path):
        return []
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def get_domains() -> list[dict]:
    domains = []
    for domain_id, data in _content_cache.items():
        domains.append({
            "id": domain_id,
            "name": DOMAIN_NAMES.get(domain_id, domain_id.title()),
            "description": f"Interview preparation for {DOMAIN_NAMES.get(domain_id, domain_id.title())}",
            "concept_count": len(data.get("concepts", [])),
            "question_count": len(data.get("questions", [])),
            "tip_count": len(data.get("tips", [])),
            "tier_required": DOMAIN_TIERS.get(domain_id, "free"),
        })
    return domains


def get_domain(domain_id: str) -> dict | None:
    data = _content_cache.get(domain_id)
    if not data:
        return None
    return {
        "id": domain_id,
        "name": DOMAIN_NAMES.get(domain_id, domain_id.title()),
        "description": f"Interview preparation for {DOMAIN_NAMES.get(domain_id, domain_id.title())}",
        "concepts": data.get("concepts", []),
        "question_count": len(data.get("questions", [])),
        "tip_count": len(data.get("tips", [])),
    }


def get_concepts(domain_id: str) -> list | None:
    data = _content_cache.get(domain_id)
    if data is None:
        return None
    return data.get("concepts", [])


def get_concepts_preview(domain_id: str) -> list | None:
    """Return concept titles and difficulty only — no full content. Used for premium domain previews."""
    data = _content_cache.get(domain_id)
    if data is None:
        return None
    return [
        {
            "id": c.get("id", f"{domain_id}-{i}"),
            "title": c.get("title", ""),
            "difficulty": c.get("difficulty", "medium"),
        }
        for i, c in enumerate(data.get("concepts", []))
    ]


def get_questions(domain_id: str) -> list | None:
    data = _content_cache.get(domain_id)
    if data is None:
        return None
    return data.get("questions", [])


def get_tips(domain_id: str) -> list | None:
    data = _content_cache.get(domain_id)
    if data is None:
        return None
    return data.get("tips", [])


def get_domain_tier(domain_id: str) -> str:
    return DOMAIN_TIERS.get(domain_id, "free")


def search_content(query: str) -> list[dict]:
    results = []
    query_lower = query.lower()
    for domain_id, data in _content_cache.items():
        for concept in data.get("concepts", []):
            if query_lower in concept.get("title", "").lower() or query_lower in concept.get("explanation", "").lower():
                results.append({
                    "type": "concept",
                    "domain_id": domain_id,
                    "title": concept.get("title", ""),
                    "snippet": concept.get("explanation", "")[:200],
                })
        for question in data.get("questions", []):
            if query_lower in question.get("text", "").lower():
                results.append({
                    "type": "question",
                    "domain_id": domain_id,
                    "title": question.get("text", "")[:100],
                    "snippet": question.get("text", "")[:200],
                })
        for tip in data.get("tips", []):
            if query_lower in tip.get("title", "").lower() or query_lower in tip.get("content", "").lower():
                results.append({
                    "type": "tip",
                    "domain_id": domain_id,
                    "title": tip.get("title", ""),
                    "snippet": tip.get("content", "")[:200],
                })
    return results
