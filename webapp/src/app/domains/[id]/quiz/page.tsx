"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn, getUserTier } from "@/lib/auth";
import QuizCard from "@/components/QuizCard";
import type { Question } from "@/lib/types";
import { Lock, Crown, ArrowLeft } from "lucide-react";

export default function QuizPage() {
  const { id } = useParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    setLoading(true);
    api.getQuestions(id as string)
      .then((q) => {
        if (q.length === 0) {
          // No questions returned — likely premium-gated
          const tier = getUserTier();
          if (tier === "free") {
            setBlocked(true);
          }
        }
        setQuestions(q);
      })
      .catch((err) => {
        if (err.status === 403) {
          setBlocked(true);
        }
      })
      .finally(() => setLoading(false));
  }, [id, router]);

  const onAnswer = (correct: boolean) => {
    if (correct) setScore(score + 1);
    setTimeout(() => {
      if (current + 1 >= questions.length) setDone(true);
      else setCurrent(current + 1);
    }, 1500);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Premium gate
  if (blocked || (!loading && questions.length === 0)) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="w-16 h-16 rounded-full bg-warning-light flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-warning" />
          </div>
          <h1 className="text-xl font-bold mb-2">Premium Content</h1>
          <p className="text-muted text-sm mb-6">
            This quiz is only available for Premium and Pro users. Upgrade your plan to access all domains, quizzes, and advanced features.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/premium" className="btn-primary">
              <Crown className="w-4 h-4" />
              Upgrade Plan
            </Link>
            <Link href={`/domains/${id}`} className="btn-outline">
              <ArrowLeft className="w-4 h-4" />
              Back to Domain
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Quiz complete
  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <span className="text-5xl block mb-4">&#127881;</span>
        <h1 className="text-2xl font-bold mb-2">Quiz Complete!</h1>
        <p className="text-muted mb-6">Score: {score}/{questions.length}</p>
        <div className="flex gap-3 justify-center">
          <Link href={`/domains/${id}`} className="btn-outline">Back to Domain</Link>
          <button className="btn-primary" onClick={() => { setCurrent(0); setScore(0); setDone(false); }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Quiz in progress
  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Quiz</h1>
        <span className="text-sm text-muted">{current + 1}/{questions.length}</span>
      </div>
      <QuizCard key={current} question={questions[current]} onAnswer={onAnswer} />
    </div>
  );
}
