"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import QuizCard from "@/components/QuizCard";
import type { Question } from "@/lib/types";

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

  if (loading) return <div className="p-8 text-center text-muted">Loading...</div>;

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Daily Practice</h1>
        <p className="text-muted">No practice questions available today. Check back tomorrow!</p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <span className="text-5xl block mb-4">&#127881;</span>
        <h1 className="text-2xl font-bold mb-2">Practice Complete!</h1>
        <p className="text-muted mb-4">
          You scored {score}/{questions.length}
        </p>
        <button className="btn-primary" onClick={() => router.push("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Daily Practice</h1>
        <span className="text-sm text-muted">
          {current + 1}/{questions.length}
        </span>
      </div>
      <QuizCard question={questions[current]} onAnswer={onAnswer} />
    </div>
  );
}
