import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, X, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { AnalysisHeader } from "@/components/analysis/AnalysisHeader";

export const Route = createFileRoute("/analysis/skill-gap")({
  component: SkillGapPage,
});

const ROLE = "Frontend Engineer";

const requiredSkills: { name: string; level: number; weight: number }[] = [
  { name: "React", level: 85, weight: 10 },
  { name: "TypeScript", level: 72, weight: 9 },
  { name: "CSS / Tailwind", level: 78, weight: 7 },
  { name: "System Design", level: 35, weight: 8 },
  { name: "Testing", level: 45, weight: 6 },
  { name: "Accessibility", level: 50, weight: 5 },
  { name: "Performance", level: 40, weight: 7 },
];

const missing = ["GraphQL", "WebSockets", "Design Systems"];

function SkillGapPage() {
  const [skills, setSkills] = useState<string[]>([
    "React",
    "TypeScript",
    "Tailwind",
    "Node.js",
    "Git",
  ]);
  const [input, setInput] = useState("");

  const add = () => {
    const v = input.trim();
    if (!v || skills.includes(v)) return;
    setSkills((s) => [...s, v]);
    setInput("");
  };

  const remove = (s: string) => setSkills((prev) => prev.filter((x) => x !== s));

  const overall = Math.round(
    requiredSkills.reduce((a, s) => a + s.level * s.weight, 0) /
      requiredSkills.reduce((a, s) => a + s.weight, 0),
  );

  return (
    <div>
      <AnalysisHeader
        title="Skill Gap Analyzer"
        description="Tell us what you know — we'll map it against your target role and highlight what's missing."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: tag input */}
        <div className="glass rounded-3xl p-6 lg:col-span-1">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
            Target role
          </p>
          <h3 className="font-display text-lg mb-4">{ROLE}</h3>

          <p className="text-sm text-foreground mb-2">Your skills</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {skills.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 text-brand text-xs font-medium px-3 py-1.5 ring-1 ring-brand/25"
              >
                {s}
                <button
                  onClick={() => remove(s)}
                  className="hover:text-foreground transition-colors"
                  aria-label={`Remove ${s}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
              placeholder="Add a skill…"
              className="flex-1 h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={add}
              className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-brand text-primary-foreground hover:opacity-90 transition-opacity"
              aria-label="Add"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 glass-strong rounded-2xl p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Overall match</p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="font-display text-4xl gradient-text-brand">{overall}</span>
              <span className="text-sm text-muted-foreground">/ 100</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-violet"
                style={{ width: `${overall}%` }}
              />
            </div>
          </div>
        </div>

        {/* Center: required vs current */}
        <div className="glass rounded-3xl p-6 lg:col-span-2">
          <h3 className="font-display text-lg mb-1">Required vs current</h3>
          <p className="text-xs text-muted-foreground mb-5">
            Each bar shows your current level against the role's expected proficiency.
          </p>

          <ul className="space-y-4">
            {requiredSkills.map((s) => {
              const ok = s.level >= 70;
              return (
                <li key={s.name}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="flex items-center gap-2 text-foreground">
                      {ok ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-amber" />
                      )}
                      {s.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${
                        ok ? "from-emerald to-cyan" : "from-amber to-amber-glow"
                      }`}
                      style={{ width: `${s.level}%` }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-px bg-foreground/40"
                      style={{ left: "70%" }}
                      title="Target"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Missing skills */}
      <div className="glass rounded-3xl p-6 mt-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber" />
            Missing skills to unlock this role
          </h3>
          <button className="text-xs text-brand hover:text-brand-glow">
            Generate learning plan →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {missing.map((m) => (
            <div
              key={m}
              className="rounded-2xl p-4 bg-amber/10 ring-1 ring-amber/30 hover:bg-amber/15 transition-colors"
            >
              <div className="text-xs uppercase tracking-widest text-amber mb-1">High priority</div>
              <div className="font-display text-lg text-foreground">{m}</div>
              <p className="mt-1 text-xs text-muted-foreground">
                Add 1-2 projects + 5h of focused study to reach baseline.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
