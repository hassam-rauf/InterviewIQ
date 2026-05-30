"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import {
  Sparkles,
  BookOpen,
  ArrowLeft,
  MessageSquare,
  CheckCircle2,
  X,
  Loader2,
} from "lucide-react";

interface AIConcept {
  id: string;
  title: string;
  explanation: string;
  code_example: string;
  interview_relevance: string;
  difficulty: string;
}

interface AIQuestion {
  id: string;
  text: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  difficulty: string;
}

export default function AIDomainDetailPage() {
  const { name } = useParams();
  const router = useRouter();
  const domainName = decodeURIComponent(name as string);

  const [concepts, setConcepts] = useState<AIConcept[]>([]);
  const [questions, setQuestions] = useState<AIQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cached, setCached] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Quiz state
  const [quizMode, setQuizMode] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }

    setLoading(true);
    setError(null);
    api.getAIDomainContent(domainName)
      .then((res) => {
        setConcepts(res.concepts);
        setQuestions(res.questions);
        setCached(res.cached);
      })
      .catch((err: any) => {
        setError(err.message || "Failed to generate content");
      })
      .finally(() => setLoading(false));
  }, [domainName, router]);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[currentQ].correct_answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQ + 1 >= questions.length) {
      setQuizDone(true);
    } else {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setQuizDone(false);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Loader2 className="w-7 h-7 text-primary animate-spin" />
        </div>
        <div className="text-center">
          <h2 className="font-semibold text-lg mb-1">Generating content for {domainName}</h2>
          <p className="text-sm text-muted">
            AI is creating concepts and quiz questions. This takes a few seconds on first visit...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-14 h-14 rounded-2xl bg-danger/10 flex items-center justify-center">
          <X className="w-7 h-7 text-danger" />
        </div>
        <div className="text-center">
          <h2 className="font-semibold text-lg mb-1">Failed to generate content</h2>
          <p className="text-sm text-muted mb-4">{error}</p>
          <button className="btn-primary" onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Quiz mode
  if (quizMode && questions.length > 0) {
    if (quizDone) {
      return (
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <span className="text-5xl block mb-4">&#127881;</span>
          <h1 className="text-2xl font-bold mb-2">Quiz Complete!</h1>
          <p className="text-muted mb-1">
            {domainName}
          </p>
          <p className="text-lg font-semibold mb-6">
            Score: {score}/{questions.length}
          </p>
          <div className="flex gap-3 justify-center">
            <button className="btn-outline" onClick={() => { setQuizMode(false); resetQuiz(); }}>
              Back to Concepts
            </button>
            <button className="btn-primary" onClick={resetQuiz}>
              Retry Quiz
            </button>
          </div>
        </div>
      );
    }

    const q = questions[currentQ];
    return (
      <div className="mx-auto max-w-lg px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <button className="text-sm text-muted hover:text-primary" onClick={() => { setQuizMode(false); resetQuiz(); }}>
            <ArrowLeft className="w-4 h-4 inline mr-1" />
            Back to Concepts
          </button>
          <span className="text-sm text-muted">{currentQ + 1}/{questions.length}</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <h1 className="text-xl font-bold">Quiz: {domainName}</h1>
          <span className="badge bg-primary/10 text-primary text-xs">{q.difficulty}</span>
        </div>

        <div className="card mb-4">
          <p className="font-medium mb-4">{q.text}</p>
          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              let optClass = "card p-3 cursor-pointer transition-all text-sm";
              if (answered) {
                if (idx === q.correct_answer) {
                  optClass += " border-success bg-success/10";
                } else if (idx === selected) {
                  optClass += " border-danger bg-danger/10";
                } else {
                  optClass += " opacity-50";
                }
              } else if (idx === selected) {
                optClass += " border-primary bg-primary/10";
              } else {
                optClass += " hover:border-muted-light";
              }
              return (
                <button key={idx} className={optClass} onClick={() => handleAnswer(idx)}>
                  <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                  {answered && idx === q.correct_answer && (
                    <CheckCircle2 className="w-4 h-4 text-success inline ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm">
                <span className="font-medium">
                  {selected === q.correct_answer ? "Correct!" : "Incorrect."}
                </span>
                {" "}{q.explanation}
              </p>
            </div>
          )}
        </div>

        {answered && (
          <button className="btn-primary w-full" onClick={nextQuestion}>
            {currentQ + 1 >= questions.length ? "See Results" : "Next Question"}
          </button>
        )}
      </div>
    );
  }

  // Main: Concepts + actions
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link href="/domains" className="text-sm text-muted hover:text-primary">
          <ArrowLeft className="w-3.5 h-3.5 inline mr-1" />
          All Domains
        </Link>
        <div className="flex items-center gap-3 mt-2">
          <h1 className="text-2xl font-bold">{domainName}</h1>
          <span className="badge bg-primary/10 text-primary">
            <Sparkles className="w-3 h-3" />
            AI Generated
          </span>
        </div>
        <p className="text-muted text-sm mt-1">
          {cached
            ? "Content loaded from cache — instant access"
            : "Freshly generated by AI for this domain"}
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        {questions.length > 0 && (
          <button className="btn-primary" onClick={() => setQuizMode(true)}>
            <BookOpen className="w-4 h-4" />
            Take Quiz ({questions.length} questions)
          </button>
        )}
        <Link
          href={`/interview?domain=${encodeURIComponent(domainName)}`}
          className="btn-outline"
        >
          <MessageSquare className="w-4 h-4" />
          Start Interview
        </Link>
      </div>

      {/* Concepts */}
      {concepts.length > 0 && (
        <>
          <h2 className="font-semibold mb-3">Concepts ({concepts.length})</h2>
          <div className="space-y-3 mb-8">
            {concepts.map((c) => (
              <div key={c.id} className="card">
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                >
                  <h3 className="font-medium">{c.title}</h3>
                  <span className="badge bg-primary/10 text-primary">{c.difficulty}</span>
                </div>
                {expanded === c.id && (
                  <div className="mt-3 pt-3 border-t border-border text-sm space-y-3">
                    <p className="whitespace-pre-line">{c.explanation}</p>
                    {c.code_example && (
                      <pre className="bg-surface p-3 rounded-lg text-xs overflow-x-auto font-mono">
                        {c.code_example}
                      </pre>
                    )}
                    <p className="text-xs text-muted">
                      <strong>Interview relevance:</strong> {c.interview_relevance}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Bottom CTA */}
      <div className="card bg-primary-ghost border-primary/20 p-5 text-center">
        <Sparkles className="w-5 h-5 text-primary mx-auto mb-2" />
        <h3 className="font-semibold mb-1">Ready to practice?</h3>
        <p className="text-sm text-muted mb-4">
          Take a quiz to test your knowledge or start a mock interview with AI coaching.
        </p>
        <div className="flex gap-3 justify-center">
          {questions.length > 0 && (
            <button className="btn-primary" onClick={() => setQuizMode(true)}>
              Take Quiz
            </button>
          )}
          <Link
            href={`/interview?domain=${encodeURIComponent(domainName)}`}
            className="btn-outline"
          >
            Start Interview
          </Link>
        </div>
      </div>
    </div>
  );
}
