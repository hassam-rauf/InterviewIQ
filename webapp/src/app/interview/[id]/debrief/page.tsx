"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Debrief } from "@/lib/types";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  LayoutDashboard,
  Target,
  ArrowRight,
} from "lucide-react";

export default function DebriefPage() {
  const { id } = useParams();
  const router = useRouter();
  const [debrief, setDebrief] = useState<Debrief | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.getDebrief(Number(id)).then(setDebrief).catch(() => {});
  }, [id, router]);

  if (!debrief) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const scoreColor = debrief.total_score >= 75
    ? "text-success"
    : debrief.total_score >= 50
    ? "text-warning"
    : "text-danger";

  const scoreBg = debrief.total_score >= 75
    ? "bg-success-light"
    : debrief.total_score >= 50
    ? "bg-warning-light"
    : "bg-danger-light";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Header */}
      <div className="text-center mb-8">
        <div className={`w-20 h-20 rounded-full ${scoreBg} flex items-center justify-center mx-auto mb-4`}>
          <Trophy className={`w-10 h-10 ${scoreColor}`} />
        </div>
        <h1 className="text-2xl font-bold mb-1">Interview Debrief</h1>
        <p className="text-sm text-muted">
          {debrief.domain} &middot; {debrief.mode} mode &middot; {debrief.question_count} questions
        </p>
      </div>

      {/* Score card */}
      <div className="card text-center mb-8">
        <p className="text-sm text-muted mb-1">Overall Score</p>
        <p className={`text-6xl font-extrabold ${scoreColor}`}>{debrief.total_score}</p>
        <div className="progress-bar mt-4 mx-auto max-w-xs">
          <div
            className="progress-bar-fill"
            style={{ width: `${debrief.total_score}%` }}
          />
        </div>
      </div>

      {/* Strengths / Weaknesses */}
      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <h3 className="font-semibold text-sm">Strengths</h3>
          </div>
          <ul className="space-y-1.5">
            {debrief.strengths.length > 0
              ? debrief.strengths.map((s, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-success mt-2 shrink-0" />
                    {s}
                  </li>
                ))
              : <li className="text-sm text-muted">Complete more questions to identify strengths</li>}
          </ul>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-4 h-4 text-danger" />
            <h3 className="font-semibold text-sm">Areas to Improve</h3>
          </div>
          <ul className="space-y-1.5">
            {debrief.weaknesses.length > 0
              ? debrief.weaknesses.map((w, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-danger mt-2 shrink-0" />
                    {w}
                  </li>
                ))
              : <li className="text-sm text-muted">No specific weaknesses identified</li>}
          </ul>
        </div>
      </div>

      {/* Per-answer breakdown */}
      <div className="mb-8">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          Question Breakdown
        </h2>
        <div className="space-y-3">
          {debrief.per_answer.map((qa) => {
            const isExpanded = expanded === qa.question_number;
            const answerScore = qa.score ?? 0;
            const answerColor = answerScore >= 75 ? "badge-success" : answerScore >= 50 ? "badge-warning" : "badge-danger";

            return (
              <div key={qa.question_number} className="card">
                <button
                  className="w-full flex items-center justify-between"
                  onClick={() => setExpanded(isExpanded ? null : qa.question_number)}
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className={`badge ${answerColor} min-w-[48px] justify-center`}>
                      {answerScore}
                    </span>
                    <p className="font-medium text-sm">
                      Q{qa.question_number}: {qa.question_text.length > 80 ? qa.question_text.slice(0, 80) + "..." : qa.question_text}
                    </p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted shrink-0" />
                  )}
                </button>
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-border-light space-y-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">Your Answer</p>
                      <p className="text-foreground bg-surface rounded-lg p-3">{qa.answer_text || "No answer recorded"}</p>
                    </div>
                    {qa.feedback && typeof qa.feedback === "object" && (
                      <>
                        {(qa.feedback as any).strengths?.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-success mb-1">What you did well</p>
                            <ul className="space-y-0.5 ml-4">
                              {((qa.feedback as any).strengths as string[]).map((s, j) => (
                                <li key={j} className="text-muted">{s}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {(qa.feedback as any).improvements?.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-danger mb-1">Missing</p>
                            <ul className="space-y-0.5 ml-4">
                              {((qa.feedback as any).improvements as string[]).map((s, j) => (
                                <li key={j} className="text-muted">{s}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {(qa.feedback as any).ideal_answer && (
                          <div>
                            <div className="flex items-center gap-1.5 mb-1">
                              <Lightbulb className="w-3.5 h-3.5 text-primary" />
                              <p className="text-xs font-semibold text-primary">Ideal Answer</p>
                            </div>
                            <p className="text-muted bg-primary-ghost rounded-lg p-3">
                              {(qa.feedback as any).ideal_answer}
                            </p>
                          </div>
                        )}
                      </>
                    )}
                    {qa.sub_skill && (
                      <div>
                        <span className="badge badge-muted">{qa.sub_skill}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      {debrief.recommendations.length > 0 && (
        <div className="card mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-primary" />
            <h3 className="font-semibold text-sm">Recommendations</h3>
          </div>
          <ul className="space-y-2">
            {debrief.recommendations.map((r, i) => (
              <li key={i} className="text-sm flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        <Link href="/dashboard" className="btn-outline flex-1 text-center">
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Link>
        <Link href="/interview" className="btn-primary flex-1 text-center">
          <MessageSquare className="w-4 h-4" />
          New Interview
        </Link>
      </div>
    </div>
  );
}
