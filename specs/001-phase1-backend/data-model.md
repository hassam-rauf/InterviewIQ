# Data Model: Phase 1 Backend

**Date**: 2026-04-03 | **Branch**: `001-phase1-backend`

## Entity Relationship Diagram (Text)

```
users (1) ──── (0..1) user_resumes
  │
  ├──── (0..*) interviews ──── (0..*) interview_answers
  │
  ├──── (0..*) user_skills
  │
  ├──── (0..1) user_streaks
  │
  ├──── (0..*) achievements
  │
  └──── (0..*) leaderboard_scores

feature_flags (standalone — no FK relationships)
```

## Tables

### users

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| name | VARCHAR(100) | NOT NULL | |
| email | VARCHAR(255) | NOT NULL, UNIQUE | Indexed |
| password_hash | VARCHAR(255) | NOT NULL | bcrypt hash |
| field | VARCHAR(100) | NULLABLE | Set during onboarding (arbitrary string) |
| goal | VARCHAR(50) | NULLABLE | interview_prep / exam_prep / skill_assessment / career_switch |
| level | VARCHAR(20) | NULLABLE | beginner / intermediate / advanced |
| tier | VARCHAR(20) | NOT NULL, DEFAULT 'free' | free / premium / pro |
| role | VARCHAR(20) | NOT NULL, DEFAULT 'user' | user / admin |
| created_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | Indexed |
| updated_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | Auto-updated |

**Indexes**: email (unique), created_at

---

### user_resumes

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| user_id | INTEGER | FK → users.id, UNIQUE | One resume per user |
| raw_text | TEXT | NOT NULL | Original pasted/uploaded text |
| parsed_skills | JSON | NULLABLE | ["python", "react", ...] |
| parsed_experience | JSON | NULLABLE | [{company, role, duration}, ...] |
| parsed_education | JSON | NULLABLE | [{institution, degree, year}, ...] |
| target_roles | JSON | NULLABLE | ["frontend developer", ...] |
| uploaded_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |

**Indexes**: user_id (unique)

---

### interviews

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| user_id | INTEGER | FK → users.id, NOT NULL | Indexed |
| domain | VARCHAR(100) | NOT NULL | Arbitrary string (universal) |
| mode | VARCHAR(20) | NOT NULL | stress / friendly |
| company | VARCHAR(50) | NULLABLE | google / amazon / meta / startup / null |
| personality | VARCHAR(20) | NULLABLE | hr / technical / faang / null |
| goal_type | VARCHAR(30) | NOT NULL | interview_prep / exam_prep / skill_assessment / career_switch |
| difficulty_level | VARCHAR(10) | NOT NULL, DEFAULT 'medium' | easy / medium / hard |
| feedback_enabled | BOOLEAN | NOT NULL, DEFAULT true | |
| resume_based | BOOLEAN | NOT NULL, DEFAULT false | |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'active' | active / completed / abandoned / closed |
| score | INTEGER | NULLABLE | 0-100, set on completion |
| question_count | INTEGER | NOT NULL, DEFAULT 0 | Running count |
| started_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |
| completed_at | TIMESTAMP(TZ) | NULLABLE | Set on completion/abandonment |
| last_activity_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | Updated on each answer, used for inactivity check |
| abandoned_at | TIMESTAMP(TZ) | NULLABLE | Set when marked abandoned |

**Indexes**: user_id, status, domain, created (started_at)
**Constraints**: Only one active session per user (enforced in application logic via check before insert)

**State Transitions**:
```
active → completed     (PUT /interviews/{id}/complete)
active → abandoned     (2h since last_activity_at, checked lazily)
abandoned → active     (user accesses within 24h of abandoned_at)
abandoned → closed     (24h since abandoned_at, checked lazily)
```

---

### interview_answers

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| interview_id | INTEGER | FK → interviews.id, NOT NULL | Indexed |
| question_number | INTEGER | NOT NULL | Sequential within session |
| question_text | TEXT | NOT NULL | |
| answer_text | TEXT | NOT NULL | |
| score | INTEGER | NULLABLE | 0-100 |
| score_source | VARCHAR(10) | NOT NULL, DEFAULT 'client' | client / backend |
| feedback | JSON | NULLABLE | {strengths: [], improvements: [], ideal_answer: ""} |
| difficulty_at_time | VARCHAR(10) | NOT NULL | easy / medium / hard |
| sub_skill | VARCHAR(100) | NULLABLE | e.g., "javascript.closures" |
| star_coverage | JSON | NULLABLE | {situation: bool, task: bool, action: bool, result: bool} |
| created_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |

**Indexes**: interview_id, sub_skill
**Unique constraint**: (interview_id, question_number)

---

### user_skills

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| user_id | INTEGER | FK → users.id, NOT NULL | |
| skill_name | VARCHAR(100) | NOT NULL | e.g., "javascript.closures", "react.useEffect" |
| score | INTEGER | NOT NULL, DEFAULT 0 | 0-100 |
| interviews_count | INTEGER | NOT NULL, DEFAULT 0 | How many interviews assessed this skill |
| last_updated | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |

**Indexes**: user_id, skill_name
**Unique constraint**: (user_id, skill_name)

---

### user_streaks

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| user_id | INTEGER | FK → users.id, UNIQUE | One streak record per user |
| current_streak | INTEGER | NOT NULL, DEFAULT 0 | Days |
| longest_streak | INTEGER | NOT NULL, DEFAULT 0 | Days |
| last_active_date | DATE | NULLABLE | Last date user completed practice/interview |

**Indexes**: user_id (unique)

---

### achievements

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| user_id | INTEGER | FK → users.id, NOT NULL | |
| badge_name | VARCHAR(50) | NOT NULL | e.g., "first_interview", "5_day_streak", "10_interviews" |
| earned_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |

**Indexes**: user_id
**Unique constraint**: (user_id, badge_name) — no duplicate badges

---

### leaderboard_scores

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| user_id | INTEGER | FK → users.id, NOT NULL | |
| field | VARCHAR(100) | NULLABLE | User's professional field |
| domain | VARCHAR(100) | NULLABLE | Most practiced domain |
| total_score | INTEGER | NOT NULL, DEFAULT 0 | Composite ranking score |
| interviews_completed | INTEGER | NOT NULL, DEFAULT 0 | |
| badges_count | INTEGER | NOT NULL, DEFAULT 0 | |
| streak_days | INTEGER | NOT NULL, DEFAULT 0 | |
| week_start | DATE | NOT NULL | Monday of the week (for weekly leaderboard) |
| updated_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |

**Indexes**: user_id, week_start, total_score (DESC)
**Unique constraint**: (user_id, week_start) — one entry per user per week

---

### feature_flags

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | INTEGER | PK, auto-increment | |
| feature_name | VARCHAR(100) | NOT NULL, UNIQUE | e.g., "stress_mode", "voice_interview" |
| enabled | BOOLEAN | NOT NULL, DEFAULT false | |
| tier_required | VARCHAR(20) | NULLABLE | free / premium / pro / null (all tiers) |
| updated_at | TIMESTAMP(TZ) | NOT NULL, DEFAULT now() | |

**Indexes**: feature_name (unique)

## Validation Rules

- **Email**: Valid format, unique across users
- **Password**: Minimum 8 characters (enforced at API layer via Pydantic)
- **Tier values**: free, premium, pro (Pydantic enum validation)
- **Role values**: user, admin (Pydantic enum validation)
- **Session status**: active, completed, abandoned, closed (Pydantic enum)
- **Mode**: stress, friendly (Pydantic enum)
- **Difficulty**: easy, medium, hard (Pydantic enum)
- **Score range**: 0-100 (Pydantic Field(ge=0, le=100))
- **Question number**: Positive integer, unique within session
- **Skill name**: Dot-notation string (e.g., "domain.subtopic")

## Achievement Catalog (Fixed in Phase 1)

| Badge Name | Criteria |
|---|---|
| first_interview | Complete 1 interview |
| five_interviews | Complete 5 interviews |
| ten_interviews | Complete 10 interviews |
| three_day_streak | 3 consecutive days of practice |
| five_day_streak | 5 consecutive days of practice |
| seven_day_streak | 7 consecutive days of practice |
| perfect_score | Score 100 on any interview |
| multi_domain | Complete interviews in 3+ different domains |
| stress_survivor | Complete a stress-mode interview with score > 70 |
| daily_devotee | Complete 7 daily challenges |
