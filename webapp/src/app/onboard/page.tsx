"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId } from "@/lib/auth";

const fields = [
  "Frontend Development",
  "Backend Development",
  "Full Stack",
  "Data Science",
  "Mechanical Engineering",
  "Commerce & Finance",
  "Medicine",
  "Law",
  "Other",
];

const goals = [
  { value: "interview_prep", label: "Job Interview Prep" },
  { value: "exam_prep", label: "Exam Preparation" },
  { value: "skill_assessment", label: "Skill Assessment" },
  { value: "career_switch", label: "Career Switch" },
] as const;

const levels = [
  { value: "beginner", label: "Beginner / Student" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

export default function OnboardPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [field, setField] = useState("");
  const [customField, setCustomField] = useState("");
  const [goal, setGoal] = useState<string>("");
  const [level, setLevel] = useState<string>("");
  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(false);

  const finish = async () => {
    setLoading(true);
    try {
      await api.onboard({
        field: field === "Other" ? customField : field,
        goal: goal as any,
        level: level as any,
      });
      const uid = getUserId();
      if (resume.trim() && uid) {
        await api.uploadResume(uid, resume);
      }
      router.push("/dashboard");
    } catch {
      router.push("/dashboard");
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="flex gap-2 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-border"}`}
          />
        ))}
      </div>

      {step === 0 && (
        <div>
          <h2 className="text-xl font-bold mb-4">What&apos;s your field?</h2>
          <div className="grid grid-cols-2 gap-3">
            {fields.map((f) => (
              <button
                key={f}
                className={`card text-left text-sm font-medium ${field === f ? "border-primary bg-primary/5" : ""}`}
                onClick={() => { setField(f); if (f !== "Other") setStep(1); }}
              >
                {f}
              </button>
            ))}
          </div>
          {field === "Other" && (
            <div className="mt-4">
              <input
                className="input"
                placeholder="Enter your field..."
                value={customField}
                onChange={(e) => setCustomField(e.target.value)}
              />
              <button
                className="btn-primary w-full mt-3"
                disabled={!customField.trim()}
                onClick={() => setStep(1)}
              >
                Continue
              </button>
            </div>
          )}
        </div>
      )}

      {step === 1 && (
        <div>
          <h2 className="text-xl font-bold mb-4">What&apos;s your goal?</h2>
          <div className="space-y-3">
            {goals.map((g) => (
              <button
                key={g.value}
                className={`card w-full text-left text-sm font-medium ${goal === g.value ? "border-primary bg-primary/5" : ""}`}
                onClick={() => { setGoal(g.value); setStep(2); }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Your experience level?</h2>
          <div className="space-y-3">
            {levels.map((l) => (
              <button
                key={l.value}
                className={`card w-full text-left text-sm font-medium ${level === l.value ? "border-primary bg-primary/5" : ""}`}
                onClick={() => { setLevel(l.value); setStep(3); }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="text-xl font-bold mb-4">
            Paste your resume (optional)
          </h2>
          <textarea
            className="input min-h-[160px]"
            placeholder="Paste resume text here for personalized interviews..."
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />
          <div className="flex gap-3 mt-4">
            <button className="btn-outline flex-1" onClick={finish}>
              Skip
            </button>
            <button
              className="btn-primary flex-1"
              disabled={loading}
              onClick={finish}
            >
              {loading ? "Saving..." : "Finish"}
            </button>
          </div>
        </div>
      )}

      {step > 0 && step < 3 && (
        <button
          className="text-sm text-muted hover:text-foreground mt-6"
          onClick={() => setStep(step - 1)}
        >
          &larr; Back
        </button>
      )}
    </div>
  );
}
