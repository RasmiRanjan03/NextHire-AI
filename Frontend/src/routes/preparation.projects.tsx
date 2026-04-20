import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Clock, Layers, Star } from "lucide-react";
import { PreparationHeader } from "@/components/preparation/PreparationHeader";

export const Route = createFileRoute("/preparation/projects")({
  component: ProjectsPage,
});

type Difficulty = "Beginner" | "Intermediate" | "Advanced";

const projects: {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  hours: string;
  stack: string[];
  match: number;
  tags: string[];
}[] = [
  {
    id: "1",
    title: "Realtime Collaborative Whiteboard",
    description:
      "Build a multi-user canvas with cursors, shapes and live sync. Demonstrates websockets and CRDTs.",
    difficulty: "Advanced",
    hours: "30–40h",
    stack: ["React", "Node", "WebSockets", "Yjs"],
    match: 94,
    tags: ["Frontend", "Realtime"],
  },
  {
    id: "2",
    title: "Job Board with Smart Search",
    description: "A searchable job board with full-text and vector search across listings.",
    difficulty: "Intermediate",
    hours: "20–25h",
    stack: ["Next.js", "Postgres", "pgvector"],
    match: 88,
    tags: ["Fullstack", "Search"],
  },
  {
    id: "3",
    title: "AI Resume Critic CLI",
    description: "A CLI that scores resumes and suggests improvements using an LLM.",
    difficulty: "Intermediate",
    hours: "10–15h",
    stack: ["TypeScript", "OpenAI", "Commander"],
    match: 82,
    tags: ["CLI", "AI"],
  },
  {
    id: "4",
    title: "URL Shortener with Analytics",
    description: "Classic URL shortener with click analytics and a public dashboard.",
    difficulty: "Beginner",
    hours: "8–12h",
    stack: ["React", "Node", "Redis"],
    match: 78,
    tags: ["Backend", "Analytics"],
  },
  {
    id: "5",
    title: "GitHub PR Review Bot",
    description: "A bot that reviews PRs and posts inline AI suggestions.",
    difficulty: "Advanced",
    hours: "25–30h",
    stack: ["Node", "GitHub API", "OpenAI"],
    match: 75,
    tags: ["DevTools", "AI"],
  },
  {
    id: "6",
    title: "Personal Finance Tracker",
    description: "Categorise transactions and visualize spend over time.",
    difficulty: "Beginner",
    hours: "12–18h",
    stack: ["React", "Charts.js"],
    match: 70,
    tags: ["Frontend", "Data"],
  },
];

const filters: ("All" | Difficulty)[] = ["All", "Beginner", "Intermediate", "Advanced"];

const diffColor: Record<Difficulty, string> = {
  Beginner: "text-emerald bg-emerald/10",
  Intermediate: "text-amber bg-amber/10",
  Advanced: "text-violet bg-violet/15",
};

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((p) => filter === "All" || p.difficulty === filter);

  return (
    <div>
      <PreparationHeader
        title="Project Recommendations"
        description="Portfolio-ready projects matched to your target role and current skill set."
      />

      <div className="flex flex-wrap items-center gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              filter === f
                ? "bg-gradient-to-r from-emerald to-cyan text-primary-foreground"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((p) => (
          <article
            key={p.id}
            className="group glass rounded-3xl p-6 hover:-translate-y-1 hover:ring-1 hover:ring-emerald/30 transition-all duration-500 flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 ${diffColor[p.difficulty]}`}
              >
                {p.difficulty}
              </span>
              <span className="text-xs text-emerald inline-flex items-center gap-1">
                <Star className="h-3 w-3 fill-emerald" /> {p.match}% match
              </span>
            </div>
            <h3 className="font-display text-lg mb-2">{p.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
              {p.description}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {p.hours}
              </span>
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3 w-3" /> {p.stack.length} tech
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="text-[10px] rounded-full px-2 py-0.5 bg-white/[0.04] ring-1 ring-border text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
            <button className="inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold bg-gradient-to-r from-emerald to-cyan text-primary-foreground hover:opacity-90 transition">
              Start project <ArrowUpRight className="h-3 w-3" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
