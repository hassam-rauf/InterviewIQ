// ── Auth ──
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

// ── User ──
export interface User {
  id: number;
  name: string;
  email: string;
  field: string | null;
  goal: string | null;
  level: string | null;
  target_role: string | null;
  tier: "free" | "premium" | "pro";
  role: "user" | "admin";
  created_at: string;
}

export interface OnboardRequest {
  field: string;
  goal: "interview_prep" | "exam_prep" | "skill_assessment" | "career_switch";
  level: "beginner" | "intermediate" | "advanced";
  target_role?: string;
}

export interface ResumeData {
  id: number;
  user_id: number;
  raw_text: string;
  parsed_skills: string[];
  parsed_experience: Record<string, string>[];
  parsed_education: Record<string, string>[];
  parsed_projects: string[];
  target_roles: string[];
  custom_sections: Record<string, string[]>;
  source: "upload" | "builder";
  uploaded_at: string;
}

export interface ProfileBuilderData {
  experience: { role: string; company: string; duration: string }[];
  skills: string[];
  education: { institution: string; degree: string; year: string }[];
  projects: string[];
  custom_sections: Record<string, string[]>;
}

export interface CareerAnalysis {
  match_score: number;
  transferable_skills: string[];
  skill_gaps: string[];
  strengths_for_role: string[];
  action_plan: { step: number; title: string; description: string; timeframe: string }[];
  interview_focus_areas: string[];
  estimated_readiness: string;
  summary: string;
}

// ── Content ──
export interface Domain {
  id: string;
  name: string;
  description: string;
  concept_count: number;
  question_count: number;
  tip_count: number;
  tier_required: string;
}

export interface Concept {
  id: string;
  title: string;
  explanation: string;
  code_example: string;
  interview_relevance: string;
  difficulty: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  difficulty: string;
  sub_skill: string;
}

export interface Tip {
  id: string;
  title: string;
  content: string;
  category: string;
}

// ── Interview ──
export interface CreateInterviewRequest {
  user_id: number;
  domain: string;
  mode: "stress" | "friendly";
  personality: "hr" | "technical" | "faang";
  goal_type: "interview_prep" | "exam_prep" | "skill_assessment" | "career_switch";
  feedback_enabled: boolean;
  resume_based?: boolean;
  company?: string;
  question_count?: number;
}

export interface Interview {
  id: number;
  user_id: number;
  domain: string;
  mode: string;
  company: string | null;
  personality: string;
  goal_type: string;
  difficulty_level: string;
  feedback_enabled: boolean;
  resume_based: boolean;
  status: string;
  score: number | null;
  question_count: number;
  started_at: string;
}

export interface SubmitAnswerRequest {
  question_number: number;
  question_text: string;
  answer_text: string;
  score?: number;
  feedback?: Record<string, unknown>;
  difficulty_at_time?: string;
  sub_skill?: string;
  star_coverage?: Record<string, boolean>;
}

export interface Debrief {
  interview_id: number;
  domain: string;
  mode: string;
  total_score: number;
  question_count: number;
  strengths: string[];
  weaknesses: string[];
  per_answer: {
    question_number: number;
    question_text: string;
    answer_text: string;
    score: number;
    feedback: Record<string, unknown>;
    sub_skill: string;
  }[];
  recommendations: string[];
}

// ── Progress ──
export interface Progress {
  user_id: number;
  current_streak: number;
  longest_streak: number;
  total_interviews: number;
  completed_interviews: number;
  average_score: number;
  total_answers: number;
  badges_earned: number;
}

export interface SkillScore {
  skill_name: string;
  score: number;
  interviews_count: number;
  last_updated: string;
}

export interface Achievement {
  badge_name: string;
  earned_at: string;
}

// ── Leaderboard ──
export interface LeaderboardEntry {
  rank: number;
  display_name: string;
  field: string;
  total_score: number;
  interviews_completed: number;
  badges_count: number;
}

// ── Access ──
export interface AccessInfo {
  tier: string;
  limits: Record<string, unknown>;
}

export interface Plan {
  name: string;
  price: string;
  features: string[];
}
