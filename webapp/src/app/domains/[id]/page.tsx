"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Domain, Concept, Tip } from "@/lib/types";

export default function DomainDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [domain, setDomain] = useState<Domain | null>(null);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [tips, setTips] = useState<Tip[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    const domainId = id as string;
    api.getDomain(domainId).then(setDomain).catch(() => {});
    api.getConcepts(domainId).then(setConcepts).catch(() => {});
    api.getTips(domainId).then(setTips).catch(() => {});
  }, [id, router]);

  if (!domain) return <div className="p-8 text-center text-muted">Loading...</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <Link href="/domains" className="text-sm text-muted hover:text-primary">&larr; All Domains</Link>
        <h1 className="text-2xl font-bold mt-2">{domain.name}</h1>
        <p className="text-muted text-sm">{domain.description}</p>
      </div>

      <div className="flex gap-3 mb-8">
        <Link href={`/domains/${id}/quiz`} className="btn-primary">
          Take Quiz ({domain.question_count} questions)
        </Link>
      </div>

      {/* Concepts */}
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

      {/* Tips */}
      {tips.length > 0 && (
        <>
          <h2 className="font-semibold mb-3">Interview Tips</h2>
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
