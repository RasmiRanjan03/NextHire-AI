import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText,
  Wand2,
  Mail,
  Target,
  KanbanSquare,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/placement/")({
  component: PlacementIndex,
});

const modules: {
  to: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "emerald" | "cyan" | "brand" | "amber" | "violet";
  stat: string;
}[] = [
  {
    to: "/placement/resume-builder",
    title: "Resume Builder",
    description: "Compose a recruiter-ready resume with a live, ATS-friendly preview.",
    icon: FileText,
    accent: "emerald",
    stat: "live preview",
  },
  {
    to: "/placement/customizer",
    title: "Resume Customizer",
    description: "Paste a job description and tailor your resume in seconds.",
    icon: Wand2,
    accent: "cyan",
    stat: "JD tuned",
  },
  {
    to: "/placement/cover-letter",
    title: "Cover Letter Generator",
    description: "Generate role-specific cover letters with the right tone and structure.",
    icon: Mail,
    accent: "brand",
    stat: "AI draft",
  },
  {
    to: "/placement/job-match",
    title: "Job Matching",
    description: "Curated openings ranked by your skills, location and seniority.",
    icon: Target,
    accent: "amber",
    stat: "42 matches",
  },
  {
    to: "/placement/tracker",
    title: "Application Tracker",
    description: "Kanban board to keep every application moving forward.",
    icon: KanbanSquare,
    accent: "violet",
    stat: "kanban",
  },
  {
    to: "/placement/profile-analyzer",
    title: "Profile Analyzer",
    description: "Audit your LinkedIn and GitHub for recruiter visibility.",
    icon: Linkedin,
    accent: "cyan",
    stat: "audit",
  },
];

const accentMap = {
  emerald: "from-emerald to-cyan text-emerald",
  cyan: "from-cyan to-brand text-cyan",
  brand: "from-brand to-violet text-brand",
  amber: "from-amber to-amber-glow text-amber",
  violet: "from-violet to-brand-glow text-violet",
};

function PlacementIndex() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald mb-2">
          Phase 4 · Placement
        </p>
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
          Land the offer, not just the interview
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          Tailor your resume to each role, generate cover letters, surface matched jobs and
          track every application from applied to offer.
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
