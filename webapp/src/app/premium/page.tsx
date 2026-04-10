"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserTier, isLoggedIn } from "@/lib/auth";
import type { Plan } from "@/lib/types";
import { Sparkles, CheckCircle2, Crown } from "lucide-react";

export default function PremiumPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [tier, setTier] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    setTier(getUserTier());
    api.getPlans().then(setPlans).catch(() => {});
  }, [router]);

  const displayPlans = plans.length > 0 ? plans.map(p => ({
    ...p,
    highlight: p.name.toLowerCase() === "premium",
  })) : defaultPlans;

  return (
    <div className="mx-auto max-w-5xl px-4 lg:px-6 py-16">
      <div className="text-center mb-12">
        <div className="w-14 h-14 rounded-2xl bg-primary-ghost flex items-center justify-center mx-auto mb-4">
          <Crown className="w-7 h-7 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">Upgrade Your Plan</h1>
        <p className="text-muted">
          Current tier:{" "}
          <span className="badge badge-primary capitalize">{tier || "free"}</span>
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {displayPlans.map((p) => {
          const isCurrent = p.name.toLowerCase() === tier;
          return (
            <div
              key={p.name}
              className={`card text-center relative ${
                p.highlight ? "border-primary ring-2 ring-ring" : ""
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge badge-primary px-3 py-0.5">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Popular
                </span>
              )}
              <h3 className="font-bold text-lg mt-2">{p.name}</h3>
              <p className="text-3xl font-extrabold my-4">{p.price}</p>
              <ul className="text-sm space-y-2.5 mb-6 text-left">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
              {isCurrent ? (
                <span className="btn-outline w-full cursor-default opacity-60">
                  Current Plan
                </span>
              ) : (
                <button className={`${p.highlight ? "btn-primary" : "btn-outline"} w-full`}>
                  Upgrade
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const defaultPlans = [
  {
    name: "Free",
    price: "$0",
    features: ["3 tech domains", "3 interviews/day", "Basic quizzes", "Progress tracking", "AI coaching"],
    highlight: false,
  },
  {
    name: "Premium",
    price: "$9.99/mo",
    features: ["All 7 tech domains", "Unlimited interviews", "All company modes", "Full analytics", "Resume-based interviews"],
    highlight: true,
  },
  {
    name: "Pro",
    price: "$19.99/mo",
    features: ["Everything in Premium", "LLM-graded answers", "Adaptive learning path", "Stress Mode evaluation", "Priority support"],
    highlight: false,
  },
];
