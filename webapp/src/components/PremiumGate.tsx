"use client";

import Link from "next/link";

export default function PremiumGate({
  requiredTier,
}: {
  requiredTier: string;
}) {
  return (
    <div className="card text-center py-12">
      <span className="text-4xl mb-4 block">&#128274;</span>
      <h3 className="text-xl font-bold mb-2">
        {requiredTier === "pro" ? "Pro" : "Premium"} Feature
      </h3>
      <p className="text-muted mb-6">
        Upgrade to {requiredTier} to unlock this feature.
      </p>
      <Link href="/premium" className="btn-primary">
        View Plans
      </Link>
    </div>
  );
}
