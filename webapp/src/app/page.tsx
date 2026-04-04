import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">
          Your AI Interview Coach
        </h1>
        <p className="text-xl text-muted mb-2">Any Field. Any Level.</p>
        <p className="text-muted max-w-xl mx-auto mb-8">
          Practice with realistic mock interviews, track your skills with Skill
          Radar, and get personalized coaching — whether you&apos;re in CS,
          engineering, commerce, medicine, or any other profession.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/register" className="btn-primary text-base py-3 px-8">
            Start Free
          </Link>
          <Link href="/login" className="btn-outline text-base py-3 px-8">
            Login
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-center mb-12">
            Everything You Need to Ace Your Interview
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card">
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-sm text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold mb-10">Simple Pricing</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`card text-center ${t.highlight ? "border-primary ring-2 ring-primary/20" : ""}`}
              >
                <h3 className="font-bold text-lg">{t.name}</h3>
                <p className="text-3xl font-extrabold my-3">{t.price}</p>
                <ul className="text-sm text-muted space-y-2 mb-6">
                  {t.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={t.highlight ? "btn-primary w-full" : "btn-outline w-full"}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const features = [
  { icon: "\uD83C\uDFAF", title: "Mock Interviews", desc: "Stress & Friendly modes with AI personalities — HR, Technical, FAANG." },
  { icon: "\uD83D\uDCCA", title: "Skill Radar", desc: "Visual breakdown of your strengths and gaps across sub-skills." },
  { icon: "\uD83C\uDF0D", title: "Universal", desc: "Works for CS, engineering, commerce, medicine, law — any field." },
  { icon: "\uD83D\uDCC8", title: "Adaptive Difficulty", desc: "Questions get harder or easier based on your performance." },
  { icon: "\uD83C\uDFC6", title: "Leaderboard", desc: "Compete with peers. Global and weekly rankings." },
  { icon: "\uD83D\uDCDD", title: "Resume-Based", desc: "Upload your resume for personalized interview questions." },
];

const tiers = [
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
