"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn, getUserRole } from "@/lib/auth";

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState("domains");

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    if (getUserRole() !== "admin") { router.push("/dashboard"); return; }
  }, [router]);

  const tabs = ["domains", "concepts", "questions", "features", "analytics"];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t}
            className={tab === t ? "btn-primary capitalize" : "btn-outline capitalize"}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="card">
        {tab === "domains" && <AdminSection title="Domains" endpoint="/admin/domains" />}
        {tab === "concepts" && <AdminSection title="Concepts" endpoint="/admin/concepts" />}
        {tab === "questions" && <AdminSection title="Questions" endpoint="/admin/questions" />}
        {tab === "features" && <FeaturesSection />}
        {tab === "analytics" && <AnalyticsSection />}
      </div>
    </div>
  );
}

function AdminSection({ title, endpoint }: { title: string; endpoint: string }) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"}${endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setItems)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [endpoint]);

  if (loading) return <p className="text-muted text-sm">Loading {title}...</p>;

  return (
    <div>
      <h2 className="font-semibold mb-3">{title} ({items.length})</h2>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {items.map((item, i) => (
          <div key={item.id || i} className="flex items-center justify-between p-2 rounded-lg bg-surface text-sm">
            <span>{item.name || item.title || item.feature_name || item.text?.slice(0, 50) || JSON.stringify(item).slice(0, 60)}</span>
            <span className="text-xs text-muted">{item.id}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <div>
      <h2 className="font-semibold mb-3">Feature Flags</h2>
      <p className="text-sm text-muted">Feature flag management coming soon. Use the API directly for now.</p>
    </div>
  );
}

function AnalyticsSection() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"}/admin/analytics`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) return <p className="text-muted text-sm">Loading analytics...</p>;

  return (
    <div>
      <h2 className="font-semibold mb-3">Analytics</h2>
      <pre className="bg-surface p-4 rounded-lg text-xs overflow-auto">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
