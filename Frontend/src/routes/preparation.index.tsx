import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Map,
  ListChecks,
  FolderKanban,
  CalendarCheck,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/preparation/")({
  component: PreparationIndex,
});

const modules: {
  to: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "emerald" | "cyan" | "amber" | "violet" | "brand";
  stat: string;
}[] = [
  {
    to: "/preparation/roadmap",
    title: "Personal Roadmap",
    description: "A visual timeline of phases — see exactly where you are and what's next.",
    icon: Map,
    accent: "emerald",
    stat: "phase 2 of 4",
  },
  {
    to: "/preparation/skill-plan",
    title: "Skill Improvement Plan",
    description: "Targeted weekly tasks generated from your skill gaps and goals.",
    icon: ListChecks,
    accent: "cyan",
    stat: "12 tasks",
  },
  {
    to: "/preparation/projects",
    title: "Project Recommendations",
    description: "Portfolio-ready projects matched to your stack and target role.",
    icon: FolderKanban,
    accent: "amber",
    stat: "6 picks",
  },
  {
    to: "/preparation/planner",
    title: "Task Planner",
    description: "Daily and weekly checklists to keep momentum high.",
    icon: CalendarCheck,
    accent: "violet",
    stat: "5 today",
  },
  {
    to: "/preparation/zero-to-job",
    title: "Zero to Job Mode",
    description: "An intense 30 / 60 / 90 day plan to go from beginner to interview-ready.",
    icon: Rocket,
    accent: "brand",
    stat: "day 14",
  },
];

const accentMap = {
  emerald: "from-emerald to-cyan text-emerald",
  cyan: "from-cyan to-emerald text-cyan",
  amber: "from-amber to-amber-glow text-amber",
  violet: "from-violet to-brand-glow text-violet",
  brand: "from-brand to-brand-glow text-brand",
};

function PreparationIndex() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald mb-2">
          Phase 2 · Preparation
        </p>
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
          Build the skills you actually need
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          Turn your gaps into a focused plan — roadmaps, projects and daily tasks designed around
          your target role.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((m) => {
          const Icon = m.icon;
          const a = accentMap[m.accent];
          const grad = a.split(" ").slice(0, 2).join(" ");
          const text = a.split(" ").slice(2).join(" ");
          return (
            <Link
              key={m.to}
              to={m.to}
              className="group glass rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:ring-1 hover:ring-emerald/30"
            >
              <div className="flex items-center justify-between mb-5">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${grad} text-primary-foreground shadow-lg`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.25} />
                </div>
                <span className={`text-xs font-semibold uppercase tracking-widest ${text}`}>
                  {m.stat}
                </span>
              </div>
              <h3 className="font-display text-xl mb-2">{m.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{m.description}</p>
              <div className="mt-5 inline-flex items-center gap-1 text-xs text-emerald group-hover:text-cyan">
                Open module <ArrowUpRight className="h-3 w-3" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
