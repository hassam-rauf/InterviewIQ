"use client";

import { useState } from "react";
import type { Question } from "@/lib/types";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";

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
      <p className="font-medium mb-1 leading-relaxed">{question.text}</p>
      <div className="flex items-center gap-2 mb-5">
        <span className={`badge ${
          question.difficulty === "hard" ? "badge-danger" :
          question.difficulty === "medium" ? "badge-warning" : "badge-success"
        }`}>
          {question.difficulty}
        </span>
        <span className="badge badge-muted">{question.sub_skill}</span>
      </div>

      <div className="space-y-2 mb-5">
        {question.options.map((opt, i) => {
          let cls =
            "border rounded-xl p-3.5 cursor-pointer text-sm transition-all flex items-center gap-3";
          if (revealed) {
            if (i === question.correct_answer)
              cls += " border-success bg-success-light";
            else if (i === selected)
              cls += " border-danger bg-danger-light";
            else cls += " border-border opacity-50";
          } else if (i === selected) {
            cls += " border-primary bg-primary-ghost shadow-sm";
          } else {
            cls += " border-border hover:border-primary-light hover:bg-surface";
          }
          return (
            <div
              key={i}
              className={cls}
              onClick={() => !revealed && setSelected(i)}
            >
              <span className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{opt}</span>
              {revealed && i === question.correct_answer && (
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
              )}
              {revealed && i === selected && i !== question.correct_answer && (
                <XCircle className="w-4 h-4 text-danger shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {!revealed ? (
        <button
          onClick={submit}
          disabled={selected === null}
          className="btn-primary w-full"
        >
          Submit Answer
        </button>
      ) : (
        <div className={`p-4 rounded-xl text-sm ${
          selected === question.correct_answer ? "bg-success-light" : "bg-danger-light"
        }`}>
          <div className="flex items-center gap-2 mb-1.5">
            {selected === question.correct_answer ? (
              <CheckCircle2 className="w-4 h-4 text-success" />
            ) : (
              <XCircle className="w-4 h-4 text-danger" />
            )}
            <span className="font-semibold">
              {selected === question.correct_answer ? "Correct!" : "Incorrect"}
            </span>
          </div>
          <div className="flex items-start gap-2 mt-2">
            <Lightbulb className="w-3.5 h-3.5 text-muted mt-0.5 shrink-0" />
            <p className="text-muted">{question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
