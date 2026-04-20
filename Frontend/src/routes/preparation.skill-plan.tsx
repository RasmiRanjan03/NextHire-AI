import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Flame, TrendingUp } from "lucide-react";
import { PreparationHeader } from "@/components/preparation/PreparationHeader";

export const Route = createFileRoute("/preparation/skill-plan")({
  component: SkillPlanPage,
});

const skills = [
  { name: "System Design", current: 28, target: 75, hours: 12 },
  { name: "Data Structures", current: 62, target: 85, hours: 8 },
  { name: "React Performance", current: 70, target: 90, hours: 6 },
  { name: "SQL Joins", current: 55, target: 80, hours: 5 },
  { name: "Behavioral STAR", current: 42, target: 80, hours: 4 },
];

const weekTasks = [
  { id: "w1", text: "Read DDIA chapters 1–3", skill: "System Design", done: true },
  { id: "w2", text: "Solve 8 medium array problems", skill: "Data Structures", done: true },
  { id: "w3", text: "Profile and optimize a React list", skill: "React Performance", done: false },
  { id: "w4", text: "5 LeetCode SQL medium problems", skill: "SQL Joins", done: false },
  { id: "w5", text: "Write 4 STAR stories with metrics", skill: "Behavioral STAR", done: false },
  { id: "w6", text: "Design URL shortener — submit for review", skill: "System Design", done: false },
];

function SkillPlanPage() {
  const [tasks, setTasks] = useState(weekTasks);
  const completed = tasks.filter((t) => t.done).length;

  return (
    <div>
      <PreparationHeader
        title="Skill Improvement Plan"
        description="Generated from your skill gaps. Each week focuses on closing the highest-impact gaps."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="glass-strong rounded-3xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-lg">Skill targets</h3>
              <p className="text-xs text-muted-foreground">Current vs your 6-week target</p>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-emerald inline-flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> +18% this month
            </span>
          </div>
          <ul className="space-y-5">
            {skills.map((s) => (
              <li key={s.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span>{s.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {s.current}% → <span className="text-emerald">{s.target}%</span> · {s.hours}h
                  </span>
                </div>
                <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald to-cyan"
                    style={{ width: `${s.current}%` }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 h-3 w-px bg-foreground/60"
                    style={{ left: `${s.target}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Flame className="h-4 w-4 text-amber" />
            <h3 className="font-display text-lg">This week</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            {completed} of {tasks.length} tasks complete
          </p>
          <div className="h-2 rounded-full bg-muted overflow-hidden mb-5">
            <div
              className="h-full bg-gradient-to-r from-emerald to-cyan"
              style={{ width: `${(completed / tasks.length) * 100}%` }}
            />
          </div>
          <div className="rounded-2xl p-4 bg-gradient-to-br from-emerald/15 to-cyan/10 ring-1 ring-emerald/25">
            <p className="text-xs uppercase tracking-widest text-emerald mb-1">Focus</p>
            <p className="font-display text-lg">System Design</p>
            <p className="text-xs text-muted-foreground mt-1">
              Highest-impact gap for your target role.
            </p>
          </div>
        </div>
      </div>

      <div className="glass-strong rounded-3xl p-6">
        <h3 className="font-display text-lg mb-4">Weekly task list</h3>
        <ul className="space-y-2">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center gap-3 rounded-xl p-3 bg-white/[0.02] hover:bg-white/[0.04] ring-1 ring-border transition-colors"
            >
              <button
                onClick={() =>
                  setTasks((prev) =>
                    prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x))
                  )
                }
                className={`h-5 w-5 rounded-md flex items-center justify-center transition-all ${
                  t.done
                    ? "bg-gradient-to-br from-emerald to-cyan text-primary-foreground"
                    : "ring-1 ring-border hover:ring-emerald"
                }`}
              >
                {t.done && <Check className="h-3 w-3" strokeWidth={3} />}
              </button>
              <span
                className={`flex-1 text-sm ${
                  t.done ? "line-through text-muted-foreground" : "text-foreground"
                }`}
              >
                {t.text}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                {t.skill}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
