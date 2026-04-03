from enum import Enum


class Tier(str, Enum):
    free = "free"
    premium = "premium"
    pro = "pro"


class Role(str, Enum):
    user = "user"
    admin = "admin"


class InterviewMode(str, Enum):
    stress = "stress"
    friendly = "friendly"


class SessionStatus(str, Enum):
    active = "active"
    completed = "completed"
    abandoned = "abandoned"
    closed = "closed"


class DifficultyLevel(str, Enum):
    easy = "easy"
    medium = "medium"
    hard = "hard"


class GoalType(str, Enum):
    interview_prep = "interview_prep"
    exam_prep = "exam_prep"
    skill_assessment = "skill_assessment"
    career_switch = "career_switch"


class ScoreSource(str, Enum):
    client = "client"
    backend = "backend"


class Personality(str, Enum):
    hr = "hr"
    technical = "technical"
    faang = "faang"


class Company(str, Enum):
    google = "google"
    amazon = "amazon"
    meta = "meta"
    startup = "startup"
