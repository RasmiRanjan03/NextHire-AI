import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Lightbulb, Target } from "lucide-react";
import { AnalysisHeader } from "@/components/analysis/AnalysisHeader";

export const Route = createFileRoute("/analysis/weaknesses")({
  component: WeaknessesPage,
});

const weaknesses = [
  {
    topic: "System Design",
    mastery: 28,
    trend: "+4",
    why: "Struggle to articulate scalability trade-offs and pick storage layers.",
    actions: [
      "Read 'Designing Data-Intensive Applications' ch. 1–3",
      "Drill 3 system design prompts on the playground",
      "Submit 1 design review for AI feedback",
    ],
  },
  {
    topic: "Behavioral STAR",
    mastery: 42,
    trend: "+2",
    why: "Answers drift from the situation into opinions. Outcomes are unmeasured.",
    actions: [
      "Write 4 STAR stories with metrics in the outcome",
      "Record a 2-min answer and self-review",
      "Run 1 behavioral mock interview",
    ],
  },
  {
    topic: "SQL Joins",
    mastery: 55,
    trend: "+8",
    why: "Confuse LEFT vs INNER joins on multi-table aggregations.",
    actions: [
      "Solve 5 LeetCode SQL medium problems",
      "Build a small reporting query on dummy data",
      "Take the SQL diagnostic re-test",
    ],
  },
  {
    topic: "Big-O analysis",
    mastery: 65,
    trend: "+6",
    why: "Underestimate space complexity in recursive solutions.",
    actions: [
      "Annotate 5 past solutions with time + space",
      "Watch 'Recurrence relations' lecture",
      "Re-solve 3 DP problems and compare",
    ],
  },
];

function WeaknessesPage() {
  return (
    <div>
      <AnalysisHeader
        title="Weakness Tracker"
        description="The topics that keep tripping you up — with concrete moves to lock them in."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="glass-strong rounded-3xl p-6 lg:col-span-2">
          <h3 className="font-display text-lg mb-1">Mastery overview</h3>
          <p className="text-xs text-muted-foreground mb-5">
            Each bar is your current confidence. Aim for 75%+ before sitting interviews.
          </p>
          <ul className="space-y-4">
            {weaknesses.map((w) => (
              <li key={w.topic}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-foreground">{w.topic}</span>
                  <span className="text-xs text-muted-foreground inline-flex items-center gap-2">
                    <span className="text-emerald">{w.trend} pts</span>
                    {w.mastery}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber to-amber-glow"
                    style={{ width: `${w.mastery}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-display text-lg flex items-center gap-2 mb-4">
            <Target className="h-4 w-4 text-amber" />
            This week's focus
          </h3>
          <div className="rounded-2xl p-4 bg-gradient-to-br from-brand/15 to-violet/10 ring-1 ring-brand/25">
            <p className="text-xs uppercase tracking-widest text-brand mb-1">Top priority</p>
            <p className="font-display text-xl">System Design</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Weakest topic with the highest impact on Frontend Engineer interviews.
            </p>
            <button className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-violet text-primary-foreground py-2 text-sm font-semibold hover:opacity-90">
              <BookOpen className="h-4 w-4" /> Start study sprint
            </button>
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
            Estimated time to baseline: <span className="text-foreground font-medium">~10 hrs</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {weaknesses.map((w) => (
          <div
            key={w.topic}
            className="glass rounded-3xl p-6 hover:ring-1 hover:ring-brand/30 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display text-lg">{w.topic}</h4>
              <span className="text-xs text-muted-foreground">{w.mastery}% mastered</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              <Lightbulb className="inline h-3.5 w-3.5 text-amber mr-1" />
              {w.why}
            </p>
            <ul className="space-y-2">
              {w.actions.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-2.5 text-sm rounded-xl p-2.5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors ring-1 ring-border"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span className="text-foreground">{a}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 inline-flex items-center gap-1 text-xs text-brand hover:text-brand-glow">
              Add to plan <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
