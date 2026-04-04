"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Debrief } from "@/lib/types";

export default function DebriefPage() {
  const { id } = useParams();
  const router = useRouter();
  const [debrief, setDebrief] = useState<Debrief | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.getDebrief(Number(id)).then(setDebrief).catch(() => {});
  }, [id, router]);

  if (!debrief) return <div className="p-8 text-center text-muted">Loading debrief...</div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-2">Interview Debrief</h1>
      <p className="text-muted text-sm mb-6">
        {debrief.domain} &bull; {debrief.mode} mode &bull; {debrief.question_count} questions
      </p>

      {/* Score */}
      <div className="card text-center mb-6">
        <p className="text-sm text-muted">Overall Score</p>
        <p className="text-5xl font-extrabold text-primary">{debrief.total_score}</p>
      </div>

      {/* Strengths / Weaknesses */}
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div className="card">
          <h3 className="font-semibold text-success mb-2">Strengths</h3>
          <ul className="text-sm space-y-1">
            {debrief.strengths.length > 0
              ? debrief.strengths.map((s, i) => <li key={i}>&bull; {s}</li>)
              : <li className="text-muted">None identified yet</li>}
          </ul>
        </div>
        <div className="card">
          <h3 className="font-semibold text-danger mb-2">Areas to Improve</h3>
          <ul className="text-sm space-y-1">
            {debrief.weaknesses.length > 0
              ? debrief.weaknesses.map((w, i) => <li key={i}>&bull; {w}</li>)
              : <li className="text-muted">None identified yet</li>}
          </ul>
        </div>
      </div>

      {/* Per-answer breakdown */}
      <h2 className="font-semibold mb-3">Question Breakdown</h2>
      <div className="space-y-3 mb-8">
        {debrief.per_answer.map((qa) => (
          <div key={qa.question_number} className="card">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setExpanded(expanded === qa.question_number ? null : qa.question_number)}
            >
              <p className="font-medium text-sm">
                Q{qa.question_number}: {qa.question_text.slice(0, 60)}...
              </p>
              <span className="badge bg-primary/10 text-primary">{qa.score}/100</span>
            </div>
            {expanded === qa.question_number && (
              <div className="mt-3 pt-3 border-t border-border text-sm space-y-2">
                <div>
                  <p className="font-medium text-xs text-muted">Your Answer</p>
                  <p>{qa.answer_text}</p>
                </div>
                <div>
                  <p className="font-medium text-xs text-muted">Sub-Skill</p>
                  <p>{qa.sub_skill || "General"}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Recommendations */}
      {debrief.recommendations.length > 0 && (
        <div className="card mb-6">
          <h3 className="font-semibold mb-2">Recommendations</h3>
          <ul className="text-sm space-y-1">
            {debrief.recommendations.map((r, i) => (
              <li key={i}>&bull; {r}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-3">
        <Link href="/dashboard" className="btn-outline flex-1 text-center">
          Dashboard
        </Link>
        <Link href="/interview" className="btn-primary flex-1 text-center">
          New Interview
        </Link>
      </div>
    </div>
  );
}
