"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import QuizCard from "@/components/QuizCard";
import type { Question } from "@/lib/types";
import { Zap, Trophy, ArrowRight, LayoutDashboard, Crown, Sparkles } from "lucide-react";

export default function PracticePage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const uid = getUserId()!;
    api.getDailyPractice(uid)
      .then((res) => setQuestions(res.questions || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  const onAnswer = (correct: boolean) => {
    if (correct) setScore(score + 1);
    setTimeout(() => {
      if (current + 1 >= questions.length) {
        setDone(true);
      } else {
        setCurrent(current + 1);
      }
    }, 1500);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-primary-ghost flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-xl font-bold mb-2">Daily Practice</h1>
          <p className="text-muted text-sm mb-6">
            No practice questions available today. Check back tomorrow!
          </p>
          <Link href="/dashboard" className="btn-outline">
            <LayoutDashboard className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (done) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            percentage >= 70 ? "bg-success-light" : percentage >= 40 ? "bg-warning-light" : "bg-danger-light"
          }`}>
            <Trophy className={`w-10 h-10 ${
              percentage >= 70 ? "text-success" : percentage >= 40 ? "text-warning" : "text-danger"
            }`} />
          </div>
          <h1 className="text-2xl font-bold mb-2">Practice Complete!</h1>
          <p className="text-4xl font-extrabold text-primary mb-1">
            {score}/{questions.length}
          </p>
          <p className="text-muted text-sm mb-6">{percentage}% correct</p>
          <div className="flex gap-3 justify-center mb-6">
            <Link href="/dashboard" className="btn-outline">
              Dashboard
            </Link>
            <Link href="/interview" className="btn-primary">
              Start Interview <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Premium upgrade nudge */}
          <div className="card border-dashed border-primary/30 bg-primary-ghost text-left p-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Crown className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">Want more daily questions?</p>
                <p className="text-xs text-muted mt-0.5">
                  Free users get 5 questions per day. Upgrade to Premium for unlimited daily practice, all domains, and AI-powered coaching.
                </p>
                <Link
                  href="/premium"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mt-2"
                >
                  <Sparkles className="w-3 h-3" />
                  Upgrade to Premium <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary-ghost flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-lg font-bold">Daily Practice</h1>
        </div>
        <span className="badge badge-primary">
          {current + 1}/{questions.length}
        </span>
      </div>

      {/* Progress */}
      <div className="progress-bar mb-6">
        <div
          className="progress-bar-fill"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      <QuizCard key={current} question={questions[current]} onAnswer={onAnswer} />
    </div>
  );
}
