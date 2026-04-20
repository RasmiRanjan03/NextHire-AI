import { createFileRoute } from "@tanstack/react-router";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Target, Sparkles } from "lucide-react";
import { AnalysisHeader } from "@/components/analysis/AnalysisHeader";
import { ReadinessChart } from "@/components/charts/ReadinessChart";
import { useApp } from "@/context/AppContext";

export const Route = createFileRoute("/analysis/readiness")({
  component: ReadinessPage,
});

function ReadinessPage() {
  const { scores } = useApp();
  const overall = Math.round((scores.resume + scores.skill + scores.interview) / 3);

  const radarData = [
    { axis: "Skills", value: scores.skill, full: 100 },
    { axis: "Resume", value: scores.resume, full: 100 },
    { axis: "Interview", value: scores.interview, full: 100 },
    { axis: "Projects", value: 68, full: 100 },
    { axis: "Comm.", value: 74, full: 100 },
    { axis: "Aptitude", value: 62, full: 100 },
  ];

  const breakdown = [
    { label: "Skills", value: scores.skill, color: "from-brand to-brand-glow" },
    { label: "Resume", value: scores.resume, color: "from-amber to-amber-glow" },
    { label: "Interview", value: scores.interview, color: "from-violet to-brand-glow" },
    { label: "Projects", value: 68, color: "from-cyan to-emerald" },
    { label: "Communication", value: 74, color: "from-emerald to-cyan" },
    { label: "Aptitude", value: 62, color: "from-amber to-violet" },
  ];

  return (
    <div>
      <AnalysisHeader
        title="Placement Readiness"
        description="A combined view of every signal that hiring managers care about — in one chart."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-strong rounded-3xl p-6 flex flex-col items-center justify-center text-center lg:col-span-1">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
            Overall readiness
          </p>
          <ReadinessChart score={overall} />
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-emerald">
            <TrendingUp className="h-4 w-4" />
            +12 this week
          </div>
          <p className="mt-4 text-xs text-muted-foreground max-w-xs">
            You're ahead of 64% of candidates targeting Frontend Engineer roles.
          </p>
        </div>

        <div className="glass rounded-3xl p-6 lg:col-span-2">
          <h3 className="font-display text-lg mb-1">Skills radar</h3>
          <p className="text-xs text-muted-foreground mb-4">
            How balanced your readiness is across each dimension.
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="78%">
                <PolarGrid stroke="oklch(1 0 0 / 0.12)" />
                <PolarAngleAxis
                  dataKey="axis"
                  tick={{ fill: "oklch(0.85 0.01 250)", fontSize: 12 }}
                />
                <PolarRadiusAxis
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false}
                  stroke="oklch(1 0 0 / 0.1)"
                />
                <Radar
                  name="You"
                  dataKey="value"
                  stroke="oklch(0.78 0.22 270)"
                  strokeWidth={2}
                  fill="oklch(0.72 0.18 255)"
                  fillOpacity={0.35}
                />
                <Radar
                  name="Target"
                  dataKey="full"
                  stroke="oklch(0.78 0.22 70 / 0.6)"
                  strokeDasharray="4 4"
                  fill="transparent"
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        <div className="glass rounded-3xl p-6 lg:col-span-2">
          <h3 className="font-display text-lg mb-4">Breakdown</h3>
          <ul className="space-y-4">
            {breakdown.map((b) => (
              <li key={b.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-foreground">{b.label}</span>
                  <span className="text-xs text-muted-foreground">{b.value}/100</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${b.color}`}
                    style={{ width: `${b.value}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-display text-lg flex items-center gap-2 mb-4">
            <Target className="h-4 w-4 text-amber" />
            Next milestones
          </h3>
          <ul className="space-y-3">
            {[
              { t: "Lift Skills to 75", d: "≈ 12 hrs of focused study" },
              { t: "Resume to 85", d: "Apply 4 prioritized fixes" },
              { t: "Interview to 80", d: "Complete 3 mock sessions" },
            ].map((m) => (
              <li
                key={m.t}
                className="rounded-2xl p-3 bg-white/[0.03] ring-1 ring-border hover:bg-white/[0.05] transition-colors"
              >
                <div className="text-sm font-medium text-foreground">{m.t}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{m.d}</div>
              </li>
            ))}
          </ul>
          <button className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-violet text-primary-foreground py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity">
            <Sparkles className="h-4 w-4" />
            Build readiness plan
          </button>
        </div>
      </div>
    </div>
  );
}
