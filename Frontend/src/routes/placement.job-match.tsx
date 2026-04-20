import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Building2, ExternalLink, Filter } from "lucide-react";
import { PlacementHeader } from "@/components/placement/PlacementHeader";

export const Route = createFileRoute("/placement/job-match")({
  component: JobMatchPage,
});

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  level: "Junior" | "Mid" | "Senior";
  salary: string;
  match: number;
  tags: string[];
};

const jobs: Job[] = [
  { id: "j1", title: "Senior Frontend Engineer", company: "Stripe", location: "Remote · US", remote: true, level: "Senior", salary: "$180k–$220k", match: 94, tags: ["React", "TypeScript", "Next.js"] },
  { id: "j2", title: "Frontend Engineer", company: "Linear", location: "Remote · EU", remote: true, level: "Mid", salary: "€95k–€120k", match: 89, tags: ["React", "GraphQL", "Design Systems"] },
  { id: "j3", title: "Full-Stack Engineer", company: "Vercel", location: "San Francisco", remote: false, level: "Mid", salary: "$160k–$190k", match: 82, tags: ["Next.js", "Node", "Edge"] },
  { id: "j4", title: "Product Engineer", company: "Notion", location: "Remote · Worldwide", remote: true, level: "Senior", salary: "$170k–$210k", match: 78, tags: ["React", "TypeScript"] },
  { id: "j5", title: "UI Engineer", company: "Figma", location: "New York", remote: false, level: "Mid", salary: "$155k–$185k", match: 74, tags: ["Canvas", "WebGL", "React"] },
  { id: "j6", title: "Junior React Developer", company: "Northwind", location: "Remote", remote: true, level: "Junior", salary: "$90k–$110k", match: 71, tags: ["React", "Tailwind"] },
];

function JobMatchPage() {
  const [level, setLevel] = useState<"All" | Job["level"]>("All");
  const [remoteOnly, setRemoteOnly] = useState(false);

  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) => (level === "All" || j.level === level) && (!remoteOnly || j.remote)
      ),
    [level, remoteOnly]
  );

  return (
    <div>
      <PlacementHeader
        title="Job Matching"
        description="Roles ranked by your skills, seniority and location preferences."
      />

      <div className="glass rounded-2xl p-3 mb-5 flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center gap-1 text-xs text-muted-foreground px-2">
          <Filter className="h-3 w-3" /> Filters
        </div>
        {(["All", "Junior", "Mid", "Senior"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`text-xs rounded-full px-3 py-1.5 ring-1 transition ${
              level === l
                ? "bg-emerald/15 text-emerald ring-emerald/40"
                : "ring-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {l}
          </button>
        ))}
        <button
          onClick={() => setRemoteOnly((v) => !v)}
          className={`ml-auto text-xs rounded-full px-3 py-1.5 ring-1 transition ${
            remoteOnly
              ? "bg-cyan/15 text-cyan ring-cyan/40"
              : "ring-border text-muted-foreground hover:text-foreground"
          }`}
        >
          Remote only
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((j) => (
          <div
            key={j.id}
            className="glass-strong rounded-3xl p-5 hover:ring-1 hover:ring-emerald/30 transition"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-display text-lg">{j.title}</h3>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3 w-3" /> {j.company}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {j.location}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`font-display text-2xl ${
                    j.match >= 85 ? "text-emerald" : j.match >= 75 ? "text-cyan" : "text-amber"
                  }`}
                >
                  {j.match}%
                </div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">match</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {j.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] rounded-full px-2 py-0.5 bg-secondary/60 text-muted-foreground ring-1 ring-border"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{j.salary}</span>
              <button className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs bg-gradient-to-r from-emerald to-cyan text-primary-foreground hover:opacity-90">
                Apply <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
