import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Calendar, Plus } from "lucide-react";
import { PreparationHeader } from "@/components/preparation/PreparationHeader";

export const Route = createFileRoute("/preparation/planner")({
  component: PlannerPage,
});

type Task = { id: string; title: string; tag: string; done: boolean };

const initialDaily: Task[] = [
  { id: "d1", title: "30 min DSA — array problems", tag: "DSA", done: true },
  { id: "d2", title: "Read 1 system design article", tag: "Design", done: true },
  { id: "d3", title: "Push commit to portfolio repo", tag: "Project", done: false },
  { id: "d4", title: "Review 1 STAR story aloud", tag: "Behavioral", done: false },
  { id: "d5", title: "Apply to 2 jobs", tag: "Placement", done: false },
];

const initialWeekly: Task[] = [
  { id: "w1", title: "Complete 1 mock interview", tag: "Practice", done: false },
  { id: "w2", title: "Ship 1 portfolio feature", tag: "Project", done: false },
  { id: "w3", title: "Re-take SQL diagnostic", tag: "Assessment", done: false },
  { id: "w4", title: "Update resume with new project", tag: "Resume", done: true },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const todayIndex = 2;

function PlannerPage() {
  const [daily, setDaily] = useState(initialDaily);
  const [weekly, setWeekly] = useState(initialWeekly);

  const toggle = (list: "daily" | "weekly", id: string) => {
    const setter = list === "daily" ? setDaily : setWeekly;
    setter((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const dailyDone = daily.filter((t) => t.done).length;
  const weeklyDone = weekly.filter((t) => t.done).length;

  return (
    <div>
      <PreparationHeader
        title="Task Planner"
        description="Daily and weekly checklists. Small consistent moves compound into offers."
      />

      <div className="glass-strong rounded-3xl p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald" />
            <h3 className="font-display text-base">This week</h3>
          </div>
          <span className="text-xs text-muted-foreground">Week 14 · April</span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d, i) => {
            const isToday = i === todayIndex;
            const past = i < todayIndex;
            return (
              <div
                key={d}
                className={`rounded-2xl p-3 text-center ring-1 transition-all ${
                  isToday
                    ? "bg-gradient-to-br from-emerald/20 to-cyan/10 ring-emerald/40"
                    : past
                      ? "bg-white/[0.02] ring-border opacity-60"
                      : "bg-white/[0.02] ring-border"
                }`}
              >
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{d}</p>
                <p className={`font-display text-lg mt-1 ${isToday ? "text-emerald" : ""}`}>
                  {12 + i}
                </p>
                <div className="mt-2 flex justify-center gap-0.5">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className={`h-1 w-1 rounded-full ${
                        past || (isToday && dot < 2) ? "bg-emerald" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TaskList
          title="Today"
          subtitle={`${dailyDone} of ${daily.length} complete`}
          tasks={daily}
          onToggle={(id) => toggle("daily", id)}
          accent="emerald"
        />
        <TaskList
          title="This week"
          subtitle={`${weeklyDone} of ${weekly.length} complete`}
          tasks={weekly}
          onToggle={(id) => toggle("weekly", id)}
          accent="cyan"
        />
      </div>
    </div>
  );
}

function TaskList({
  title,
  subtitle,
  tasks,
  onToggle,
  accent,
}: {
  title: string;
  subtitle: string;
  tasks: Task[];
  onToggle: (id: string) => void;
  accent: "emerald" | "cyan";
}) {
  const grad = accent === "emerald" ? "from-emerald to-cyan" : "from-cyan to-emerald";
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-lg">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <button className="h-8 w-8 inline-flex items-center justify-center rounded-full glass hover:bg-white/10 transition">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
      <ul className="space-y-2">
        {tasks.map((t) => (
          <li
            key={t.id}
            className="flex items-center gap-3 rounded-xl p-3 bg-white/[0.02] hover:bg-white/[0.04] ring-1 ring-border transition-colors"
          >
            <button
              onClick={() => onToggle(t.id)}
              className={`h-5 w-5 rounded-md flex items-center justify-center transition-all ${
                t.done
                  ? `bg-gradient-to-br ${grad} text-primary-foreground`
                  : "ring-1 ring-border hover:ring-emerald"
              }`}
            >
              {t.done && <Check className="h-3 w-3" strokeWidth={3} />}
            </button>
            <span
              className={`flex-1 text-sm ${t.done ? "line-through text-muted-foreground" : ""}`}
            >
              {t.title}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {t.tag}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
