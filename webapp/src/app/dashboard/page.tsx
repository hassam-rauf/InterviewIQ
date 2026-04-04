"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import SkillRadar from "@/components/SkillRadar";
import StreakCounter from "@/components/StreakCounter";
import type { User, Progress, SkillScore, Achievement } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [skills, setSkills] = useState<SkillScore[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const uid = getUserId()!;
    api.getUser(uid).then(setUser).catch(() => {});
    api.getProgress(uid).then(setProgress).catch(() => {});
    api.getSkillRadar(uid).then(setSkills).catch(() => {});
    api.getAchievements(uid).then(setAchievements).catch(() => {});
  }, [router]);

  if (!user) return <div className="p-8 text-center text-muted">Loading...</div>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Welcome back, {user.name}</h1>
        <p className="text-muted text-sm">
          {user.field || "Set your field"} &bull; {user.goal || "Set your goal"} &bull;{" "}
          {user.level || "Set your level"}
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="card">
          <StreakCounter
            current={progress?.current_streak ?? 0}
            longest={progress?.longest_streak ?? 0}
          />
        </div>
        <div className="card">
          <p className="text-sm text-muted">Interviews</p>
          <p className="text-2xl font-bold">{progress?.completed_interviews ?? 0}</p>
          <p className="text-xs text-muted">of {progress?.total_interviews ?? 0} started</p>
        </div>
        <div className="card">
          <p className="text-sm text-muted">Average Score</p>
          <p className="text-2xl font-bold">{progress?.average_score?.toFixed(0) ?? "—"}</p>
        </div>
        <div className="card">
          <p className="text-sm text-muted">Badges</p>
          <p className="text-2xl font-bold">{progress?.badges_earned ?? 0}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        {/* Skill Radar */}
        <div className="card">
          <h2 className="font-semibold mb-3">Skill Radar</h2>
          <SkillRadar skills={skills} />
        </div>

        {/* Quick actions */}
        <div className="card">
          <h2 className="font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/interview" className="btn-primary text-center">
              Start Interview
            </Link>
            <Link href="/practice" className="btn-outline text-center">
              Daily Practice
            </Link>
            <Link href="/domains" className="btn-outline text-center">
              Browse Domains
            </Link>
            <Link href="/progress" className="btn-outline text-center">
              View Progress
            </Link>
          </div>

          {/* Achievements */}
          <h3 className="font-semibold mt-6 mb-2">Recent Achievements</h3>
          {achievements.length === 0 ? (
            <p className="text-sm text-muted">Complete interviews to earn badges!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {achievements.slice(0, 6).map((a) => (
                <span key={a.badge_name} className="badge bg-warning/10 text-warning">
                  {a.badge_name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
