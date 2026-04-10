"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId, isLoggedIn } from "@/lib/auth";
import type { Domain, User } from "@/lib/types";
import {
  Smile,
  Flame,
  Users,
  Code2,
  Zap,
  Building2,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Target,
  FileText,
  RefreshCw,
  CheckCircle2,
  X,
  Loader2,
  AlertCircle,
  Search,
} from "lucide-react";

// ── Field-to-domain mapping ──
// Tech fields show pre-stored domains from API
// Non-tech fields show AI-suggested topics (treated as custom domains)
const techFields = [
  "frontend development",
  "backend development",
  "full stack",
  "data science",
];

const fieldDomainMap: Record<string, { name: string; desc: string }[]> = {
  "commerce & finance": [
    { name: "Accounting", desc: "Financial statements, GAAP, auditing" },
    { name: "Financial Analysis", desc: "Valuation, ratios, forecasting" },
    { name: "Business Strategy", desc: "Market analysis, competitive advantage" },
    { name: "Economics", desc: "Micro/macro, supply & demand, policy" },
    { name: "Banking & Markets", desc: "Investment, risk, capital markets" },
  ],
  "mechanical engineering": [
    { name: "Thermodynamics", desc: "Heat transfer, energy systems, laws" },
    { name: "Fluid Mechanics", desc: "Flow dynamics, pressure, viscosity" },
    { name: "Machine Design", desc: "Stress analysis, gears, bearings" },
    { name: "Manufacturing", desc: "Processes, CNC, quality control" },
    { name: "Materials Science", desc: "Properties, alloys, composites" },
  ],
  "medicine": [
    { name: "Clinical Knowledge", desc: "Diagnosis, pathology, treatment" },
    { name: "Patient Care", desc: "Communication, ethics, bedside manner" },
    { name: "Pharmacology", desc: "Drug interactions, dosages, mechanisms" },
    { name: "Diagnostics", desc: "Lab interpretation, imaging, differentials" },
    { name: "Medical Ethics", desc: "Consent, confidentiality, dilemmas" },
  ],
  "law": [
    { name: "Constitutional Law", desc: "Rights, amendments, judicial review" },
    { name: "Contract Law", desc: "Formation, breach, remedies" },
    { name: "Criminal Law", desc: "Offenses, defenses, procedure" },
    { name: "Legal Ethics", desc: "Professional responsibility, conflicts" },
    { name: "Case Analysis", desc: "IRAC method, precedent, reasoning" },
  ],
  "data science": [
    { name: "Statistics & Probability", desc: "Distributions, hypothesis testing" },
    { name: "Machine Learning", desc: "Models, training, evaluation" },
    { name: "SQL & Databases", desc: "Queries, joins, optimization" },
    { name: "Python for Data", desc: "Pandas, NumPy, data wrangling" },
    { name: "Data Visualization", desc: "Charts, storytelling, dashboards" },
  ],
};

const personalities = [
  { value: "hr", label: "HR Interviewer", desc: "Culture fit, soft skills, behavioral", icon: Users },
  { value: "technical", label: "Technical Expert", desc: "Deep dives, follow-ups, system design", icon: Code2 },
  { value: "faang", label: "Strict FAANG", desc: "Time pressure, no hints, optimal answers", icon: Zap },
];

const modes = [
  { value: "friendly", label: "Friendly", desc: "Encouraging, gives hints when you're stuck", icon: Smile, color: "text-success", bg: "bg-success/10", border: "border-success" },
  { value: "stress", label: "Stress", desc: "Tough, interrupts weak answers, realistic pressure", icon: Flame, color: "text-danger", bg: "bg-danger/10", border: "border-danger" },
];

const companies = [
  { value: "", label: "No preference" },
  { value: "google", label: "Google" },
  { value: "amazon", label: "Amazon" },
  { value: "meta", label: "Meta" },
  { value: "startup", label: "Startup" },
];

export default function InterviewSetupPageWrapper() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <InterviewSetupPage />
    </Suspense>
  );
}

function InterviewSetupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const targetFromUrl = searchParams.get("target");
  const domainFromUrl = searchParams.get("domain");

  const [user, setUser] = useState<User | null>(null);
  const [domains, setDomains] = useState<Domain[]>([]);
  const [domain, setDomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [customDomainInput, setCustomDomainInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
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
    const uid = getUserId()!;

    api.getUser(uid).then((u) => {
      setUser(u);
      if (u.goal) setGoalType(u.goal);
      if (u.goal === "career_switch" && u.target_role) {
        setResumeBased(true);
        if (domainFromUrl) {
          setDomain("__custom");
          setCustomDomain(domainFromUrl);
        } else if (targetFromUrl) {
          setDomain("__custom");
          setCustomDomain(targetFromUrl);
        }
      } else if (domainFromUrl) {
        // Pre-fill domain from URL (e.g. from Domains page AI cards)
        setDomain("__custom");
        setCustomDomain(domainFromUrl);
      }
    }).catch(() => {});

    api.getDomains().then(setDomains).catch(() => {});
  }, [router, targetFromUrl, domainFromUrl]);

  const isCareerSwitch = user?.goal === "career_switch";
  const userField = (user?.field || "").toLowerCase();
  const isTechUser = techFields.includes(userField);

  // Get field-specific suggested domains for non-tech users
  const fieldDomains = fieldDomainMap[userField] || [];

  // Select a suggested domain (these are custom domains sent to AI)
  const selectSuggested = (name: string) => {
    setDomain("__custom");
    setCustomDomain(name);
    setShowCustomInput(false);
  };

  const [validating, setValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validationSuccess, setValidationSuccess] = useState<string | null>(null);

  const localValidate = (q: string): string | null => {
    const trimmed = q.trim();
    if (trimmed.length < 2) return "Please enter at least 2 characters";
    if (/^\d+$/.test(trimmed)) return "Please enter a valid field name, not numbers";
    if (/^[^a-zA-Z]+$/.test(trimmed)) return "Please enter a valid field name";
    if (trimmed.length > 200) return "Field name is too long";
    return null;
  };

  const confirmCustomDomain = async () => {
    const val = customDomainInput.trim();
    if (!val) return;

    setValidationError(null);
    setValidationSuccess(null);

    // Layer 1: Local pre-check
    const localErr = localValidate(val);
    if (localErr) {
      setValidationError(localErr);
      return;
    }

    // Layer 2: AI validation
    setValidating(true);
    try {
      const result = await api.validateDomain(val);
      if (result.valid && result.normalized_name) {
        setValidationSuccess(result.normalized_name);
        setDomain("__custom");
        setCustomDomain(result.normalized_name);
        setCustomDomainInput("");
        setShowCustomInput(false);
        setValidationSuccess(null);
      } else {
        setValidationError(
          result.reason || "This doesn't appear to be a valid professional or academic field."
        );
      }
    } catch {
      setValidationError("Could not validate. Please try again.");
    } finally {
      setValidating(false);
    }
  };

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

  const canStart = domain && (domain !== "__custom" || customDomain.trim());

  // Selected card style helper
  const sel = (isSelected: boolean) =>
    isSelected
      ? "border-primary bg-primary/10 ring-2 ring-primary/30 shadow-md"
      : "hover:border-muted-light hover:shadow-sm";

  // Check if a suggested domain is selected
  const isSuggestedSelected = (name: string) =>
    domain === "__custom" && customDomain === name;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">
              {isCareerSwitch ? "Career Switch Interview" : "New Interview"}
            </h1>
            <p className="text-sm text-muted">
              {isCareerSwitch && user?.target_role
                ? `Preparing you for: ${user.target_role}`
                : "Configure your AI-powered mock interview"}
            </p>
          </div>
        </div>
      </div>

      {/* Career switch info banner */}
      {isCareerSwitch && user?.target_role && (
        <div className="card border-primary/30 bg-primary/5 mb-6 flex items-center gap-3">
          <RefreshCw className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium">
              Career Switch: {user.field} <ArrowRight className="w-3 h-3 inline mx-1" /> {user.target_role}
            </p>
            <p className="text-xs text-muted">
              AI will ask questions relevant to your target role and reference your background
            </p>
          </div>
        </div>
      )}

      <div className="space-y-8">
        {/* ─── Domain selection ─── */}
        <section>
          <label className="label mb-1">
            {isCareerSwitch ? "Interview focus area" : "Choose your domain"}
          </label>
          <p className="text-xs text-muted mb-3">
            Select one topic for this session. You can practice other topics in separate interviews.
          </p>

          {/* Show selected custom domain as a tag */}
          {domain === "__custom" && customDomain && !showCustomInput && (
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/30 rounded-lg px-4 py-2 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                {customDomain}
                <button
                  onClick={() => { setDomain(""); setCustomDomain(""); }}
                  className="hover:text-danger ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
              {isCareerSwitch && user?.target_role && customDomain === user.target_role && (
                <span className="text-xs text-muted">Target Role</span>
              )}
            </div>
          )}

          {/* Target role shortcut for career switch */}
          {isCareerSwitch && user?.target_role && (
            <div className="mb-4">
              <button
                className={`card text-left p-3 transition-all relative inline-flex items-center gap-3 ${
                  isSuggestedSelected(user.target_role)
                    ? "border-primary bg-primary/10 ring-2 ring-primary/30 shadow-md"
                    : "hover:border-primary/50 border-primary/20 bg-primary/5"
                }`}
                onClick={() => selectSuggested(user.target_role!)}
              >
                {isSuggestedSelected(user.target_role) && (
                  <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                )}
                <Target className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-primary">Target Role: {user.target_role}</p>
                  <p className="text-xs text-muted">AI will interview you specifically for this role</p>
                </div>
              </button>
            </div>
          )}

          {/* ── Tech user: show pre-stored domains ── */}
          {isTechUser && (
            <>
              <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                Technical Domains
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {domains
                  .filter((d) => !["system-design", "behavioral"].includes(d.id))
                  .map((d) => (
                    <button
                      key={d.id}
                      className={`card text-left p-3 transition-all relative ${sel(domain === d.id)}`}
                      onClick={() => { setDomain(d.id); setShowCustomInput(false); }}
                    >
                      {domain === d.id && (
                        <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                      )}
                      <p className="text-sm font-medium">{d.name}</p>
                      <p className="text-xs text-muted mt-0.5">{d.concept_count} concepts</p>
                    </button>
                  ))}
                {/* System Design — tech only */}
                {domains
                  .filter((d) => d.id === "system-design")
                  .map((d) => (
                    <button
                      key={d.id}
                      className={`card text-left p-3 transition-all relative ${sel(domain === d.id)}`}
                      onClick={() => { setDomain(d.id); setShowCustomInput(false); }}
                    >
                      {domain === d.id && (
                        <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                      )}
                      <p className="text-sm font-medium">{d.name}</p>
                      <p className="text-xs text-muted mt-0.5">Scalability, architecture, trade-offs</p>
                    </button>
                  ))}
              </div>
            </>
          )}

          {/* ── Non-tech user: show field-specific suggested domains ── */}
          {!isTechUser && fieldDomains.length > 0 && (
            <>
              <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                {user?.field || "Your Field"}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {fieldDomains.map((fd) => (
                  <button
                    key={fd.name}
                    className={`card text-left p-3 transition-all relative ${sel(isSuggestedSelected(fd.name))}`}
                    onClick={() => selectSuggested(fd.name)}
                  >
                    {isSuggestedSelected(fd.name) && (
                      <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                    )}
                    <p className="text-sm font-medium">{fd.name}</p>
                    <p className="text-xs text-muted mt-0.5">{fd.desc}</p>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* ── Universal: Behavioral (works for every field) ── */}
          <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
            Universal
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {domains
              .filter((d) => d.id === "behavioral")
              .map((d) => (
                <button
                  key={d.id}
                  className={`card text-left p-3 transition-all relative ${sel(domain === d.id)}`}
                  onClick={() => { setDomain(d.id); setShowCustomInput(false); }}
                >
                  {domain === d.id && (
                    <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                  )}
                  <p className="text-sm font-medium">{d.name}</p>
                  <p className="text-xs text-muted mt-0.5">Leadership, teamwork, STAR method</p>
                </button>
              ))}
            {/* Fallback if behavioral domain not loaded yet */}
            {domains.filter((d) => d.id === "behavioral").length === 0 && (
              <button
                className={`card text-left p-3 transition-all relative ${sel(isSuggestedSelected("Behavioral"))}`}
                onClick={() => selectSuggested("Behavioral")}
              >
                {isSuggestedSelected("Behavioral") && (
                  <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                )}
                <p className="text-sm font-medium">Behavioral</p>
                <p className="text-xs text-muted mt-0.5">Leadership, teamwork, STAR method</p>
              </button>
            )}
          </div>

          {/* ── Other Domain ── */}
          <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Other</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              className={`card text-left p-3 border-dashed transition-all ${
                showCustomInput
                  ? "border-primary bg-primary/10 ring-2 ring-primary/30"
                  : "hover:border-muted-light"
              }`}
              onClick={() => {
                setShowCustomInput(true);
                setDomain("__custom");
                setCustomDomain("");
              }}
            >
              <p className="text-sm font-medium">Custom Topic</p>
              <p className="text-xs text-muted mt-0.5">Type any subject or topic</p>
            </button>
          </div>

          {/* Custom domain input with AI validation */}
          {showCustomInput && (
            <div className="mt-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    className="input w-full pr-10"
                    placeholder="e.g. Organic Chemistry, Tax Law, Nursing..."
                    value={customDomainInput}
                    onChange={(e) => {
                      setCustomDomainInput(e.target.value);
                      setValidationError(null);
                      setValidationSuccess(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        confirmCustomDomain();
                      }
                    }}
                    disabled={validating}
                    autoFocus
                  />
                  {validating && (
                    <Loader2 className="w-4 h-4 text-primary animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
                  )}
                </div>
                <button
                  className="btn-primary px-4 shrink-0"
                  disabled={!customDomainInput.trim() || validating}
                  onClick={confirmCustomDomain}
                >
                  {validating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Validating
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Set
                    </>
                  )}
                </button>
              </div>
              {validationError && (
                <div className="mt-2 flex items-center gap-2 text-sm text-danger">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
              <p className="text-xs text-muted mt-2">
                AI validates your input — only real professional or academic fields are accepted.
              </p>
            </div>
          )}
        </section>

        {/* ─── Interview mode ─── */}
        <section>
          <label className="label mb-3">Interview mode</label>
          <div className="grid grid-cols-2 gap-3">
            {modes.map((m) => {
              const Icon = m.icon;
              const isSelected = mode === m.value;
              return (
                <button
                  key={m.value}
                  className={`card p-4 text-left transition-all relative ${
                    isSelected
                      ? `${m.border} ${m.bg} ring-2 ring-current/20 shadow-md`
                      : "hover:border-muted-light hover:shadow-sm"
                  }`}
                  onClick={() => {
                    setMode(m.value);
                    setFeedback(m.value === "friendly");
                  }}
                >
                  {isSelected && (
                    <CheckCircle2 className={`w-4 h-4 absolute top-3 right-3 ${m.color}`} />
                  )}
                  <Icon className={`w-5 h-5 mb-2 ${m.color}`} />
                  <p className="text-sm font-semibold">{m.label}</p>
                  <p className="text-xs text-muted mt-0.5">{m.desc}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* ─── AI Personality ─── */}
        <section>
          <label className="label mb-3">AI interviewer personality</label>
          <div className="grid grid-cols-3 gap-2">
            {personalities.map((p) => {
              const Icon = p.icon;
              const isSelected = personality === p.value;
              return (
                <button
                  key={p.value}
                  className={`card p-3 text-center transition-all relative ${sel(isSelected)}`}
                  onClick={() => setPersonality(p.value)}
                >
                  {isSelected && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary absolute top-2 right-2" />
                  )}
                  <Icon className={`w-4 h-4 mx-auto mb-1.5 ${isSelected ? "text-primary" : "text-muted"}`} />
                  <p className={`text-sm font-medium ${isSelected ? "text-primary" : ""}`}>{p.label}</p>
                  <p className="text-[11px] text-muted mt-0.5">{p.desc}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* ─── Company style + Questions ─── */}
        <div className="grid grid-cols-2 gap-4">
          <section>
            <label className="label mb-2">
              <Building2 className="w-3.5 h-3.5 inline mr-1" />
              Company style
            </label>
            <select
              className="select"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            >
              {companies.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </section>
          <section>
            <label className="label mb-2">
              <Target className="w-3.5 h-3.5 inline mr-1" />
              Questions
            </label>
            <select
              className="select"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
            >
              {[3, 5, 7, 10].map((n) => (
                <option key={n} value={n}>{n} questions</option>
              ))}
            </select>
          </section>
        </div>

        {/* ─── Toggle options ─── */}
        <section className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <div
              className={`w-9 h-5 rounded-full transition-colors flex items-center ${
                feedback ? "bg-primary justify-end" : "bg-border justify-start"
              }`}
              onClick={() => setFeedback(!feedback)}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-sm mx-0.5 transition-all" />
            </div>
            <span className="text-sm font-medium group-hover:text-foreground text-muted">
              Real-time feedback
            </span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <div
              className={`w-9 h-5 rounded-full transition-colors flex items-center ${
                resumeBased ? "bg-primary justify-end" : "bg-border justify-start"
              }`}
              onClick={() => setResumeBased(!resumeBased)}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-sm mx-0.5 transition-all" />
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-muted" />
              <span className="text-sm font-medium group-hover:text-foreground text-muted">
                Resume-based
              </span>
            </div>
          </label>
        </section>

        {/* ─── Start button ─── */}
        <button
          className="btn-primary w-full py-3.5 text-base"
          disabled={loading || !canStart}
          onClick={start}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Setting up interview...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              {isCareerSwitch ? "Start Career Switch Interview" : "Start AI Interview"}
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Info note */}
        <p className="text-center text-xs text-muted-light">
          {isCareerSwitch
            ? `AI will interview you for ${user?.target_role || "your target role"} while referencing your background.`
            : `Your interview will be conducted by AI with real-time evaluation.${
                mode === "friendly" ? " Hints and feedback are enabled." : " No hints — just like a real interview."
              }`}
        </p>
      </div>
    </div>
  );
}
