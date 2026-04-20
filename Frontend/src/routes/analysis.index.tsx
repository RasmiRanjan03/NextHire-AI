import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BarChart3,
  FileText,
  Radar,
  ClipboardList,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/analysis/")({
  component: AnalysisIndex,
});

const modules: {
  to: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "brand" | "amber" | "cyan" | "violet" | "emerald";
  stat: string;
}[] = [
  {
    to: "/analysis/skill-gap",
    title: "Skill Gap Analyzer",
    description: "Compare your current skills against role requirements and surface what's missing.",
    icon: BarChart3,
    accent: "brand",
    stat: "3 gaps",
  },
  {
    to: "/analysis/resume",
    title: "Resume Analyzer",
    description: "ATS scoring, keyword match and concrete suggestions to strengthen your resume.",
    icon: FileText,
    accent: "amber",
    stat: "78 / 100",
  },
  {
    to: "/analysis/readiness",
    title: "Placement Readiness",
    description: "Combined radar of skills, resume and interviews into one readiness signal.",
    icon: Radar,
    accent: "violet",
    stat: "71 / 100",
  },
  {
    to: "/analysis/assessment",
    title: "Assessment",
    description: "Take MCQ rounds and timed coding challenges to benchmark yourself.",
    icon: ClipboardList,
    accent: "cyan",
    stat: "12 done",
  },
  {
    to: "/analysis/weaknesses",
    title: "Weakness Tracker",
    description: "See which topics keep tripping you up and get focused improvement actions.",
    icon: AlertTriangle,
    accent: "emerald",
    stat: "4 topics",
  },
];

const accentMap = {
  brand: "from-brand to-brand-glow text-brand",
  amber: "from-amber to-amber-glow text-amber",
  cyan: "from-cyan to-emerald text-cyan",
  violet: "from-violet to-brand-glow text-violet",
  emerald: "from-emerald to-cyan text-emerald",
};

function AnalysisIndex() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-brand mb-2">Phase 1 · Analysis</p>
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
          Understand where you stand
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          Five focused tools to measure your readiness across skills, resume, interviews and the
          gaps between you and your target role.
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
              className="group glass rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:ring-1 hover:ring-brand/30"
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
              <div className="mt-5 inline-flex items-center gap-1 text-xs text-brand group-hover:text-brand-glow">
                Open module <ArrowUpRight className="h-3 w-3" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
