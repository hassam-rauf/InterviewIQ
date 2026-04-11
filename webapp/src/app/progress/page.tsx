"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import SkillRadar from "@/components/SkillRadar";
import type { Progress, SkillScore, Interview, Achievement } from "@/lib/types";
import {
  BarChart3,
  MessageSquare,
  TrendingUp,
  Flame,
  Trophy,
  Star,
  ArrowRight,
} from "lucide-react";

export default function ProgressPage() {
  const router = useRouter();
  const [progress, setProgress] = useState<Progress | null>(null);
  const [skills, setSkills] = useState<SkillScore[]>([]);
  const [history, setHistory] = useState<Interview[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const uid = getUserId()!;
    api.getProgress(uid).then(setProgress).catch(() => {});
    api.getSkillRadar(uid).then(setSkills).catch(() => {});
    api.getHistory(uid).then(setHistory).catch(() => {});
    api.getAchievements(uid).then(setAchievements).catch(() => {});
  }, [router]);

  if (!progress) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 lg:px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-primary-ghost flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-primary" />
        </div>
        <h1 className="text-xl font-bold">Your Progress</h1>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-primary-ghost flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress.completed_interviews}</p>
            <p className="text-xs text-muted">Interviews done</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-success-light flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress.average_score?.toFixed(0) ?? "--"}</p>
            <p className="text-xs text-muted">Avg score</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-danger-light flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 text-danger" />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress.current_streak}</p>
            <p className="text-xs text-muted">Day streak</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-warning-light flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" style={{ color: "#B87A00" }} />
          </div>
          <div>
            <p className="text-2xl font-bold">{progress.badges_earned}</p>
            <p className="text-xs text-muted">Badges</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        {/* Skill Radar */}
        <div className="card">
          <h2 className="font-semibold mb-4">Skill Radar</h2>
          <SkillRadar skills={skills} />
        </div>

        {/* Skill Breakdown */}
        <div className="card">
          <h2 className="font-semibold mb-4">Skill Breakdown</h2>
          {skills.length === 0 ? (
            <div className="text-center py-8">
              <Star className="w-8 h-8 text-border mx-auto mb-2" />
              <p className="text-sm text-muted">Complete interviews to build your skill profile</p>
            </div>
          ) : (
            <div className="space-y-3">
              {skills.map((s) => (
                <div key={s.skill_name} className="flex items-center gap-3">
                  <span className="text-sm w-28 truncate font-medium">{s.skill_name}</span>
                  <div className="flex-1">
                    <div className="progress-bar">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${s.score}%`,
                          background: s.score >= 75 ? "var(--success)" : s.score >= 50 ? "var(--warning)" : "var(--danger)",
                        }}
                      />
                    </div>
                  </div>
                  <span className={`text-sm font-bold w-10 text-right ${
                    s.score >= 75 ? "text-success" : s.score >= 50 ? "text-warning" : "text-danger"
                  }`}>
                    {s.score}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Achievements */}
      <div className="card mb-8">
        <h2 className="font-semibold mb-4">Achievements</h2>
        {achievements.length === 0 ? (
          <div className="text-center py-6">
            <Star className="w-8 h-8 text-border mx-auto mb-2" />
            <p className="text-sm text-muted">Complete interviews to earn badges</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {achievements.map((a) => (
              <span key={a.badge_name} className="badge badge-warning text-sm py-1.5 px-3">
                {a.badge_name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Interview History */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Interview History</h2>
          {history.length > 0 && (
            <span className="badge badge-muted">{history.length} interviews</span>
          )}
        </div>
        {history.length === 0 ? (
          <div className="text-center py-8">
            <MessageSquare className="w-8 h-8 text-border mx-auto mb-2" />
            <p className="text-sm text-muted mb-3">No interviews yet</p>
            <Link href="/interview" className="btn-primary btn-sm">
              Start First Interview <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-1">
            {history.map((iv) => {
              const scoreColor = (iv.score ?? 0) >= 75 ? "text-success" : (iv.score ?? 0) >= 50 ? "text-warning" : "text-danger";
              return (
                <Link
                  key={iv.id}
                  href={`/interview/${iv.id}/debrief`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-surface transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center group-hover:bg-primary-ghost transition-colors">
                      <MessageSquare className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{iv.domain}</p>
                      <p className="text-xs text-muted">
                        {iv.mode} &middot; {iv.personality} &middot;{" "}
                        {new Date(iv.started_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${scoreColor}`}>{iv.score ?? "--"}</p>
                    <p className="text-[10px] text-muted">{iv.status}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
