import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, AlertCircle, Sparkles, ScanSearch } from "lucide-react";
import { PracticeHeader } from "@/components/practice/PracticeHeader";

export const Route = createFileRoute("/practice/evaluation")({
  component: EvaluationPage,
});

const sample =
  "I worked on a dashboard that was slow. I made it faster by adding memoization and a few other things. Users were happy.";

const expert =
  "Our analytics dashboard had a 4.2s p95 render time. I profiled with React DevTools, identified that a chart component re-rendered on every parent update, and introduced React.memo plus a stable selector. I also moved heavy aggregation to a Web Worker. Result: p95 dropped to 800ms, validated with RUM data, and user-reported lag tickets fell 73% over the next sprint.";

const rubric = [
  { label: "Structure (STAR)", score: 35, max: 100, comment: "Missing situation context and explicit task." },
  { label: "Specificity", score: 25, max: 100, comment: "No metrics, no profiling tools, no measurable outcome." },
  { label: "Technical depth", score: 50, max: 100, comment: "Mentions memoization but does not explain why or where." },
  { label: "Impact", score: 30, max: 100, comment: "\"Users were happy\" is vague. Quantify the win." },
];

function EvaluationPage() {
  const [yours, setYours] = useState(sample);
  const [submitted, setSubmitted] = useState(false);
  const overall =
    Math.round(rubric.reduce((a, b) => a + b.score, 0) / rubric.length);

  return (
    <div>
      <PracticeHeader
        title="Answer Evaluation"
        description="Compare your answer with an expert response. Get a rubric-based score with concrete fixes."
      />

      <div className="glass-strong rounded-3xl p-6 mb-5">
        <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Question</p>
        <h2 className="font-display text-xl">
          Tell me about a time you significantly improved the performance of a system.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="glass rounded-3xl p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] uppercase tracking-widest text-violet">Your answer</p>
            <span className="text-[10px] text-muted-foreground">
              {yours.split(/\s+/).filter(Boolean).length} words
            </span>
          </div>
          <textarea
            value={yours}
            onChange={(e) => setYours(e.target.value)}
            rows={8}
            className="w-full rounded-2xl bg-black/30 border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet/40"
          />
          <button
            onClick={() => setSubmitted(true)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold bg-gradient-to-r from-cyan to-brand text-primary-foreground hover:opacity-90"
          >
            <ScanSearch className="h-3.5 w-3.5" /> Evaluate
          </button>
        </div>

        <div className="glass rounded-3xl p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] uppercase tracking-widest text-emerald">Expert answer</p>
            <span className="text-[10px] text-emerald inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> reference
            </span>
          </div>
          <div className="rounded-2xl p-4 bg-gradient-to-br from-emerald/10 to-cyan/5 ring-1 ring-emerald/20 text-sm leading-relaxed">
            {expert}
          </div>
        </div>
      </div>

      {submitted && (
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5">
          <div className="glass-strong rounded-3xl p-6 flex flex-col items-center justify-center text-center">
            <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Overall</p>
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="10" className="text-muted" fill="none" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="url(#g)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${(overall / 100) * 326.7} 326.7`}
                />
                <defs>
                  <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.16 195)" />
                    <stop offset="100%" stopColor="oklch(0.72 0.18 255)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-3xl">{overall}</span>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold">Needs work</p>
            <p className="text-xs text-muted-foreground mt-1">
              Add concrete metrics and structure with STAR.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="font-display text-lg mb-4">Rubric</h3>
            <ul className="space-y-4">
              {rubric.map((r) => (
                <li key={r.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="inline-flex items-center gap-2">
                      {r.score >= 70 ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald" />
                      ) : (
                        <AlertCircle className="h-3.5 w-3.5 text-amber" />
                      )}
                      {r.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {r.score}/{r.max}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${
                        r.score >= 70
                          ? "from-emerald to-cyan"
                          : "from-amber to-amber-glow"
                      }`}
                      style={{ width: `${r.score}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{r.comment}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
