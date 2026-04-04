"use client";

import Link from "next/link";
import type { Domain } from "@/lib/types";

const tierColors: Record<string, string> = {
  free: "bg-success/10 text-success",
  premium: "bg-warning/10 text-warning",
  pro: "bg-primary/10 text-primary",
};

export default function DomainCard({ domain }: { domain: Domain }) {
  const locked = domain.tier_required !== "free";
  return (
    <Link
      href={`/domains/${domain.id}`}
      className="card hover:border-primary/40 transition-colors relative"
    >
      {locked && (
        <span className="absolute top-3 right-3 text-lg">&#128274;</span>
      )}
      <h3 className="font-semibold text-lg mb-1">{domain.name}</h3>
      <p className="text-sm text-muted mb-3 line-clamp-2">{domain.description}</p>
      <div className="flex items-center gap-2 text-xs">
        <span className={`badge ${tierColors[domain.tier_required] || tierColors.free}`}>
          {domain.tier_required}
        </span>
        <span className="text-muted">{domain.concept_count} concepts</span>
        <span className="text-muted">{domain.question_count} questions</span>
      </div>
    </Link>
  );
}
