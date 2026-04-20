import { Link, useLocation } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { FileText, Wand2, Mail, Target, KanbanSquare, Linkedin } from "lucide-react";

const tabs: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/placement/resume-builder", label: "Resume Builder", icon: FileText },
  { to: "/placement/customizer", label: "Customizer", icon: Wand2 },
  { to: "/placement/cover-letter", label: "Cover Letter", icon: Mail },
  { to: "/placement/job-match", label: "Job Match", icon: Target },
  { to: "/placement/tracker", label: "Tracker", icon: KanbanSquare },
  { to: "/placement/profile-analyzer", label: "Profile Analyzer", icon: Linkedin },
];

type Props = { title: string; description: string };

export function PlacementHeader({ title, description }: Props) {
  const location = useLocation();
  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-emerald mb-2">Placement</p>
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
                  ? "bg-gradient-to-r from-emerald/25 to-cyan/15 text-foreground ring-1 ring-emerald/40"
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
