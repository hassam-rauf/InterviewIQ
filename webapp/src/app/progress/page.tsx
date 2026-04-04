"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import SkillRadar from "@/components/SkillRadar";
import type { Progress, SkillScore, Interview, Achievement } from "@/lib/types";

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

  if (!progress) return <div className="p-8 text-center text-muted">Loading...</div>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-8">Your Progress</h1>

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-4 mb-8">
        <div className="card text-center">
          <p className="text-3xl font-bold">{progress.completed_interviews}</p>
          <p className="text-xs text-muted">Interviews</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold">{progress.average_score?.toFixed(0) ?? "—"}</p>
          <p className="text-xs text-muted">Avg Score</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold">{progress.current_streak}</p>
          <p className="text-xs text-muted">Day Streak</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold">{progress.badges_earned}</p>
          <p className="text-xs text-muted">Badges</p>
        </div>
      </div>

      {/* Skill Radar */}
      <div className="card mb-8">
        <h2 className="font-semibold mb-3">Skill Radar</h2>
        <SkillRadar skills={skills} />
      </div>

      {/* Skill breakdown */}
      {skills.length > 0 && (
        <div className="card mb-8">
          <h2 className="font-semibold mb-3">Skill Breakdown</h2>
          <div className="space-y-2">
            {skills.map((s) => (
              <div key={s.skill_name} className="flex items-center gap-3">
                <span className="text-sm w-32 truncate">{s.skill_name}</span>
                <div className="flex-1 bg-border rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      s.score >= 75 ? "bg-success" : s.score >= 50 ? "bg-warning" : "bg-danger"
                    }`}
                    style={{ width: `${s.score}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-10 text-right">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      <div className="card mb-8">
        <h2 className="font-semibold mb-3">Achievements</h2>
        {achievements.length === 0 ? (
          <p className="text-sm text-muted">No badges earned yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {achievements.map((a) => (
              <span key={a.badge_name} className="badge bg-warning/10 text-warning text-sm py-1 px-3">
                {a.badge_name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Interview History */}
      <div className="card">
        <h2 className="font-semibold mb-3">Interview History</h2>
        {history.length === 0 ? (
          <p className="text-sm text-muted">No interviews yet.</p>
        ) : (
          <div className="space-y-2">
            {history.map((iv) => (
              <Link
                key={iv.id}
                href={`/interview/${iv.id}/debrief`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-surface transition-colors"
              >
                <div>
                  <p className="font-medium text-sm">{iv.domain}</p>
                  <p className="text-xs text-muted">
                    {iv.mode} &bull; {iv.personality} &bull; {new Date(iv.started_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{iv.score ?? "—"}</p>
                  <p className="text-xs text-muted">{iv.status}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
