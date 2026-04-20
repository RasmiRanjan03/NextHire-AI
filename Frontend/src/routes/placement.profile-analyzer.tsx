import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Linkedin, Github, CheckCircle2, AlertCircle, ScanLine } from "lucide-react";
import { PlacementHeader } from "@/components/placement/PlacementHeader";

export const Route = createFileRoute("/placement/profile-analyzer")({
  component: ProfileAnalyzerPage,
});

const linkedinChecks = [
  { ok: true, label: "Headline includes target role keyword" },
  { ok: true, label: "Profile photo present" },
  { ok: false, label: "Banner image is the default — upload a custom one" },
  { ok: false, label: "About section is shorter than 600 characters" },
  { ok: true, label: "Featured section showcases 2 projects" },
  { ok: false, label: "Only 3 skill endorsements — aim for 10+" },
];

const githubChecks = [
  { ok: true, label: "Pinned 6 repositories" },
  { ok: true, label: "README on profile" },
  { ok: false, label: "3 of 6 pinned repos lack a project README" },
  { ok: true, label: "Recent commits in last 30 days" },
  { ok: false, label: "No live demo links on featured projects" },
];

function Section({
  icon: Icon,
  title,
  url,
  setUrl,
  score,
  checks,
  color,
}: {
  icon: typeof Linkedin;
  title: string;
  url: string;
  setUrl: (v: string) => void;
  score: number;
  checks: { ok: boolean; label: string }[];
  color: string;
}) {
  return (
    <div className="glass-strong rounded-3xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`h-10 w-10 rounded-2xl flex items-center justify-center bg-gradient-to-br ${color} text-primary-foreground`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-lg">{title}</h3>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="mt-1 w-full h-8 rounded-lg bg-secondary/60 border border-border px-2 text-xs focus:outline-none focus:ring-2 focus:ring-cyan/40"
          />
        </div>
        <div className="text-right">
          <div className="font-display text-3xl">{score}</div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">/ 100</p>
        </div>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden mb-4">
        <div
          className={`h-full bg-gradient-to-r ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <ul className="space-y-2">
        {checks.map((c, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm"
          >
            {c.ok ? (
              <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 text-amber shrink-0 mt-0.5" />
            )}
            <span className={c.ok ? "text-muted-foreground" : "text-foreground"}>{c.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProfileAnalyzerPage() {
  const [linkedin, setLinkedin] = useState("linkedin.com/in/alex-morgan");
  const [github, setGithub] = useState("github.com/alex-morgan");

  const liScore = Math.round(
    (linkedinChecks.filter((c) => c.ok).length / linkedinChecks.length) * 100
  );
  const ghScore = Math.round(
    (githubChecks.filter((c) => c.ok).length / githubChecks.length) * 100
  );

  return (
    <div>
      <PlacementHeader
        title="Profile Analyzer"
        description="Audit your LinkedIn and GitHub for recruiter visibility — fix what costs you replies."
      />

      <div className="glass rounded-2xl p-4 mb-5 flex items-center gap-3">
        <ScanLine className="h-4 w-4 text-cyan" />
        <p className="text-sm text-muted-foreground">
          Last scanned <span className="text-foreground">2 hours ago</span> · Next scan recommended weekly.
        </p>
        <button className="ml-auto inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs bg-gradient-to-r from-cyan to-brand text-primary-foreground">
          Re-scan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Section
          icon={Linkedin}
          title="LinkedIn"
          url={linkedin}
          setUrl={setLinkedin}
          score={liScore}
          checks={linkedinChecks}
          color="from-cyan to-brand"
        />
        <Section
          icon={Github}
          title="GitHub"
          url={github}
          setUrl={setGithub}
          score={ghScore}
          checks={githubChecks}
          color="from-violet to-brand-glow"
        />
      </div>
    </div>
  );
}
