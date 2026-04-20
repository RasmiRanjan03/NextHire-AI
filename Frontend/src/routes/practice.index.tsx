import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MessageSquareText,
  Mic,
  Code2,
  Database,
  ScanSearch,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/practice/")({
  component: PracticeIndex,
});

const modules: {
  to: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "cyan" | "brand" | "emerald" | "amber" | "violet";
  stat: string;
}[] = [
  {
    to: "/practice/mock-interview",
    title: "Mock Interview",
    description: "Conversational AI interviews tailored to your target role and seniority.",
    icon: MessageSquareText,
    accent: "cyan",
    stat: "3 sessions",
  },
  {
    to: "/practice/voice",
    title: "Voice Interview",
    description: "Speak your answers out loud — get feedback on tone, pace and clarity.",
    icon: Mic,
    accent: "brand",
    stat: "live",
  },
  {
    to: "/practice/coding",
    title: "Coding Practice",
    description: "Real problems with an in-browser editor and instant test feedback.",
    icon: Code2,
    accent: "emerald",
    stat: "240 problems",
  },
  {
    to: "/practice/questions",
    title: "Question Bank",
    description: "Filter by company, role and topic. Save the ones you want to revisit.",
    icon: Database,
    accent: "amber",
    stat: "1.2k+",
  },
  {
    to: "/practice/evaluation",
    title: "Answer Evaluation",
    description: "Compare your answer with an expert response and see your gap.",
    icon: ScanSearch,
    accent: "violet",
    stat: "rubric",
  },
];

const accentMap = {
  cyan: "from-cyan to-brand text-cyan",
  brand: "from-brand to-violet text-brand",
  emerald: "from-emerald to-cyan text-emerald",
  amber: "from-amber to-amber-glow text-amber",
  violet: "from-violet to-brand-glow text-violet",
};

function PracticeIndex() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan mb-2">
          Phase 3 · Practice
        </p>
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
          Rehearse the moments that matter
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          Mock interviews, live coding and real question banks — practice until your
          interview day feels like just another rep.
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
              className="group glass rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:ring-1 hover:ring-cyan/30"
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
              <div className="mt-5 inline-flex items-center gap-1 text-xs text-cyan group-hover:text-brand">
                Open module <ArrowUpRight className="h-3 w-3" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
