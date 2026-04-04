"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Interview } from "@/lib/types";

interface QA {
  question_number: number;
  question_text: string;
  answer_text: string;
  score?: number;
  feedback?: string;
}

function SessionContent() {
  const params = useSearchParams();
  const router = useRouter();
  const interviewId = Number(params.get("id"));

  const [interview, setInterview] = useState<Interview | null>(null);
  const [qas, setQas] = useState<QA[]>([]);
  const [currentQ, setCurrentQ] = useState(1);
  const [questionText, setQuestionText] = useState("");
  const [answerText, setAnswerText] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    if (!interviewId) return;
    api.getInterview(interviewId).then(setInterview).catch(() => {});
    api.getDifficulty(interviewId).then((d) => setDifficulty(d.difficulty)).catch(() => {});
  }, [interviewId, router]);

  // For demo: auto-generate question text based on domain
  useEffect(() => {
    if (interview && currentQ <= interview.question_count) {
      setQuestionText(
        `Question ${currentQ}: Tell me about a key concept in ${interview.domain} (${difficulty} difficulty).`
      );
    }
  }, [interview, currentQ, difficulty]);

  const submitAnswer = async () => {
    if (!answerText.trim() || !interview) return;
    setSubmitting(true);
    try {
      await api.submitAnswer(interviewId, {
        question_number: currentQ,
        question_text: questionText,
        answer_text: answerText,
        difficulty_at_time: difficulty,
      });
      setQas([...qas, { question_number: currentQ, question_text: questionText, answer_text: answerText }]);
      setAnswerText("");

      if (currentQ >= interview.question_count) {
        await api.completeInterview(interviewId);
        setDone(true);
      } else {
        setCurrentQ(currentQ + 1);
        api.getDifficulty(interviewId).then((d) => setDifficulty(d.difficulty)).catch(() => {});
      }
    } catch (err: any) {
      alert(err.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  };

  if (!interview) return <div className="p-8 text-center text-muted">Loading interview...</div>;

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <span className="text-5xl block mb-4">&#127881;</span>
        <h1 className="text-2xl font-bold mb-2">Interview Complete!</h1>
        <p className="text-muted mb-6">You answered {interview.question_count} questions.</p>
        <button
          className="btn-primary"
          onClick={() => router.push(`/interview/${interviewId}/debrief`)}
        >
          View Debrief
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-bold">{interview.domain} Interview</h1>
          <p className="text-xs text-muted">
            {interview.mode} mode &bull; {interview.personality} &bull;{" "}
            Q{currentQ}/{interview.question_count}
          </p>
        </div>
        <span
          className={`badge ${
            difficulty === "easy"
              ? "bg-success/10 text-success"
              : difficulty === "hard"
              ? "bg-danger/10 text-danger"
              : "bg-warning/10 text-warning"
          }`}
        >
          {difficulty}
        </span>
      </div>

      {/* Chat history */}
      <div className="space-y-4 mb-6">
        {qas.map((qa) => (
          <div key={qa.question_number} className="space-y-2">
            <div className="bg-primary/5 rounded-lg p-3 text-sm">
              <p className="font-medium text-primary text-xs mb-1">Interviewer</p>
              {qa.question_text}
            </div>
            <div className="bg-surface rounded-lg p-3 text-sm ml-8">
              <p className="font-medium text-xs mb-1">You</p>
              {qa.answer_text}
            </div>
          </div>
        ))}
      </div>

      {/* Current question */}
      <div className="bg-primary/5 rounded-lg p-4 mb-4">
        <p className="font-medium text-primary text-xs mb-1">Interviewer</p>
        <p className="text-sm">{questionText}</p>
      </div>

      {/* Answer input */}
      <textarea
        className="input min-h-[120px] mb-3"
        placeholder="Type your answer..."
        value={answerText}
        onChange={(e) => setAnswerText(e.target.value)}
        disabled={submitting}
      />
      <button
        className="btn-primary w-full"
        disabled={submitting || !answerText.trim()}
        onClick={submitAnswer}
      >
        {submitting ? "Submitting..." : currentQ >= interview.question_count ? "Submit & Finish" : "Submit Answer"}
      </button>
    </div>
  );
}

export default function InterviewSessionPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-muted">Loading...</div>}>
      <SessionContent />
    </Suspense>
  );
}
