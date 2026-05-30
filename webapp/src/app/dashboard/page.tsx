"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import SkillRadar from "@/components/SkillRadar";
import type { User, Progress, SkillScore, Achievement, CareerAnalysis } from "@/lib/types";
import {
  Flame,
  MessageSquare,
  Trophy,
  BarChart3,
  Zap,
  BookOpen,
  ArrowRight,
  Target,
  Sparkles,
  TrendingUp,
  Brain,
  Star,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Crosshair,
  Loader2,
  FileText,
} from "lucide-react";

interface NextSteps {
  readiness_score: number;
  readiness_label: string;
  focus_area: string;
  reason: string;
  actions: { title: string; description: string; type: string; priority: string }[];
  strengths: string[];
  weaknesses: string[];
  motivational_message: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [skills, setSkills] = useState<SkillScore[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [nextSteps, setNextSteps] = useState<NextSteps | null>(null);
  const [loadingSteps, setLoadingSteps] = useState(false);
  const [careerAnalysis, setCareerAnalysis] = useState<CareerAnalysis | null>(null);
  const [loadingCareer, setLoadingCareer] = useState(false);
  const [hasResume, setHasResume] = useState(true); // default true to avoid flash

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const uid = getUserId()!;
    api.getUser(uid).then((u) => {
      setUser(u);
      // If career switch user with target_role, fetch career analysis
      if (u.goal === "career_switch" && u.target_role) {
        setLoadingCareer(true);
        api.aiCareerAnalysis(u.target_role)
          .then(setCareerAnalysis)
          .catch(() => {})
          .finally(() => setLoadingCareer(false));
      }
    }).catch(() => {});
    api.getProgress(uid).then(setProgress).catch(() => {});
    api.getSkillRadar(uid).then(setSkills).catch(() => {});
    api.getAchievements(uid).then(setAchievements).catch(() => {});
    api.getResume(uid).then(() => setHasResume(true)).catch(() => setHasResume(false));

    // Load AI next-steps
    setLoadingSteps(true);
    api.aiNextSteps()
      .then(setNextSteps)
      .catch(() => {})
      .finally(() => setLoadingSteps(false));
  }, [router]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isCareerSwitch = user.goal === "career_switch";
  const readiness = nextSteps?.readiness_score ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-6 py-8">
      {/* Welcome header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="text-muted text-sm mt-1">
            {user.field || "Set your field"}
            {isCareerSwitch && user.target_role && (
              <>
                {" "}<ArrowRight className="w-3 h-3 inline" />{" "}
                <span className="text-primary font-medium">{user.target_role}</span>
              </>
            )}
            {!isCareerSwitch && (
              <> &middot; {user.goal?.replace("_", " ") || "Set your goal"}</>
            )}
            {" "}&middot; {user.level || "Set your level"}
          </p>
        </div>
        <Link
          href={`/interview${isCareerSwitch && user.target_role ? `?target=${encodeURIComponent(user.target_role)}` : ""}`}
          className="btn-primary"
        >
          <MessageSquare className="w-4 h-4" />
          {isCareerSwitch ? "Practice for New Role" : "New Interview"}
        </Link>
      </div>

      {/* Career Switch Banner */}
      {isCareerSwitch && user.target_role && (
        <div className="card border-primary/30 bg-gradient-to-r from-primary-ghost to-transparent mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold">Career Switch Mode</h2>
              <p className="text-sm text-muted">
                {user.field} <ArrowRight className="w-3 h-3 inline mx-1" /> {user.target_role}
              </p>
            </div>
            {careerAnalysis && (
              <div className="ml-auto text-right">
                <p className="text-2xl font-bold text-primary">{careerAnalysis.match_score}%</p>
                <p className="text-xs text-muted">Role Match</p>
              </div>
            )}
          </div>

          {loadingCareer ? (
            <div className="flex items-center gap-2 text-sm text-muted py-4">
              <Loader2 className="w-4 h-4 animate-spin" />
              AI is analyzing your profile against {user.target_role}...
            </div>
          ) : careerAnalysis ? (
            <div className="space-y-4">
              {/* Summary */}
              <p className="text-sm">{careerAnalysis.summary}</p>

              {/* Transferable Skills + Skill Gaps */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-success uppercase tracking-wider mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Transferable Skills
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {careerAnalysis.transferable_skills.slice(0, 6).map((s, i) => (
                      <span key={i} className="badge badge-success text-xs">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-danger uppercase tracking-wider mb-2 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Skill Gaps
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {careerAnalysis.skill_gaps.slice(0, 6).map((s, i) => (
                      <span key={i} className="badge badge-danger text-xs">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Plan */}
              {careerAnalysis.action_plan.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Crosshair className="w-3 h-3" /> Your Action Plan
                  </p>
                  <div className="space-y-2">
                    {careerAnalysis.action_plan.slice(0, 4).map((step, i) => (
                      <div key={i} className="flex items-start gap-3 bg-surface rounded-lg p-3">
                        <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {step.step}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{step.title}</p>
                          <p className="text-xs text-muted">{step.description}</p>
                        </div>
                        <span className="badge badge-muted text-[10px] shrink-0">{step.timeframe}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interview Focus Areas */}
              {careerAnalysis.interview_focus_areas.length > 0 && (
                <div className="bg-surface rounded-lg p-4">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                    Interview Focus Areas for {user.target_role}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {careerAnalysis.interview_focus_areas.map((area, i) => (
                      <Link
                        key={i}
                        href={`/interview?target=${encodeURIComponent(user.target_role!)}&domain=${encodeURIComponent(area)}`}
                        className="badge badge-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                      >
                        {area}
                      </Link>
                    ))}
                  </div>
                  <p className="text-xs text-muted mt-2">
                    Estimated readiness: <span className="font-semibold">{careerAnalysis.estimated_readiness}</span>
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted py-2">
              Upload your resume to get AI career analysis.
            </p>
          )}
        </div>
      )}

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-danger-light flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 text-danger" />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress?.current_streak ?? 0}</p>
            <p className="text-xs text-muted">Day streak</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-primary-ghost flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress?.completed_interviews ?? 0}</p>
            <p className="text-xs text-muted">Interviews done</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-success-light flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress?.average_score?.toFixed(0) ?? "--"}</p>
            <p className="text-xs text-muted">Avg score</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-warning-light flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" style={{ color: "#B87A00" }} />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress?.badges_earned ?? 0}</p>
            <p className="text-xs text-muted">Badges earned</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        {/* Readiness + Next Steps (AI) — 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Readiness Score */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                <h2 className="font-semibold">
                  {isCareerSwitch ? `${user.target_role} Readiness` : "Interview Readiness"}
                </h2>
              </div>
              <span className="badge badge-primary">
                <Sparkles className="w-3 h-3 mr-1" />
                AI-Powered
              </span>
            </div>

            {loadingSteps ? (
              <div className="space-y-3">
                <div className="skeleton h-4 w-48" />
                <div className="skeleton h-3 w-full" />
                <div className="skeleton h-3 w-3/4" />
              </div>
            ) : nextSteps ? (
              <>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-20 h-20">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                      <circle cx="40" cy="40" r="34" fill="none" stroke="var(--surface)" strokeWidth="6" />
                      <circle
                        cx="40" cy="40" r="34" fill="none"
                        stroke={readiness >= 75 ? "var(--success)" : readiness >= 50 ? "var(--warning)" : "var(--danger)"}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${(readiness / 100) * 213.6} 213.6`}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                      {readiness}%
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold capitalize">{nextSteps.readiness_label}</p>
                    <p className="text-sm text-muted mt-0.5">{nextSteps.motivational_message}</p>
                  </div>
                </div>

                {/* Focus area */}
                {nextSteps.focus_area && (
                  <div className="bg-primary-ghost rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-primary">Focus Area</span>
                    </div>
                    <p className="text-sm font-medium">{nextSteps.focus_area}</p>
                    <p className="text-xs text-muted mt-0.5">{nextSteps.reason}</p>
                  </div>
                )}

                {/* Recommended actions */}
                {nextSteps.actions.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                      Recommended Actions
                    </p>
                    <div className="space-y-2">
                      {nextSteps.actions.slice(0, 3).map((action, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-surface">
                          <div className={`w-2 h-2 rounded-full ${
                            action.priority === "high" ? "bg-danger" : action.priority === "medium" ? "bg-warning" : "bg-success"
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">{action.title}</p>
                            <p className="text-xs text-muted truncate">{action.description}</p>
                          </div>
                          <span className="badge badge-muted text-[10px]">{action.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resume nudge — only if user has no resume */}
                {!hasResume && (
                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-primary/30 bg-primary-ghost p-4">
                    <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">
                        Want more personalized advice?
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        Upload your resume so AI can analyze your specific skills, experience, and gaps for sharper recommendations.
                      </p>
                      <Link
                        href="/onboard"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mt-2"
                      >
                        Upload Resume <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-muted">Complete an interview to get AI-powered recommendations</p>
                <Link href="/interview" className="btn-primary btn-sm mt-3">
                  Start First Interview
                </Link>
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link
              href={`/interview${isCareerSwitch && user.target_role ? `?target=${encodeURIComponent(user.target_role)}` : ""}`}
              className="card text-center p-4 hover:border-primary transition-colors group"
            >
              <MessageSquare className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-sm font-medium">{isCareerSwitch ? "Target Role Interview" : "Interview"}</p>
            </Link>
            <Link href="/practice" className="card text-center p-4 hover:border-secondary transition-colors group">
              <Zap className="w-5 h-5 mx-auto mb-2 text-secondary" />
              <p className="text-sm font-medium">Practice</p>
            </Link>
            <Link href="/domains" className="card text-center p-4 hover:border-accent transition-colors group">
              <BookOpen className="w-5 h-5 mx-auto mb-2 text-accent" />
              <p className="text-sm font-medium">Domains</p>
            </Link>
            <Link href="/progress" className="card text-center p-4 hover:border-success transition-colors group">
              <BarChart3 className="w-5 h-5 mx-auto mb-2 text-success" />
              <p className="text-sm font-medium">Progress</p>
            </Link>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Skill Radar */}
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-sm">Skill Radar</h2>
              <Link href="/progress" className="text-xs text-primary hover:underline">
                Details <ArrowRight className="w-3 h-3 inline" />
              </Link>
            </div>
            <SkillRadar skills={skills} />
          </div>

          {/* Achievements */}
          <div className="card">
            <h2 className="font-semibold text-sm mb-3">Achievements</h2>
            {achievements.length === 0 ? (
              <div className="text-center py-4">
                <Star className="w-8 h-8 text-border mx-auto mb-2" />
                <p className="text-xs text-muted">Complete interviews to earn badges!</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {achievements.slice(0, 8).map((a) => (
                  <span key={a.badge_name} className="badge badge-warning">
                    {a.badge_name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
