"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import DomainCard from "@/components/DomainCard";
import type { Domain } from "@/lib/types";

export default function DomainsPage() {
  const router = useRouter();
  const [domains, setDomains] = useState<Domain[]>([]);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.getDomains().then(setDomains).catch(() => {});
  }, [router]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Tech Domains</h1>
      <p className="text-muted text-sm mb-8">
        Pre-stored interview content for 7 tech domains. Non-tech domains work via AI coaching.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {domains.map((d) => (
          <DomainCard key={d.id} domain={d} />
        ))}
      </div>
    </div>
  );
}
