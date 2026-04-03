import re


def parse_resume(raw_text: str) -> dict:
    text = raw_text.strip()
    return {
        "skills": _extract_skills(text),
        "experience": _extract_experience(text),
        "education": _extract_education(text),
        "target_roles": _extract_target_roles(text),
    }


def _extract_skills(text: str) -> list[str]:
    skills_section = _extract_section(text, ["skills", "technical skills", "technologies", "tools"])
    if not skills_section:
        return []
    # Split by common delimiters
    items = re.split(r"[,;•|\n]+", skills_section)
    return [s.strip().strip("-").strip() for s in items if s.strip() and len(s.strip()) > 1]


def _extract_experience(text: str) -> list[dict]:
    section = _extract_section(text, ["experience", "work experience", "employment", "work history"])
    if not section:
        return []
    entries = []
    # Simple pattern: look for lines that might be role/company
    lines = [l.strip() for l in section.split("\n") if l.strip()]
    current_entry: dict | None = None
    for line in lines:
        # Lines with dates often indicate a new entry
        date_match = re.search(r"\b(20\d{2}|19\d{2})\b", line)
        if date_match and len(line) > 5:
            if current_entry:
                entries.append(current_entry)
            current_entry = {"role": line, "company": "", "duration": ""}
            duration_match = re.search(r"(\d{4}\s*[-–]\s*(?:\d{4}|present|current))", line, re.IGNORECASE)
            if duration_match:
                current_entry["duration"] = duration_match.group(1)
        elif current_entry and not current_entry.get("company"):
            current_entry["company"] = line
    if current_entry:
        entries.append(current_entry)
    return entries


def _extract_education(text: str) -> list[dict]:
    section = _extract_section(text, ["education", "academic", "qualifications"])
    if not section:
        return []
    entries = []
    lines = [l.strip() for l in section.split("\n") if l.strip()]
    for line in lines:
        year_match = re.search(r"\b(20\d{2}|19\d{2})\b", line)
        if year_match:
            entries.append({
                "institution": line,
                "degree": "",
                "year": year_match.group(1),
            })
        elif entries and not entries[-1].get("degree"):
            entries[-1]["degree"] = line
    return entries


def _extract_target_roles(text: str) -> list[str]:
    section = _extract_section(text, ["objective", "target", "seeking", "goal", "desired position"])
    if not section:
        return []
    items = re.split(r"[,;•|\n]+", section)
    return [s.strip() for s in items if s.strip() and len(s.strip()) > 2]


def _extract_section(text: str, headers: list[str]) -> str | None:
    lines = text.split("\n")
    collecting = False
    section_lines: list[str] = []
    section_headers_lower = [h.lower() for h in headers]

    for line in lines:
        stripped = line.strip().lower().rstrip(":")
        if any(stripped == h or stripped.startswith(h + " ") for h in section_headers_lower):
            collecting = True
            continue
        if collecting:
            # Stop at next section header (line that looks like a header)
            if stripped and re.match(r"^[a-z\s]+:?\s*$", stripped) and len(stripped) < 40:
                # Could be a new section header
                if not any(c.isdigit() for c in stripped):
                    break
            section_lines.append(line)

    result = "\n".join(section_lines).strip()
    return result if result else None
