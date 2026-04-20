import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  MessageSquareText,
  Sparkles,
  Star,
  Target,
  Zap,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PhaseCard } from "@/components/cards/PhaseCard";

export const Route = createFileRoute("/")({
  component: Landing,
});

const phases = [
  {
    index: 1,
    title: "Analysis",
    description:
      "Pinpoint your skill gaps, audit your resume, and benchmark against your dream role with AI insights.",
    icon: BarChart3,
    accent: "brand" as const,
  },
  {
    index: 2,
    title: "Preparation",
    description:
      "Get a personalized roadmap, hand-picked projects, and a daily plan that turns weak spots into strengths.",
    icon: BookOpen,
    accent: "amber" as const,
  },
  {
    index: 3,
    title: "Practice",
    description:
      "Run realistic mock interviews, voice rounds, and coding drills with instant AI feedback.",
    icon: MessageSquareText,
    accent: "cyan" as const,
  },
  {
    index: 4,
    title: "Placement",
    description:
      "Match to roles, tailor your resume per JD, and track every application from applied to offer.",
    icon: Briefcase,
    accent: "violet" as const,
  },
];

const workflow = [
  {
    title: "Sign up & onboard",
    description: "Tell us your goals, target role, and current stack. Takes under 2 minutes.",
    icon: Sparkles,
  },
  {
    title: "Run your first analysis",
    description: "Upload your resume and complete a short skill check. Get a readiness score.",
    icon: Target,
  },
  {
    title: "Follow your roadmap",
    description: "Daily tasks, projects, and learning — calibrated to your level and timeline.",
    icon: Zap,
  },
  {
    title: "Practice & apply",
    description: "Mock interviews, tailored resumes, and curated jobs that match your profile.",
    icon: CheckCircle2,
  },
];

const testimonials = [
  {
    name: "Priya S.",
    role: "SWE Intern → Microsoft",
    quote:
      "The skill gap analyzer was brutally honest. Six weeks later I had three offers. NextHire is genuinely magic.",
  },
  {
    name: "Daniel K.",
    role: "Frontend Engineer → Stripe",
    quote:
      "Mock interviews felt real. The voice round feedback caught filler words I never noticed in myself.",
  },
  {
    name: "Aisha R.",
    role: "Data Analyst → Spotify",
    quote:
      "I went from no callbacks to onsite invites in a month. The resume tailoring per JD is unfair.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            New: AI Mentor now in beta
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] max-w-5xl mx-auto">
            From <span className="gradient-text-brand">Skill Gap</span>
            <br className="hidden sm:block" />
            to <span className="gradient-text">Job Offer</span>
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            NextHire AI guides you through a proven 4-phase journey — analysis, preparation,
            practice, and placement — so you land the role you actually want.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 glow-brand"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-white/10 transition-all"
            >
              See how it works
            </a>
          </div>

          {/* Floating dashboard preview */}
          <div className="relative mt-20 max-w-5xl mx-auto">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand/30 via-violet/30 to-amber/20 blur-3xl opacity-60" />
            <div className="relative glass-strong rounded-3xl p-6 sm:p-8 text-left animate-float">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 rounded-2xl bg-background/40 p-6 border border-border">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Placement Readiness
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="font-display text-5xl gradient-text-brand">71</span>
                    <span className="text-sm text-emerald mb-2">+12 this week</span>
                  </div>
                  <div className="mt-6 h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-[71%] rounded-full bg-gradient-to-r from-brand via-violet to-amber" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="text-muted-foreground">Resume</div>
                      <div className="text-foreground font-semibold mt-1">78</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Skills</div>
                      <div className="text-foreground font-semibold mt-1">64</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Interview</div>
                      <div className="text-foreground font-semibold mt-1">71</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-background/40 p-6 border border-border">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                    Today
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {["Update resume", "Practice 3 DSA", "Mock interview"].map((t, i) => (
                      <li key={t} className="flex items-center gap-2.5 text-foreground/90">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            i === 0 ? "bg-emerald border-emerald" : "border-border"
                          }`}
                        >
                          {i === 0 && <CheckCircle2 className="h-3 w-3 text-background" />}
                        </span>
                        <span className={i === 0 ? "line-through text-muted-foreground" : ""}>
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-amber font-semibold mb-3">
            The 4-phase journey
          </p>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
            Everything you need to <span className="gradient-text">get hired</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Each phase builds on the last. No more guessing what to do next.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {phases.map((p) => (
            <PhaseCard key={p.title} {...p} />
          ))}
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan font-semibold mb-3">
            How it works
          </p>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
            Your path, <span className="gradient-text-brand">step by step</span>
          </h2>
        </div>
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent sm:-translate-x-px" />
          <div className="space-y-12">
            {workflow.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.title}
                  className={`relative flex sm:items-center ${
                    isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                  } gap-6 sm:gap-12`}
                >
                  {/* dot */}
                  <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-violet text-primary-foreground shadow-lg ring-4 ring-background">
                    <Icon className="h-5 w-5" strokeWidth={2.25} />
                  </div>
                  {/* card */}
                  <div className="ml-20 sm:ml-0 sm:w-1/2">
                    <div className="glass rounded-2xl p-6">
                      <div className="text-xs uppercase tracking-widest text-amber font-semibold mb-2">
                        Step {i + 1}
                      </div>
                      <h3 className="font-display text-xl text-foreground mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        id="testimonials"
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-violet font-semibold mb-3">
            Loved by students
          </p>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
            Real journeys, <span className="gradient-text">real offers</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="glass rounded-3xl p-6">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber text-amber" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand to-violet flex items-center justify-center text-primary-foreground font-semibold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative overflow-hidden glass-strong rounded-[2.5rem] p-12 sm:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-violet/10 to-amber/10 pointer-events-none" />
          <div className="relative">
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight max-w-2xl mx-auto">
              Your next offer starts <span className="gradient-text-brand">today</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Join thousands of students using NextHire AI to take control of their careers.
            </p>
            <Link
              to="/signup"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all glow-brand"
            >
              Start your journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
