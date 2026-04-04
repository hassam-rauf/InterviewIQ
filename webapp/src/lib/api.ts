const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

async function request<T>(
  path: string,
  options: RequestInit = {},
  retries = 3
): Promise<T> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const err = new Error(body.detail || `HTTP ${res.status}`);
        (err as any).status = res.status;
        throw err;
      }
      return res.json() as Promise<T>;
    } catch (err: any) {
      if (err.status && err.status < 500) throw err; // don't retry client errors
      if (attempt === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
    }
  }
  throw new Error("Request failed");
}

// ── Auth ──
import type {
  TokenResponse,
  RegisterRequest,
  LoginRequest,
  User,
  OnboardRequest,
  Domain,
  Concept,
  Question,
  Tip,
  CreateInterviewRequest,
  Interview,
  SubmitAnswerRequest,
  Debrief,
  Progress,
  SkillScore,
  Achievement,
  LeaderboardEntry,
  AccessInfo,
  Plan,
} from "./types";

export const api = {
  // Auth
  register: (data: RegisterRequest) =>
    request<TokenResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: LoginRequest) =>
    request<TokenResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Users
  getUser: (id: number) => request<User>(`/users/${id}`),

  updateUser: (id: number, data: Partial<User>) =>
    request<User>(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  onboard: (data: OnboardRequest) =>
    request<{ message: string }>("/users/onboard", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  uploadResume: (userId: number, text: string) =>
    request<{ message: string }>(`/users/${userId}/resume`, {
      method: "POST",
      body: JSON.stringify({ resume_text: text }),
    }),

  getResume: (userId: number) =>
    request<{ parsed_skills: string[]; parsed_experience: string[] }>(
      `/users/${userId}/resume`
    ),

  // Content
  getDomains: () => request<Domain[]>("/content/domains"),
  getDomain: (id: string) => request<Domain>(`/content/domains/${id}`),
  getConcepts: (domainId: string) =>
    request<Concept[]>(`/content/domains/${domainId}/concepts`),
  getQuestions: (domainId: string) =>
    request<Question[]>(`/content/domains/${domainId}/questions`),
  getTips: (domainId: string) =>
    request<Tip[]>(`/content/domains/${domainId}/tips`),
  searchContent: (q: string) =>
    request<{ results: any[] }>(`/content/search?q=${encodeURIComponent(q)}`),

  // Interviews
  createInterview: (data: CreateInterviewRequest) =>
    request<Interview>("/interviews", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getInterview: (id: number) => request<Interview>(`/interviews/${id}`),

  submitAnswer: (interviewId: number, data: SubmitAnswerRequest) =>
    request<{ message: string }>(`/interviews/${interviewId}/answers`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  completeInterview: (id: number) =>
    request<{ score: number; message: string }>(`/interviews/${id}/complete`, {
      method: "PUT",
    }),

  getDebrief: (id: number) => request<Debrief>(`/interviews/${id}/debrief`),

  getReplay: (id: number) => request<any>(`/interviews/${id}/replay`),

  getDifficulty: (id: number) =>
    request<{ difficulty: string }>(`/interviews/${id}/difficulty`),

  // Practice
  getDailyPractice: (userId: number) =>
    request<{ questions: Question[] }>(`/practice/daily/${userId}`),

  submitDailyPractice: (userId: number, answers: any) =>
    request<any>(`/practice/daily/${userId}/submit`, {
      method: "POST",
      body: JSON.stringify(answers),
    }),

  // Progress
  getProgress: (userId: number) =>
    request<Progress>(`/progress/${userId}`),

  getSkillRadar: (userId: number) =>
    request<SkillScore[]>(`/progress/${userId}/skill-radar`),

  getHistory: (userId: number) =>
    request<Interview[]>(`/progress/${userId}/history`),

  getAchievements: (userId: number) =>
    request<Achievement[]>(`/progress/${userId}/achievements`),

  // Leaderboard
  getLeaderboard: () => request<LeaderboardEntry[]>("/leaderboard"),
  getWeeklyLeaderboard: () =>
    request<LeaderboardEntry[]>("/leaderboard/weekly"),

  // Access
  checkAccess: () => request<AccessInfo>("/access/check"),
  getPlans: () => request<Plan[]>("/access/plans"),

  // Premium
  evaluateAnswer: (data: {
    question_text: string;
    answer_text: string;
    domain?: string;
    difficulty?: string;
  }) =>
    request<any>("/premium/evaluate-answer", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getLearningPath: (userId: number) =>
    request<any>(`/premium/learning-path/${userId}`),
};
