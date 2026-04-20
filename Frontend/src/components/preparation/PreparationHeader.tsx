import { Link, useLocation } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { Map, ListChecks, FolderKanban, CalendarCheck, Rocket } from "lucide-react";

const tabs: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/preparation/roadmap", label: "Roadmap", icon: Map },
  { to: "/preparation/skill-plan", label: "Skill Plan", icon: ListChecks },
  { to: "/preparation/projects", label: "Projects", icon: FolderKanban },
  { to: "/preparation/planner", label: "Task Planner", icon: CalendarCheck },
  { to: "/preparation/zero-to-job", label: "Zero to Job", icon: Rocket },
];

type Props = { title: string; description: string };

export function PreparationHeader({ title, description }: Props) {
  const location = useLocation();
  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-emerald mb-2">Preparation</p>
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
