"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { LeaderboardEntry } from "@/lib/types";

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
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Leaderboard</h1>

      <div className="flex gap-2 mb-6">
        <button
          className={tab === "global" ? "btn-primary" : "btn-outline"}
          onClick={() => setTab("global")}
        >
          Global
        </button>
        <button
          className={tab === "weekly" ? "btn-primary" : "btn-outline"}
          onClick={() => setTab("weekly")}
        >
          Weekly
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="card text-center py-12 text-muted">
          No entries yet. Complete interviews to appear on the leaderboard!
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-surface">
              <tr>
                <th className="text-left p-3 font-semibold">Rank</th>
                <th className="text-left p-3 font-semibold">User</th>
                <th className="text-left p-3 font-semibold">Field</th>
                <th className="text-right p-3 font-semibold">Score</th>
                <th className="text-right p-3 font-semibold">Interviews</th>
                <th className="text-right p-3 font-semibold">Badges</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.rank} className="border-t border-border">
                  <td className="p-3 font-bold">
                    {e.rank <= 3 ? ["\uD83E\uDD47", "\uD83E\uDD48", "\uD83E\uDD49"][e.rank - 1] : `#${e.rank}`}
                  </td>
                  <td className="p-3">{e.display_name}</td>
                  <td className="p-3 text-muted">{e.field}</td>
                  <td className="p-3 text-right font-semibold text-primary">{e.total_score}</td>
                  <td className="p-3 text-right">{e.interviews_completed}</td>
                  <td className="p-3 text-right">{e.badges_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
