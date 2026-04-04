"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import QuizCard from "@/components/QuizCard";
import type { Question } from "@/lib/types";

export default function QuizPage() {
  const { id } = useParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.getQuestions(id as string).then(setQuestions).catch(() => {});
  }, [id, router]);

  const onAnswer = (correct: boolean) => {
    if (correct) setScore(score + 1);
    setTimeout(() => {
      if (current + 1 >= questions.length) setDone(true);
      else setCurrent(current + 1);
    }, 1500);
  };

  if (questions.length === 0) return <div className="p-8 text-center text-muted">Loading quiz...</div>;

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

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Quiz</h1>
        <span className="text-sm text-muted">{current + 1}/{questions.length}</span>
      </div>
      <QuizCard question={questions[current]} onAnswer={onAnswer} />
    </div>
  );
}
