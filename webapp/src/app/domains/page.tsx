"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import DomainCard from "@/components/DomainCard";
import type { Domain } from "@/lib/types";
import {
  BookOpen,
  Sparkles,
  Cpu,
  Briefcase,
  ArrowRight,
  Stethoscope,
  Scale,
  TrendingUp,
  Wrench,
  GraduationCap,
  Palette,
  FlaskConical,
  Globe,
  Server,
  Brain,
  Shield,
  Smartphone,
  Database,
  GitBranch,
  Terminal,
  BarChart3,
  Cloud,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

// ── AI-Powered Tech Domains ──
const aiTechDomains = [
  { name: "Python", desc: "Data types, OOP, decorators, generators", icon: Terminal },
  { name: "Java", desc: "JVM, multithreading, Spring Boot, design patterns", icon: Cpu },
  { name: "Data Structures & Algorithms", desc: "Arrays, trees, graphs, DP, sorting", icon: GitBranch },
  { name: "SQL & Databases", desc: "Queries, joins, indexing, normalization", icon: Database },
  { name: "Node.js", desc: "Event loop, Express, async patterns, streams", icon: Server },
  { name: "DevOps & CI/CD", desc: "Docker, Kubernetes, pipelines, monitoring", icon: Cloud },
  { name: "Machine Learning", desc: "Models, training, evaluation, neural networks", icon: Brain },
  { name: "Cybersecurity", desc: "OWASP, encryption, pen testing, network security", icon: Shield },
  { name: "Mobile Development", desc: "React Native, Flutter, Swift, Kotlin", icon: Smartphone },
  { name: "Data Science", desc: "Pandas, statistics, visualization, analysis", icon: BarChart3 },
  { name: "C++ & Systems", desc: "Memory management, pointers, STL, concurrency", icon: Cpu },
  { name: "Cloud & AWS", desc: "EC2, S3, Lambda, architecture, IAM", icon: Cloud },
];

// ── AI-Powered Non-Tech Domains ──
const aiNonTechDomains = [
  { name: "Mechanical Engineering", desc: "Thermodynamics, fluid mechanics, machine design", icon: Wrench },
  { name: "Electrical Engineering", desc: "Circuits, signals, power systems, electronics", icon: FlaskConical },
  { name: "Civil Engineering", desc: "Structures, materials, surveying, geotechnical", icon: Globe },
  { name: "Commerce & Finance", desc: "Accounting, financial analysis, economics, banking", icon: TrendingUp },
  { name: "Medicine", desc: "Clinical knowledge, pharmacology, diagnostics, ethics", icon: Stethoscope },
  { name: "Law", desc: "Constitutional, contract, criminal law, case analysis", icon: Scale },
  { name: "Business & MBA", desc: "Strategy, marketing, operations, leadership", icon: Briefcase },
  { name: "Education", desc: "Pedagogy, curriculum design, classroom management", icon: GraduationCap },
  { name: "Design & UX", desc: "UI principles, user research, accessibility, prototyping", icon: Palette },
  { name: "Chemistry", desc: "Organic, inorganic, analytical, biochemistry", icon: FlaskConical },
  { name: "Physics", desc: "Mechanics, electromagnetism, quantum, thermodynamics", icon: Globe },
  { name: "Psychology", desc: "Cognitive, behavioral, clinical, research methods", icon: Brain },
];

function DomainSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [validating, setValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Local pre-check
  const localValidate = (q: string): string | null => {
    const trimmed = q.trim();
    if (trimmed.length < 2) return "Please enter at least 2 characters";
    if (/^\d+$/.test(trimmed)) return "Please enter a valid field name, not numbers";
    if (/^[^a-zA-Z]+$/.test(trimmed)) return "Please enter a valid field name";
    if (trimmed.length > 200) return "Field name is too long";
    return null;
  };

  const handleSearch = async () => {
    setError(null);
    setSuccess(null);

    // Layer 1: Local pre-check
    const localErr = localValidate(query);
    if (localErr) {
      setError(localErr);
      return;
    }

    // Layer 2: AI validation
    setValidating(true);
    try {
      const result = await api.validateDomain(query.trim());
      if (result.valid && result.normalized_name) {
        setSuccess(result.normalized_name);
        // Short delay to show the success state, then redirect
        setTimeout(() => {
          router.push(`/domains/ai/${encodeURIComponent(result.normalized_name!)}`);
        }, 600);
      } else {
        setError(result.reason || "This doesn't appear to be a valid professional or academic field. Please try again.");
      }
    } catch {
      setError("Could not validate. Please try again.");
    } finally {
      setValidating(false);
    }
  };

  return (
    <div className="card border-2 p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Search className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">Search Any Field</h3>
          <p className="text-sm text-muted">
            Can&apos;t find your domain? Search for any professional or academic field.
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <div className="relative flex-1">
          <input
            className="input w-full pr-10"
            placeholder="e.g. Organic Chemistry, Forensic Accounting, Marine Biology..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setError(null);
              setSuccess(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
              }
            }}
            disabled={validating || !!success}
          />
          {validating && (
            <Loader2 className="w-4 h-4 text-primary animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
          )}
          {success && (
            <CheckCircle2 className="w-4 h-4 text-success absolute right-3 top-1/2 -translate-y-1/2" />
          )}
        </div>
        <button
          className="btn-primary px-5 shrink-0"
          disabled={!query.trim() || validating || !!success}
          onClick={handleSearch}
        >
          {validating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Validating
            </>
          ) : success ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Found!
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Explore
            </>
          )}
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-3 flex items-center gap-2 text-sm text-danger">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Success message */}
      {success && (
        <div className="mt-3 flex items-center gap-2 text-sm text-success">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Found: <strong>{success}</strong> — redirecting...</span>
        </div>
      )}

      <p className="text-xs text-muted mt-3">
        AI validates your input and generates concepts + quiz for any legitimate field.
      </p>
    </div>
  );
}

export default function DomainsPage() {
  const router = useRouter();
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    setLoading(true);
    api.getDomains()
      .then(setDomains)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <div className="mx-auto max-w-6xl px-4 lg:px-6 py-10">
      {/* Page header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary-ghost flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Domains</h1>
          <p className="text-sm text-muted">
            Interview prep for any field — pre-stored content or AI-powered coaching
          </p>
        </div>
      </div>

      {/* ── Section 1: Pre-stored Tech Domains ── */}
      <div className="mt-8 mb-10">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="w-4 h-4 text-primary" />
          <h2 className="text-lg font-semibold">Pre-stored Domains</h2>
        </div>
        <p className="text-sm text-muted mb-4">
          In-depth content with concepts, MCQ quizzes, and interview tips
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-muted/20" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted/20 rounded w-2/3" />
                      <div className="h-3 bg-muted/20 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="h-2 bg-muted/20 rounded w-full mt-2" />
                </div>
              ))
            : domains.map((d) => (
                <DomainCard key={d.id} domain={d} />
              ))}
        </div>
      </div>

      {/* ── Section 2: AI-Powered Domains ── */}
      <div className="mb-4">
        <div className="bg-primary-ghost rounded-xl p-4 flex items-center gap-3 mb-8">
          <Sparkles className="w-5 h-5 text-primary shrink-0" />
          <p className="text-sm">
            <span className="font-medium">AI-Powered Coaching</span> — No pre-stored content needed. Our AI generates questions, evaluates answers, and coaches you in real-time for any domain below.
          </p>
        </div>

        {/* ── AI Tech Domains ── */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="w-4 h-4 text-primary" />
            <h2 className="text-lg font-semibold">More Tech Domains</h2>
          </div>
          <p className="text-sm text-muted mb-4">
            AI-powered interview coaching for additional technical fields
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aiTechDomains.map((d) => {
              const Icon = d.icon;
              return (
                <Link
                  key={d.name}
                  href={`/domains/ai/${encodeURIComponent(d.name)}`}
                  className="card hover:shadow-md hover:border-primary-light transition-all group flex items-start gap-3 p-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-ghost flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold group-hover:text-primary transition-colors truncate">
                        {d.name}
                      </h3>
                      <ArrowRight className="w-3 h-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                    <p className="text-xs text-muted mt-0.5 line-clamp-1">{d.desc}</p>
                  </div>
                  <span className="badge bg-primary/10 text-primary text-[10px] shrink-0">AI</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ── AI Non-Tech Domains ── */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Briefcase className="w-4 h-4 text-primary" />
            <h2 className="text-lg font-semibold">Non-Tech & Professional Fields</h2>
          </div>
          <p className="text-sm text-muted mb-4">
            AI coaching for any profession — engineering, medicine, law, business, and more
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aiNonTechDomains.map((d) => {
              const Icon = d.icon;
              return (
                <Link
                  key={d.name}
                  href={`/domains/ai/${encodeURIComponent(d.name)}`}
                  className="card hover:shadow-md hover:border-primary-light transition-all group flex items-start gap-3 p-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-ghost flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold group-hover:text-primary transition-colors truncate">
                        {d.name}
                      </h3>
                      <ArrowRight className="w-3 h-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                    <p className="text-xs text-muted mt-0.5 line-clamp-1">{d.desc}</p>
                  </div>
                  <span className="badge bg-primary/10 text-primary text-[10px] shrink-0">AI</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ── Search Any Field ── */}
        <DomainSearch />
      </div>
    </div>
  );
}
