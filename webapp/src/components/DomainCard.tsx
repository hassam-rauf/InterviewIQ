"use client";

import Link from "next/link";
import type { Domain } from "@/lib/types";
import { Lock, BookOpen, Crown } from "lucide-react";

export default function DomainCard({ domain }: { domain: Domain }) {
  const locked = domain.tier_required !== "free";
  return (
    <Link
      href={`/domains/${domain.id}`}
      className="card hover:shadow-md hover:border-primary-light transition-all relative group"
    >
      {locked && (
        <div className="absolute top-3 right-3 flex items-center gap-1 text-warning">
          <Lock className="w-3.5 h-3.5" />
        </div>
      )}
      <div className="w-9 h-9 rounded-lg bg-primary-ghost flex items-center justify-center mb-3">
        <BookOpen className="w-4 h-4 text-primary" />
      </div>
      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
        {domain.name}
      </h3>
      <p className="text-sm text-muted mb-3 line-clamp-2">{domain.description}</p>
      <div className="flex items-center gap-2 text-xs">
        <span className={`badge ${
          domain.tier_required === "free" ? "badge-success" :
          domain.tier_required === "premium" ? "badge-warning" : "badge-primary"
        }`}>
          {locked && <Crown className="w-3 h-3" />}
          {domain.tier_required}
        </span>
        <span className="text-muted">{domain.concept_count} concepts</span>
        <span className="text-muted">{domain.question_count} questions</span>
      </div>
    </Link>
  );
}
