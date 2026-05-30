"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { LeaderboardEntry } from "@/lib/types";
import { Trophy, Medal, Crown } from "lucide-react";

export default function LeaderboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"global" | "weekly">("global");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const fetch = tab === "weekly" ? api.getWeeklyLeaderboard : api.getLeaderboard;
    fetch().then(setEntries).catch(() => setEntries([]));
  }, [tab, router]);

  return (
    <div className="mx-auto max-w-4xl px-4 lg:px-6 py-10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-warning-light flex items-center justify-center">
          <Trophy className="w-5 h-5" style={{ color: "#B87A00" }} />
        </div>
        <div>
          <h1 className="text-xl font-bold">Leaderboard</h1>
          <p className="text-sm text-muted">Top performers ranked by score</p>
        </div>
      </div>

      {/* Tab toggle */}
      <div className="flex gap-1 bg-surface rounded-lg p-1 w-fit mb-6">
        <button
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            tab === "global" ? "bg-card shadow-sm text-foreground" : "text-muted hover:text-foreground"
          }`}
          onClick={() => setTab("global")}
        >
          Global
        </button>
        <button
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            tab === "weekly" ? "bg-card shadow-sm text-foreground" : "text-muted hover:text-foreground"
          }`}
          onClick={() => setTab("weekly")}
        >
          Weekly
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="card text-center py-16">
          <Trophy className="w-12 h-12 text-border mx-auto mb-3" />
          <p className="text-muted font-medium">No entries yet</p>
          <p className="text-sm text-muted-light mt-1">
            Complete interviews to appear on the leaderboard!
          </p>
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="text-left p-4 font-semibold text-muted text-xs uppercase tracking-wider w-16">Rank</th>
                <th className="text-left p-4 font-semibold text-muted text-xs uppercase tracking-wider">User</th>
                <th className="text-left p-4 font-semibold text-muted text-xs uppercase tracking-wider">Field</th>
                <th className="text-right p-4 font-semibold text-muted text-xs uppercase tracking-wider">Score</th>
                <th className="text-right p-4 font-semibold text-muted text-xs uppercase tracking-wider hidden sm:table-cell">Interviews</th>
                <th className="text-right p-4 font-semibold text-muted text-xs uppercase tracking-wider hidden sm:table-cell">Badges</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.rank} className="border-b border-border-light hover:bg-surface/50 transition-colors">
                  <td className="p-4">
                    {e.rank === 1 ? (
                      <Crown className="w-5 h-5 text-warning" />
                    ) : e.rank === 2 ? (
                      <Medal className="w-5 h-5 text-muted-light" />
                    ) : e.rank === 3 ? (
                      <Medal className="w-5 h-5 text-accent" />
                    ) : (
                      <span className="text-muted font-medium">#{e.rank}</span>
                    )}
                  </td>
                  <td className="p-4 font-medium">{e.display_name}</td>
                  <td className="p-4 text-muted">{e.field}</td>
                  <td className="p-4 text-right">
                    <span className="font-bold text-primary">{e.total_score}</span>
                  </td>
                  <td className="p-4 text-right text-muted hidden sm:table-cell">{e.interviews_completed}</td>
                  <td className="p-4 text-right text-muted hidden sm:table-cell">{e.badges_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
