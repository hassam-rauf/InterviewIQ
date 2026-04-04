"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import type { Domain } from "@/lib/types";

const personalities = [
  { value: "hr", label: "HR Interviewer", desc: "Culture fit, soft skills" },
  { value: "technical", label: "Technical Expert", desc: "Deep dives, follow-ups" },
  { value: "faang", label: "Strict FAANG", desc: "Time pressure, no hints" },
];

const modes = [
  { value: "friendly", label: "Friendly", desc: "Encouraging, gives hints" },
  { value: "stress", label: "Stress", desc: "Strict, interrupts, realistic" },
];

const goalTypes = [
  { value: "interview_prep", label: "Interview Prep" },
  { value: "exam_prep", label: "Exam Prep" },
  { value: "skill_assessment", label: "Skill Assessment" },
  { value: "career_switch", label: "Career Switch" },
];

export default function InterviewSetupPage() {
  const router = useRouter();
  const [domains, setDomains] = useState<Domain[]>([]);
  const [domain, setDomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [mode, setMode] = useState("friendly");
  const [personality, setPersonality] = useState("technical");
  const [goalType, setGoalType] = useState("interview_prep");
  const [feedback, setFeedback] = useState(true);
  const [resumeBased, setResumeBased] = useState(false);
  const [company, setCompany] = useState("");
  const [questionCount, setQuestionCount] = useState(5);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.getDomains().then(setDomains).catch(() => {});
  }, [router]);

  const start = async () => {
    setLoading(true);
    try {
      const userId = getUserId()!;
      const res = await api.createInterview({
        user_id: userId,
        domain: domain === "__custom" ? customDomain : domain,
        mode: mode as "stress" | "friendly",
        personality: personality as "hr" | "technical" | "faang",
        goal_type: goalType as any,
        feedback_enabled: feedback,
        resume_based: resumeBased,
        company: company || undefined,
        question_count: questionCount,
      });
      router.push(`/interview/session?id=${res.id}`);
    } catch (err: any) {
      alert(err.message || "Failed to create interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Interview Setup</h1>

      <div className="space-y-6">
        {/* Domain */}
        <div>
          <label className="block text-sm font-semibold mb-2">Domain</label>
          <div className="grid grid-cols-2 gap-2">
            {domains.map((d) => (
              <button
                key={d.id}
                className={`card text-left text-sm py-2 px-3 ${domain === d.id ? "border-primary bg-primary/5" : ""}`}
                onClick={() => setDomain(d.id)}
              >
                {d.name}
              </button>
            ))}
            <button
              className={`card text-left text-sm py-2 px-3 ${domain === "__custom" ? "border-primary bg-primary/5" : ""}`}
              onClick={() => setDomain("__custom")}
            >
              Other Domain...
            </button>
          </div>
          {domain === "__custom" && (
            <input
              className="input mt-2"
              placeholder="e.g. Mechanical Engineering"
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
            />
          )}
        </div>

        {/* Mode */}
        <div>
          <label className="block text-sm font-semibold mb-2">Mode</label>
          <div className="flex gap-3">
            {modes.map((m) => (
              <button
                key={m.value}
                className={`card flex-1 text-center text-sm ${mode === m.value ? "border-primary bg-primary/5" : ""}`}
                onClick={() => {
                  setMode(m.value);
                  setFeedback(m.value === "friendly");
                }}
              >
                <p className="font-medium">{m.label}</p>
                <p className="text-xs text-muted">{m.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Personality */}
        <div>
          <label className="block text-sm font-semibold mb-2">AI Personality</label>
          <div className="grid grid-cols-3 gap-2">
            {personalities.map((p) => (
              <button
                key={p.value}
                className={`card text-center text-sm ${personality === p.value ? "border-primary bg-primary/5" : ""}`}
                onClick={() => setPersonality(p.value)}
              >
                <p className="font-medium">{p.label}</p>
                <p className="text-xs text-muted">{p.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Goal */}
        <div>
          <label className="block text-sm font-semibold mb-2">Goal</label>
          <select className="input" value={goalType} onChange={(e) => setGoalType(e.target.value)}>
            {goalTypes.map((g) => (
              <option key={g.value} value={g.value}>{g.label}</option>
            ))}
          </select>
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-semibold mb-2">Company Style (optional)</label>
          <select className="input" value={company} onChange={(e) => setCompany(e.target.value)}>
            <option value="">None</option>
            <option value="google">Google</option>
            <option value="amazon">Amazon</option>
            <option value="meta">Meta</option>
            <option value="startup">Startup</option>
          </select>
        </div>

        {/* Options row */}
        <div className="flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={feedback}
              onChange={(e) => setFeedback(e.target.checked)}
            />
            Real-time feedback
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={resumeBased}
              onChange={(e) => setResumeBased(e.target.checked)}
            />
            Use resume
          </label>
          <label className="flex items-center gap-2">
            Questions:
            <select
              className="input w-16 py-1"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
            >
              {[3, 5, 7, 10].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>

        <button className="btn-primary w-full py-3 text-base" disabled={loading || (!domain || (domain === "__custom" && !customDomain))} onClick={start}>
          {loading ? "Starting..." : "Start Interview"}
        </button>
      </div>
    </div>
  );
}
