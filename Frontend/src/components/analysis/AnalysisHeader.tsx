import { Link, useLocation } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { BarChart3, FileText, Radar, ClipboardList, AlertTriangle } from "lucide-react";

const tabs: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/analysis/skill-gap", label: "Skill Gap", icon: BarChart3 },
  { to: "/analysis/resume", label: "Resume", icon: FileText },
  { to: "/analysis/readiness", label: "Readiness", icon: Radar },
  { to: "/analysis/assessment", label: "Assessment", icon: ClipboardList },
  { to: "/analysis/weaknesses", label: "Weaknesses", icon: AlertTriangle },
];

type Props = {
  title: string;
  description: string;
};

export function AnalysisHeader({ title, description }: Props) {
  const location = useLocation();
  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-brand mb-2">Analysis</p>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">{description}</p>
        </div>
      </div>
      <div className="glass rounded-2xl p-1.5 inline-flex flex-wrap gap-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = location.pathname === t.to;
          return (
            <Link
              key={t.to}
              to={t.to}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                active
                  ? "bg-gradient-to-r from-brand/25 to-violet/15 text-foreground ring-1 ring-brand/40"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
