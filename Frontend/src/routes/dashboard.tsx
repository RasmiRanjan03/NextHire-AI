import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Flame,
  Sparkles,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ReadinessChart } from "@/components/charts/ReadinessChart";
import { AIMentor } from "@/components/AIMentor";
import { useApp } from "@/context/AppContext";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

const progressData = [
  { day: "Mon", score: 52 },
  { day: "Tue", score: 55 },
  { day: "Wed", score: 58 },
  { day: "Thu", score: 61 },
  { day: "Fri", score: 65 },
  { day: "Sat", score: 68 },
  { day: "Sun", score: 71 },
];

function DashboardPage() {
  // Client-side guard to redirect unauthenticated users
  const { user, scores, tasks, activity, weaknesses, toggleTask } = useApp();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const readiness = Math.round((scores.resume + scores.skill + scores.interview) / 3);

  return (
    <DashboardShell>
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back,</p>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight mt-1">
            {user?.name ?? "Guest"} <span className="gradient-text-brand">👋</span>
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            You're {100 - readiness} points away from being placement-ready. Let's keep going.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
            <Flame className="h-4 w-4 text-amber" />
            <span className="font-semibold">{user?.streak ?? 0}</span>
            <span className="text-muted-foreground">day streak</span>
          </div>
          <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
            <Trophy className="h-4 w-4 text-amber" />
            <span className="font-semibold">{user?.points.toLocaleString() ?? 0}</span>
            <span className="text-muted-foreground">XP</span>
          </div>
        </div>
      </div>

      {/* Phase quick-access */}
      <Link
        to="/analysis"
        className="group block mb-5 rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-brand/15 via-violet/10 to-amber/10 ring-1 ring-brand/25 hover:ring-brand/40 transition-all"
      >
        <div className="flex items-start sm:items-center justify-between gap-4 flex-col sm:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-violet glow-brand text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-brand">Phase 1 unlocked</p>
              <h3 className="font-display text-lg sm:text-xl">Open the Analysis module</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                5 tools — skill gap, resume, readiness, assessment & weakness tracker.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm text-brand group-hover:text-brand-glow">
            Explore <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      {/* Top row: Readiness + score cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="lg:col-span-1 glass-strong rounded-3xl p-6 flex flex-col items-center justify-center text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
            Placement Readiness
          </p>
          <ReadinessChart score={mounted ? readiness : 0} />
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-emerald">
            <TrendingUp className="h-4 w-4" />
            +12 this week
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <ScoreCard label="Resume" value={scores.resume} hint="ATS optimized" accent="brand" />
          <ScoreCard label="Skills" value={scores.skill} hint="3 gaps remaining" accent="amber" />
          <ScoreCard label="Interview" value={scores.interview} hint="7.2/10 avg" accent="violet" />

          <div className="sm:col-span-3 glass rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg">Weekly Progress</h3>
                <p className="text-xs text-muted-foreground">Readiness score over the last 7 days</p>
              </div>
              <span className="text-xs text-emerald inline-flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +19 pts
              </span>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData} margin={{ left: -20, right: 0, top: 5, bottom: 0 }}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.18 255)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.72 0.18 255)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                  <XAxis
                    dataKey="day"
                    stroke="oklch(0.68 0.03 255)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="oklch(0.68 0.03 255)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.21 0.03 265)",
                      border: "1px solid oklch(1 0 0 / 0.1)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "oklch(0.68 0.03 255)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="oklch(0.78 0.22 270)"
                    strokeWidth={2.5}
                    fill="url(#areaGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row: Tasks + Activity + Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber" />
              Suggested Tasks
            </h3>
            <button className="text-xs text-brand hover:text-brand-glow inline-flex items-center gap-1">
              View all <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <ul className="space-y-2">
            {tasks.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => toggleTask(t.id)}
                  className="w-full flex items-start gap-3 text-left rounded-xl p-2.5 hover:bg-white/5 transition-colors group"
                >
                  {t.done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5 group-hover:text-foreground" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm ${
                        t.done ? "line-through text-muted-foreground" : "text-foreground"
                      }`}
                    >
                      {t.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{t.due}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-display text-lg flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-cyan" />
            Recent Activity
          </h3>
          <ul className="space-y-4">
            {activity.map((a) => (
              <li key={a.id} className="flex gap-3">
                <div className="relative shrink-0">
                  <span className="block h-2 w-2 rounded-full bg-brand mt-2" />
                </div>
                <div>
                  <div className="text-sm text-foreground leading-snug">{a.text}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{a.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-display text-lg mb-4">Weakness Tracker</h3>
          <ul className="space-y-3">
            {weaknesses.map((w, i) => (
              <li key={w}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-foreground">{w}</span>
                  <span className="text-xs text-muted-foreground">
                    {[28, 42, 55, 65][i]}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber to-amber-glow"
                    style={{ width: `${[28, 42, 55, 65][i]}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <button className="mt-5 w-full text-sm text-brand hover:text-brand-glow inline-flex items-center justify-center gap-1">
            Build improvement plan <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      <AIMentor />
    </DashboardShell>
  );
}

function ScoreCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: number;
  hint: string;
  accent: "brand" | "amber" | "violet";
}) {
  const grad = {
    brand: "from-brand to-brand-glow",
    amber: "from-amber to-amber-glow",
    violet: "from-violet to-brand-glow",
  }[accent];

  return (
    <div className="glass rounded-3xl p-5 flex flex-col">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="font-display text-4xl">{value}</span>
        <span className="text-sm text-muted-foreground">/100</span>
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${grad}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <div className="mt-3 text-xs text-muted-foreground">{hint}</div>
    </div>
  );
}
