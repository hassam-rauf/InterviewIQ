"use client";

import { useState } from "react";
import type { Question } from "@/lib/types";

export default function QuizCard({
  question,
  onAnswer,
}: {
  question: Question;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const submit = () => {
    if (selected === null) return;
    setRevealed(true);
    onAnswer(selected === question.correct_answer);
  };

  return (
    <div className="card">
      <p className="font-medium mb-1">{question.text}</p>
      <p className="text-xs text-muted mb-4">
        Difficulty: {question.difficulty} | Skill: {question.sub_skill}
      </p>
      <div className="space-y-2 mb-4">
        {question.options.map((opt, i) => {
          let cls = "border border-border rounded-lg p-3 cursor-pointer text-sm transition-colors";
          if (revealed) {
            if (i === question.correct_answer) cls += " border-success bg-success/10";
            else if (i === selected) cls += " border-danger bg-danger/10";
          } else if (i === selected) {
            cls += " border-primary bg-primary/5";
          } else {
            cls += " hover:border-primary/40";
          }
          return (
            <div
              key={i}
              className={cls}
              onClick={() => !revealed && setSelected(i)}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </div>
          );
        })}
      </div>
      {!revealed ? (
        <button
          onClick={submit}
          disabled={selected === null}
          className="btn-primary w-full disabled:opacity-50"
        >
          Submit Answer
        </button>
      ) : (
        <div className="text-sm p-3 bg-surface rounded-lg">
          <p className="font-semibold mb-1">
            {selected === question.correct_answer ? "Correct!" : "Incorrect"}
          </p>
          <p className="text-muted">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
