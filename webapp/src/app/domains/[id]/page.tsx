"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn, getUserTier } from "@/lib/auth";
import type { Domain, Concept, Tip } from "@/lib/types";
import { Lock, Crown, BookOpen, Lightbulb } from "lucide-react";

interface ConceptPreview {
  id: string;
  title: string;
  difficulty: string;
}

export default function DomainDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [domain, setDomain] = useState<Domain | null>(null);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [tips, setTips] = useState<Tip[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [isPremiumLocked, setIsPremiumLocked] = useState(false);
  const [previews, setPreviews] = useState<ConceptPreview[]>([]);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const domainId = id as string;

    api.getDomain(domainId).then(setDomain).catch(() => {});
    api.getTips(domainId).then(setTips).catch(() => {});

    // Try loading full concepts — if 403, load preview instead
    api.getConcepts(domainId)
      .then(setConcepts)
      .catch((err: any) => {
        if (err.status === 403) {
          setIsPremiumLocked(true);
          api.getConceptsPreview(domainId).then(setPreviews).catch(() => {});
        }
      });
  }, [id, router]);

  if (!domain) return <div className="p-8 text-center text-muted">Loading...</div>;

  const userTier = getUserTier() || "free";
  const isLocked = isPremiumLocked;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <Link href="/domains" className="text-sm text-muted hover:text-primary">&larr; All Domains</Link>
        <h1 className="text-2xl font-bold mt-2">{domain.name}</h1>
        <p className="text-muted text-sm">{domain.description}</p>
      </div>

      <div className="flex gap-3 mb-8">
        {isLocked ? (
          <Link href="/premium" className="btn-primary">
            <Crown className="w-4 h-4" />
            Upgrade to Take Quiz
          </Link>
        ) : (
          <Link href={`/domains/${id}/quiz`} className="btn-primary">
            Take Quiz ({domain.question_count} questions)
          </Link>
        )}
      </div>

      {/* Premium upgrade banner */}
      {isLocked && (
        <div className="rounded-xl border border-warning/30 bg-warning/5 p-5 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5 text-warning" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Premium Content</h3>
              <p className="text-sm text-muted mb-3">
                Unlock {previews.length} in-depth concepts with explanations, code examples, and interview tips.
                Premium members get full access to all domains.
              </p>
              <Link href="/premium" className="btn-primary text-sm py-1.5 px-4 inline-flex">
                <Crown className="w-3.5 h-3.5" />
                Upgrade to Premium
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Full concepts (unlocked) */}
      {!isLocked && (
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
                    <p>{c.explanation}</p>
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

      {/* Preview concepts (locked) */}
      {isLocked && previews.length > 0 && (
        <>
          <h2 className="font-semibold mb-3">
            Concepts ({previews.length})
            <span className="text-xs text-muted font-normal ml-2">Preview — upgrade to unlock</span>
          </h2>
          <div className="space-y-3 mb-8">
            {previews.map((p) => (
              <div key={p.id} className="card opacity-75 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-muted-light" />
                    <h3 className="font-medium">{p.title}</h3>
                  </div>
                  <span className="badge bg-primary/10 text-primary">{p.difficulty}</span>
                </div>
                <div className="mt-2 text-sm text-muted italic">
                  Full explanation, code examples, and interview tips available with Premium.
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Tips (available to all) */}
      {tips.length > 0 && (
        <>
          <h2 className="font-semibold mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-warning" />
            Interview Tips
          </h2>
          <div className="space-y-3">
            {tips.map((t) => (
              <div key={t.id} className="card">
                <h3 className="font-medium mb-1">{t.title}</h3>
                <p className="text-sm text-muted">{t.content}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
