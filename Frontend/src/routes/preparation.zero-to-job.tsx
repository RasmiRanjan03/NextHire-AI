import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Rocket, Target, Trophy, Zap } from "lucide-react";
import { PreparationHeader } from "@/components/preparation/PreparationHeader";

export const Route = createFileRoute("/preparation/zero-to-job")({
  component: ZeroToJobPage,
});

const sprints = [
  {
    id: 30,
    label: "Day 30",
    title: "Foundations Locked",
    icon: Zap,
    color: "emerald",
    goals: [
      "Daily DSA habit established",
      "Resume score 80+",
      "1 portfolio project shipped",
    ],
  },
  {
    id: 60,
    label: "Day 60",
    title: "Interview Ready",
    icon: Target,
    color: "amber",
    goals: [
      "System design fundamentals",
      "5 mock interviews complete",
      "2 portfolio projects shipped",
    ],
  },
  {
    id: 90,
    label: "Day 90",
    title: "Offer in Hand",
    icon: Trophy,
    color: "violet",
    goals: [
      "25 applications submitted",
      "Onsite loops cleared",
      "Negotiating final offers",
    ],
  },
];

const colorMap: Record<string, { grad: string; text: string; ring: string }> = {
  emerald: { grad: "from-emerald to-cyan", text: "text-emerald", ring: "ring-emerald/40" },
  amber: { grad: "from-amber to-amber-glow", text: "text-amber", ring: "ring-amber/40" },
  violet: { grad: "from-violet to-brand-glow", text: "text-violet", ring: "ring-violet/40" },
};

function ZeroToJobPage() {
  const [active, setActive] = useState(30);
  const currentDay = 14;
  const target = active;
  const progress = Math.min(100, Math.round((currentDay / target) * 100));

  return (
    <div>
      <PreparationHeader
        title="Zero to Job Mode"
        description="An aggressive 30/60/90 plan for serious candidates. Every day has a purpose."
      />

      <div className="glass-strong rounded-3xl p-6 mb-5 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-violet/10 pointer-events-none" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-violet text-primary-foreground shadow-lg">
            <Rocket className="h-7 w-7" strokeWidth={2.25} />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-widest text-brand mb-1">Day {currentDay}</p>
            <h2 className="font-display text-2xl">You're on day {currentDay} of your sprint</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {progress}% toward your day-{target} milestone. Keep showing up.
            </p>
            <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden max-w-xl">
              <div
                className="h-full bg-gradient-to-r from-brand via-violet to-emerald transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Streak</p>
            <p className="font-display text-3xl">12</p>
            <p className="text-xs text-muted-foreground">days</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-5">
        {sprints.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`flex-1 rounded-2xl p-4 text-left transition-all ring-1 ${
              active === s.id
                ? `glass-strong ${colorMap[s.color].ring}`
                : "glass ring-border hover:ring-white/20"
            }`}
          >
            <p className={`text-[10px] uppercase tracking-widest ${colorMap[s.color].text} mb-1`}>
              {s.label}
            </p>
            <p className="font-display text-base">{s.title}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {sprints.map((s) => {
          const Icon = s.icon;
          const c = colorMap[s.color];
          const isActive = active === s.id;
          return (
            <div
              key={s.id}
              className={`glass rounded-3xl p-6 transition-all ${
                isActive ? `ring-1 ${c.ring}` : ""
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${c.grad} text-primary-foreground shadow-lg mb-4`}
              >
                <Icon className="h-5 w-5" strokeWidth={2.25} />
              </div>
              <p className={`text-[10px] uppercase tracking-widest ${c.text} mb-1`}>{s.label}</p>
              <h3 className="font-display text-xl mb-4">{s.title}</h3>
              <ul className="space-y-2">
                {s.goals.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-2.5 text-sm rounded-xl p-2.5 bg-white/[0.02] ring-1 ring-border"
                  >
                    <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${c.text} bg-current`} />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
