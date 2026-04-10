import Link from "next/link";
import {
  MessageSquare,
  BarChart3,
  Globe,
  TrendingUp,
  Trophy,
  FileText,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Brain,
  Zap,
  Shield,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-ghost via-background to-background" />
        <div className="absolute top-20 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-40 w-96 h-96 rounded-full bg-secondary/5 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-4 py-24 lg:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-ghost text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Interview Coaching
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Your AI Interview Coach
            <br />
            <span className="text-gradient">Any Field. Any Level.</span>
          </h1>

          <p className="text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            Practice with realistic mock interviews powered by AI. Get real-time
            feedback, track your skills with Skill Radar, and receive personalized
            coaching — whether you&apos;re in tech, engineering, commerce, medicine,
            or any profession.
          </p>

          <div className="flex items-center justify-center gap-4 mb-12">
            <Link href="/register" className="btn-primary btn-lg text-base">
              <Zap className="w-4 h-4" />
              Start Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/login" className="btn-outline btn-lg text-base">
              Log in
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-6 text-xs text-muted">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" /> No credit card required
            </span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-primary" /> Works for 100+ fields
            </span>
            <span className="flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 text-secondary" /> AI-powered evaluation
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Everything You Need to Ace Your Interview
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              From mock interviews to skill tracking, InterviewIQ gives you a
              complete preparation platform.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-semibold mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">How It Works</h2>
          <p className="text-muted">Three steps to interview confidence.</p>
        </div>
        <div className="mx-auto max-w-4xl grid gap-8 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold mx-auto mb-4">
                {i + 1}
              </div>
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-sm text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-surface py-20 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Simple Pricing</h2>
          <p className="text-muted mb-10">Start free. Upgrade when you&apos;re ready.</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`card text-center ${
                  t.highlight ? "border-primary ring-2 ring-ring relative" : ""
                }`}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge badge-primary px-3 py-0.5">
                    Popular
                  </span>
                )}
                <h3 className="font-bold text-lg mt-1">{t.name}</h3>
                <p className="text-3xl font-extrabold my-4">{t.price}</p>
                <ul className="text-sm text-muted space-y-2.5 mb-6 text-left">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`${t.highlight ? "btn-primary" : "btn-outline"} w-full`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to ace your next interview?
          </h2>
          <p className="text-muted mb-8">
            Join InterviewIQ and start practicing with AI-powered mock interviews today.
          </p>
          <Link href="/register" className="btn-primary btn-lg text-base">
            <Sparkles className="w-4 h-4" />
            Get Started for Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

const features = [
  { icon: MessageSquare, title: "AI Mock Interviews", desc: "Realistic interviews with Stress & Friendly modes. HR, Technical, and FAANG personalities.", bg: "bg-primary-ghost", color: "text-primary" },
  { icon: BarChart3, title: "Skill Radar", desc: "Visual breakdown of your strengths and gaps across sub-skills and domains.", bg: "bg-success-light", color: "text-success" },
  { icon: Globe, title: "Universal", desc: "Works for CS, engineering, commerce, medicine, law — any professional field.", bg: "bg-secondary/10", color: "text-secondary" },
  { icon: TrendingUp, title: "Adaptive Difficulty", desc: "Questions automatically adjust based on your performance. Easy to hard.", bg: "bg-warning-light", color: "text-warning" },
  { icon: Trophy, title: "Leaderboard", desc: "Compete with peers. Global and weekly rankings to stay motivated.", bg: "bg-accent/10", color: "text-accent" },
  { icon: FileText, title: "Resume-Based", desc: "Upload your resume for questions personalized to your experience.", bg: "bg-danger-light", color: "text-danger" },
];

const steps = [
  { title: "Tell us about you", desc: "Pick your field, goal, and experience level. Optionally upload your resume." },
  { title: "Start an AI interview", desc: "Choose your domain, mode, and personality. The AI conducts a realistic interview." },
  { title: "Get feedback & grow", desc: "See your scores, strengths, and gaps. Track progress with Skill Radar." },
];

const tiers = [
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
