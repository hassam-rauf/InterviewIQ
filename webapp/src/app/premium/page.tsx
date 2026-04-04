"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserTier, isLoggedIn } from "@/lib/auth";
import type { Plan } from "@/lib/types";

export default function PremiumPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [tier, setTier] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    setTier(getUserTier());
    api.getPlans().then(setPlans).catch(() => {});
  }, [router]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-3">Upgrade Your Plan</h1>
        <p className="text-muted">
          Current tier:{" "}
          <span className="font-semibold text-primary capitalize">{tier || "free"}</span>
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {plans.map((p) => {
          const isCurrent = p.name.toLowerCase() === tier;
          return (
            <div
              key={p.name}
              className={`card text-center ${isCurrent ? "border-primary ring-2 ring-primary/20" : ""}`}
            >
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-3xl font-extrabold my-3">{p.price}</p>
              <ul className="text-sm text-muted space-y-2 mb-6 text-left">
                {p.features.map((f) => (
                  <li key={f}>&bull; {f}</li>
                ))}
              </ul>
              {isCurrent ? (
                <span className="btn-outline w-full cursor-default opacity-60">Current Plan</span>
              ) : (
                <button className="btn-primary w-full">Upgrade</button>
              )}
            </div>
          );
        })}
      </div>

      {plans.length === 0 && (
        <div className="grid gap-6 sm:grid-cols-3">
          {defaultPlans.map((p) => (
            <div key={p.name} className={`card text-center ${p.highlight ? "border-primary ring-2 ring-primary/20" : ""}`}>
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-3xl font-extrabold my-3">{p.price}</p>
              <ul className="text-sm text-muted space-y-2 mb-6 text-left">
                {p.features.map((f) => (
                  <li key={f}>&bull; {f}</li>
                ))}
              </ul>
              <button className={p.highlight ? "btn-primary w-full" : "btn-outline w-full"}>
                {p.name === "Free" ? "Current" : "Upgrade"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const defaultPlans = [
  {
    name: "Free",
    price: "$0",
    features: ["3 tech domains", "3 interviews/day", "Basic quizzes", "Progress tracking"],
    highlight: false,
  },
  {
    name: "Premium",
    price: "$9.99/mo",
    features: ["All 7 tech domains", "Unlimited interviews", "All company modes", "Full analytics"],
    highlight: true,
  },
  {
    name: "Pro",
    price: "$19.99/mo",
    features: ["Everything in Premium", "LLM-graded answers", "Adaptive learning path", "Priority support"],
    highlight: false,
  },
];
