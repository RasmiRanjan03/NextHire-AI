import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Circle, ChevronDown, Clock, Sparkles } from "lucide-react";
import { PreparationHeader } from "@/components/preparation/PreparationHeader";

export const Route = createFileRoute("/preparation/roadmap")({
  component: RoadmapPage,
});

type Phase = {
  id: string;
  phase: string;
  title: string;
  status: "done" | "active" | "upcoming";
  duration: string;
  details: string[];
};

const phases: Phase[] = [
  {
    id: "p1",
    phase: "Phase 1",
    title: "Analysis & Diagnostics",
    status: "done",
    duration: "Week 1",
    details: [
      "Skill gap report complete",
      "Resume audited — score 78/100",
      "Readiness baseline captured",
    ],
  },
  {
    id: "p2",
    phase: "Phase 2",
    title: "Foundations & Core Skills",
    status: "active",
    duration: "Weeks 2–4",
    details: [
      "Daily DSA practice (1 hr)",
      "System design fundamentals (3 sessions/wk)",
      "Refactor 1 portfolio project",
    ],
  },
  {
    id: "p3",
    phase: "Phase 3",
    title: "Project Portfolio",
    status: "upcoming",
    duration: "Weeks 5–7",
    details: [
      "Ship 2 portfolio projects",
      "Write technical case studies",
      "Open-source contribution (1 PR)",
    ],
  },
  {
    id: "p4",
    phase: "Phase 4",
    title: "Mock Interviews",
    status: "upcoming",
    duration: "Weeks 8–9",
    details: [
      "5 technical mocks",
      "3 behavioral mocks",
      "Final readiness re-assessment",
    ],
  },
  {
    id: "p5",
    phase: "Phase 5",
    title: "Placement",
    status: "upcoming",
    duration: "Weeks 10+",
    details: [
      "Apply to 25 matched roles",
      "Track applications & follow-ups",
      "Negotiate offers",
    ],
  },
];

function RoadmapPage() {
  const [open, setOpen] = useState<string | null>("p2");

  return (
    <div>
      <PreparationHeader
        title="Your Personal Roadmap"
        description="A guided journey from where you are to your first offer. Tap any phase to expand."
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-6">
        <div className="glass rounded-3xl p-5">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Progress</p>
          <p className="font-display text-3xl">22%</p>
          <p className="text-xs text-muted-foreground mt-1">1 of 5 phases done</p>
        </div>
        <div className="glass rounded-3xl p-5">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Current</p>
          <p className="font-display text-xl">Foundations</p>
          <p className="text-xs text-emerald mt-1">on track · day 14</p>
        </div>
        <div className="glass rounded-3xl p-5">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">ETA Offer</p>
          <p className="font-display text-xl">~10 weeks</p>
          <p className="text-xs text-muted-foreground mt-1">based on your pace</p>
        </div>
        <div className="glass rounded-3xl p-5 bg-gradient-to-br from-emerald/15 to-cyan/10 ring-1 ring-emerald/25">
          <p className="text-xs uppercase tracking-widest text-emerald mb-2">Next milestone</p>
          <p className="font-display text-xl">System Design Drill</p>
          <p className="text-xs text-muted-foreground mt-1">due Friday</p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-emerald/40 via-border to-transparent" />
        <ul className="space-y-4">
          {phases.map((p) => {
            const isOpen = open === p.id;
            const Icon = p.status === "done" ? CheckCircle2 : Circle;
            return (
              <li key={p.id} className="relative pl-14">
                <div
                  className={`absolute left-0 top-3 h-10 w-10 rounded-2xl flex items-center justify-center ring-1 ${
                    p.status === "done"
                      ? "bg-emerald/15 text-emerald ring-emerald/40"
                      : p.status === "active"
                        ? "bg-gradient-to-br from-brand to-violet text-primary-foreground ring-brand/40 shadow-lg"
                        : "bg-muted text-muted-foreground ring-border"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.5} />
                </div>
                <button
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  className="w-full text-left glass rounded-3xl p-5 hover:ring-1 hover:ring-emerald/30 transition-all"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1">
                        {p.phase} · {p.duration}
                      </p>
                      <h3 className="font-display text-lg">{p.title}</h3>
                    </div>
                    <div className="flex items-center gap-3">
                      {p.status === "active" && (
                        <span className="text-[10px] uppercase tracking-widest text-emerald inline-flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> in progress
                        </span>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>
                  {isOpen && (
                    <ul className="mt-4 space-y-2">
                      {p.details.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2.5 text-sm rounded-xl p-2.5 bg-white/[0.02] ring-1 ring-border"
                        >
                          <Clock className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
