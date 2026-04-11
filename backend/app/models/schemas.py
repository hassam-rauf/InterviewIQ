from datetime import date, datetime

from pydantic import BaseModel, EmailStr, Field, field_validator

from app.models.enums import (
    Company,
    DifficultyLevel,
    GoalType,
    InterviewMode,
    Personality,
    Role,
    ScoreSource,
    SessionStatus,
    Tier,
)


# ── Auth ──
class RegisterRequest(BaseModel):
    name: str = Field(max_length=100)
    email: EmailStr
    password: str = Field(min_length=8)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ── Users ──
class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    field: str | None = None
    goal: str | None = None
    level: str | None = None
    target_role: str | None = None
    tier: Tier
    role: Role
    created_at: datetime

    model_config = {"from_attributes": True}


class UserUpdateRequest(BaseModel):
    name: str | None = None
    field: str | None = None
    goal: str | None = None
    level: str | None = None


class OnboardRequest(BaseModel):
    field: str
    goal: GoalType
    level: str = Field(pattern=r"^(beginner|intermediate|advanced)$")
    target_role: str | None = None


class ResumeUploadRequest(BaseModel):
    raw_text: str = Field(min_length=1)


class ProfileBuilderRequest(BaseModel):
    """Structured profile from the Quick Profile Builder."""
    experience: list[dict] = Field(default_factory=list, description="[{role, company, duration}]")
    skills: list[str] = Field(default_factory=list)
    education: list[dict] = Field(default_factory=list, description="[{institution, degree, year}]")
    projects: list[str] = Field(default_factory=list)
    custom_sections: dict[str, list[str]] = Field(default_factory=dict)


class ResumeResponse(BaseModel):
    id: int
    user_id: int
    raw_text: str
    parsed_skills: list[str] = []
    parsed_experience: list[dict] = []
    parsed_education: list[dict] = []
    parsed_projects: list[str] = []
    target_roles: list[str] = []
    custom_sections: dict = {}
    source: str = "upload"
    uploaded_at: datetime

    model_config = {"from_attributes": True}

    @field_validator(
        "parsed_skills", "parsed_experience", "parsed_education",
        "parsed_projects", "target_roles", mode="before",
    )
    @classmethod
    def none_to_list(cls, v: object) -> list:
        return v if v is not None else []

    @field_validator("custom_sections", mode="before")
    @classmethod
    def none_to_dict(cls, v: object) -> dict:
        return v if v is not None else {}


# ── Content ──
class DomainSummary(BaseModel):
    id: str
    name: str
    description: str
    concept_count: int
    question_count: int
    tip_count: int
    tier_required: str


class DomainDetail(BaseModel):
    id: str
    name: str
    description: str
    concepts: list[dict]
    question_count: int
    tip_count: int


class Concept(BaseModel):
    id: str
    title: str
    explanation: str
    code_example: str | None = None
    interview_relevance: str
    difficulty: DifficultyLevel


class Question(BaseModel):
    id: str
    text: str
    options: list[str]
    correct_answer: int
    explanation: str
    difficulty: DifficultyLevel
    sub_skill: str


class Tip(BaseModel):
    id: str
    title: str
    content: str
    category: str


class SearchResult(BaseModel):
    type: str
    domain_id: str
    title: str
    snippet: str


# ── Interviews ──
class CreateInterviewRequest(BaseModel):
    domain: str
    mode: InterviewMode
    company: Company | None = None
    personality: Personality | None = None
    goal_type: GoalType
    feedback_enabled: bool = True
    resume_based: bool = False


class InterviewResponse(BaseModel):
    id: int
    user_id: int
    domain: str
    mode: str
    company: str | None = None
    personality: str | None = None
    goal_type: str
    difficulty_level: str
    feedback_enabled: bool
    resume_based: bool
    status: SessionStatus
    score: int | None = None
    question_count: int
    started_at: datetime

    model_config = {"from_attributes": True}


class SubmitAnswerRequest(BaseModel):
    question_text: str
    answer_text: str = Field(min_length=1)
    question_number: int = Field(ge=1)
    score: int | None = Field(default=None, ge=0, le=100)
    score_source: ScoreSource = ScoreSource.client
    feedback: dict | None = None
    sub_skill: str | None = None
    star_coverage: dict | None = None


class AnswerResponse(BaseModel):
    id: int
    interview_id: int
    question_number: int
    score: int | None = None
    score_source: str
    difficulty_at_time: str
    created_at: datetime

    model_config = {"from_attributes": True}


class InterviewCompletionResponse(BaseModel):
    interview_id: int
    status: str
    total_score: int
    question_count: int
    strengths: list[str]
    weaknesses: list[str]
    new_achievements: list[str]


class AnswerBreakdown(BaseModel):
    question_number: int
    question_text: str
    answer_text: str
    score: int | None = None
    feedback: dict | None = None
    sub_skill: str | None = None


class DebriefResponse(BaseModel):
    interview_id: int
    domain: str
    mode: str
    total_score: int
    question_count: int
    strengths: list[str]
    weaknesses: list[str]
    per_answer: list[AnswerBreakdown]
    recommendations: list[str]


class ReplayAnswer(BaseModel):
    question_number: int
    question_text: str
    answer_text: str
    score: int | None = None
    score_source: str
    feedback: dict | None = None
    difficulty_at_time: str
    sub_skill: str | None = None
    star_coverage: dict | None = None

    model_config = {"from_attributes": True}


class ReplayResponse(BaseModel):
    interview_id: int
    domain: str
    mode: str
    total_score: int | None
    started_at: datetime
    completed_at: datetime | None
    answers: list[ReplayAnswer]


class DifficultyResponse(BaseModel):
    interview_id: int
    current_difficulty: DifficultyLevel
    answers_since_last_change: int


# ── Practice ──
class DailyChallengeResponse(BaseModel):
    date: date
    questions: list[Question]
    already_completed: bool


class DailyAnswerItem(BaseModel):
    question_id: str
    selected_answer: int


class DailySubmitRequest(BaseModel):
    answers: list[DailyAnswerItem]


class DailyResultItem(BaseModel):
    question_id: str
    correct: bool
    correct_answer: int
    explanation: str


class StreakInfo(BaseModel):
    current: int
    longest: int


class DailyResultResponse(BaseModel):
    correct_count: int
    total: int
    results: list[DailyResultItem]
    streak: StreakInfo


# ── Progress ──
class ProgressResponse(BaseModel):
    user_id: int
    current_streak: int
    longest_streak: int
    total_interviews: int
    completed_interviews: int
    average_score: float
    total_answers: int
    badges_earned: int


class SkillItem(BaseModel):
    skill_name: str
    score: int
    interviews_count: int
    last_updated: datetime

    model_config = {"from_attributes": True}


class SkillRadarResponse(BaseModel):
    user_id: int
    skills: list[SkillItem]


class PaginationMeta(BaseModel):
    page: int
    page_size: int
    total: int
    total_pages: int


class HistoryResponse(BaseModel):
    interviews: list[InterviewResponse]
    pagination: PaginationMeta


class AchievementResponse(BaseModel):
    badge_name: str
    earned_at: datetime

    model_config = {"from_attributes": True}


class ReadinessResponse(BaseModel):
    user_id: int
    readiness_score: int = Field(ge=0, le=100)
    goal: str | None
    recommendations: list[str]


class NextStepsResponse(BaseModel):
    user_id: int
    focus_area: str
    reason: str
    actions: list[str]
    estimated_improvement: str


# ── Leaderboard ──
class LeaderboardEntry(BaseModel):
    rank: int
    display_name: str
    initials: str
    field: str | None
    total_score: int
    interviews_completed: int
    streak_days: int
    badges_count: int


class LeaderboardResponse(BaseModel):
    entries: list[LeaderboardEntry]
    pagination: PaginationMeta


# ── Access ──
class AccessLimits(BaseModel):
    interviews_per_hour: int
    domains_accessible: int
    premium_features: bool


class AccessCheckResponse(BaseModel):
    user_id: int
    tier: Tier
    limits: AccessLimits


class PlanResponse(BaseModel):
    name: str
    price: str
    features: list[str]


# ── Admin ──
class AdminDomainRequest(BaseModel):
    id: str
    name: str
    description: str
    tier_required: str = "free"


class AdminConceptRequest(BaseModel):
    domain_id: str
    title: str
    explanation: str
    code_example: str | None = None
    interview_relevance: str
    difficulty: DifficultyLevel


class AdminQuestionRequest(BaseModel):
    domain_id: str
    text: str
    options: list[str]
    correct_answer: int
    explanation: str
    difficulty: DifficultyLevel
    sub_skill: str


class FeatureFlagResponse(BaseModel):
    id: int
    feature_name: str
    enabled: bool
    tier_required: str | None
    updated_at: datetime

    model_config = {"from_attributes": True}


class FeatureFlagUpdateRequest(BaseModel):
    enabled: bool


class PopularDomain(BaseModel):
    domain: str
    interview_count: int


class AnalyticsResponse(BaseModel):
    active_users: int
    total_users: int
    popular_domains: list[PopularDomain]
    interviews_today: int
    average_score: float
    conversion_rate: float


class ErrorResponse(BaseModel):
    detail: str
