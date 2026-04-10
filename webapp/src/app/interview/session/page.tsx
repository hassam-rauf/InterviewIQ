"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Interview } from "@/lib/types";
import {
  Send,
  Sparkles,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  Trophy,
  Target,
  Brain,
  Mic,
  MicOff,
} from "lucide-react";

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
  evaluation?: {
    score: number | null;
    strengths: string[];
    improvements: string[];
    missing_concepts: string[];
    ideal_answer: string | null;
  } | null;
  sub_skill?: string | null;
}

function SessionContent() {
  const params = useSearchParams();
  const router = useRouter();
  const interviewId = Number(params.get("id"));

  const [interview, setInterview] = useState<Interview | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [answerText, setAnswerText] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [done, setDone] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [expandedEval, setExpandedEval] = useState<number | null>(null);

  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Check for Web Speech API support
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      let finalTranscript = "";

      recognition.onresult = (event: any) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " ";
          } else {
            interim = transcript;
          }
        }
        setAnswerText((prev) => {
          // Replace only the portion after the text that existed before mic started
          const base = prev.replace(/\s*\[listening\.\.\.\]\s*$/, "");
          const spoken = (finalTranscript + interim).trim();
          if (!spoken) return base;
          return base ? `${base} ${spoken}` : spoken;
        });
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        finalTranscript = "";
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleMic = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch {
        // Already started, restart
        recognitionRef.current.stop();
        setTimeout(() => {
          recognitionRef.current.start();
          setIsListening(true);
        }, 100);
      }
    }
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, aiThinking]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 160) + "px";
    }
  }, [answerText]);

  // Initialize: load interview + get first AI question
  useEffect(() => {
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    if (!interviewId) return;

    const init = async () => {
      try {
        const iv = await api.getInterview(interviewId);
        setInterview(iv);
        setDifficulty(iv.difficulty_level);

        // Get first AI question
        setAiThinking(true);
        const response = await api.aiChat({
          interview_id: interviewId,
          conversation_history: [],
          user_answer: null,
        });

        setMessages([
          {
            role: "assistant",
            content: response.message,
            evaluation: null,
          },
        ]);
        setDifficulty(response.difficulty_assessment || iv.difficulty_level);
        setQuestionCount(1);
      } catch {
        // Fallback if AI fails
        setMessages([
          {
            role: "assistant",
            content:
              "Welcome! I'm ready to start your interview. Could you tell me a bit about your background first?",
            evaluation: null,
          },
        ]);
      } finally {
        setAiThinking(false);
      }
    };
    init();
  }, [interviewId, router]);

  const submitAnswer = async () => {
    if (!answerText.trim() || !interview || loading) return;

    const userMsg: ChatMessage = { role: "user", content: answerText };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setAnswerText("");
    setLoading(true);
    setAiThinking(true);

    try {
      // Build conversation history for the API
      const history = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await api.aiChat({
        interview_id: interviewId,
        conversation_history: history.slice(0, -1), // exclude latest user answer
        user_answer: answerText,
      });

      const aiMsg: ChatMessage = {
        role: "assistant",
        content: response.message,
        evaluation: response.evaluation,
        sub_skill: response.sub_skill,
      };

      setMessages([...updatedMessages, aiMsg]);
      setDifficulty(response.difficulty_assessment || difficulty);
      setQuestionCount((q) => q + 1);

      // Check if we should end the interview
      if (interview.question_count > 0 && questionCount >= interview.question_count) {
        await api.completeInterview(interviewId);
        setDone(true);
      }
    } catch {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting right now. Let me try that again — could you repeat your answer?",
          evaluation: null,
        },
      ]);
    } finally {
      setLoading(false);
      setAiThinking(false);
    }
  };

  const endInterview = async () => {
    if (!interview) return;
    try {
      await api.completeInterview(interviewId);
      setDone(true);
    } catch {
      setDone(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitAnswer();
    }
  };

  if (!interview)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted text-sm">Setting up your interview...</p>
        </div>
      </div>
    );

  // ── Complete screen ──
  if (done) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-success-light flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-success" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Interview Complete!</h1>
          <p className="text-muted mb-8">
            Great job! You answered {questionCount - 1} questions in your{" "}
            {interview.domain} interview.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              className="btn-primary btn-lg"
              onClick={() =>
                router.push(`/interview/${interviewId}/debrief`)
              }
            >
              View Debrief
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              className="btn-outline btn-lg"
              onClick={() => router.push("/dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Main interview UI ──
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Header bar */}
      <div className="border-b border-border bg-card px-4 py-3">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary-ghost flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-semibold">
                {interview.domain} Interview
              </h1>
              <p className="text-xs text-muted">
                {interview.mode === "stress" ? "Stress" : "Friendly"} mode
                {interview.personality && ` \u00B7 ${interview.personality}`}
                {interview.company && ` \u00B7 ${interview.company}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`badge ${
                difficulty === "easy"
                  ? "badge-success"
                  : difficulty === "hard"
                  ? "badge-danger"
                  : "badge-warning"
              }`}
            >
              <Target className="w-3 h-3 mr-1" />
              {difficulty}
            </span>
            <span className="badge badge-muted">Q{questionCount}</span>
            <button
              onClick={endInterview}
              className="btn-ghost btn-sm text-xs text-danger"
            >
              End
            </button>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.map((msg, i) => (
            <div key={i}>
              {/* Message bubble */}
              <div
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`chat-bubble ${
                    msg.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs font-semibold text-primary">
                        InterviewIQ
                      </span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>

              {/* Evaluation card (only for AI messages with evaluation) */}
              {msg.evaluation && msg.evaluation.score !== null && interview.feedback_enabled && (
                <div className="mt-2 ml-0 max-w-[85%]">
                  <button
                    onClick={() =>
                      setExpandedEval(expandedEval === i ? null : i)
                    }
                    className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors"
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        msg.evaluation.score >= 75
                          ? "bg-success"
                          : msg.evaluation.score >= 50
                          ? "bg-warning"
                          : "bg-danger"
                      }`}
                    >
                      {msg.evaluation.score}
                    </div>
                    <span>
                      {expandedEval === i
                        ? "Hide feedback"
                        : "View feedback"}
                    </span>
                    {msg.sub_skill && (
                      <span className="badge badge-muted ml-1">
                        {msg.sub_skill}
                      </span>
                    )}
                  </button>

                  {expandedEval === i && (
                    <div className="mt-2 p-4 bg-surface rounded-xl border border-border-light space-y-3 text-sm animate-in">
                      {msg.evaluation.strengths.length > 0 && (
                        <div>
                          <div className="flex items-center gap-1.5 mb-1 text-success font-medium text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Strengths
                          </div>
                          <ul className="space-y-0.5 ml-5">
                            {msg.evaluation.strengths.map((s, j) => (
                              <li key={j} className="text-muted text-xs">
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {msg.evaluation.improvements.length > 0 && (
                        <div>
                          <div className="flex items-center gap-1.5 mb-1 text-warning font-medium text-xs">
                            <XCircle className="w-3.5 h-3.5" />
                            To Improve
                          </div>
                          <ul className="space-y-0.5 ml-5">
                            {msg.evaluation.improvements.map((s, j) => (
                              <li key={j} className="text-muted text-xs">
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {msg.evaluation.ideal_answer && (
                        <div>
                          <div className="flex items-center gap-1.5 mb-1 text-primary font-medium text-xs">
                            <Lightbulb className="w-3.5 h-3.5" />
                            Ideal Answer
                          </div>
                          <p className="text-muted text-xs ml-5">
                            {msg.evaluation.ideal_answer}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* AI thinking indicator */}
          {aiThinking && (
            <div className="flex justify-start">
              <div className="chat-bubble chat-bubble-ai">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-semibold text-primary">
                    InterviewIQ
                  </span>
                </div>
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-border bg-card px-4 py-4">
        <div className="mx-auto max-w-3xl">
          {/* Listening indicator */}
          {isListening && (
            <div className="flex items-center gap-2 mb-2 px-1">
              <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
              <span className="text-xs text-danger font-medium">Listening... speak your answer</span>
            </div>
          )}
          <div className="flex gap-2 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                className={`input pr-4 resize-none min-h-[44px] max-h-[160px] ${
                  isListening ? "border-danger/50 ring-2 ring-danger/20" : ""
                }`}
                placeholder={
                  aiThinking
                    ? "Waiting for interviewer..."
                    : isListening
                    ? "Listening... speak now"
                    : "Type your answer... (Enter to send, Shift+Enter for new line)"
                }
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading || aiThinking}
                rows={1}
              />
            </div>
            {/* Mic button */}
            {speechSupported && (
              <button
                className={`h-[44px] w-[44px] p-0 flex items-center justify-center shrink-0 rounded-lg border transition-all ${
                  isListening
                    ? "bg-danger text-white border-danger shadow-md animate-pulse"
                    : "bg-card text-muted border-border hover:border-primary hover:text-primary"
                }`}
                onClick={toggleMic}
                disabled={loading || aiThinking}
                title={isListening ? "Stop listening" : "Speak your answer"}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
            {/* Send button */}
            <button
              className="btn-primary h-[44px] w-[44px] p-0 flex items-center justify-center shrink-0"
              disabled={loading || !answerText.trim() || aiThinking}
              onClick={() => {
                if (isListening && recognitionRef.current) {
                  recognitionRef.current.stop();
                  setIsListening(false);
                }
                submitAnswer();
              }}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-muted-light mt-2 text-center">
            {speechSupported
              ? "Type or use the mic to speak your answer. AI evaluates in real-time."
              : "AI-powered interview coach. Your answers are evaluated in real-time."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function InterviewSessionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SessionContent />
    </Suspense>
  );
}
