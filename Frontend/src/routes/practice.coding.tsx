import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Play, Check, X, Clock, Cpu } from "lucide-react";
import { PracticeHeader } from "@/components/practice/PracticeHeader";

export const Route = createFileRoute("/practice/coding")({
  component: CodingPage,
});

const problems = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    tags: ["Array", "Hash Map"],
    statement:
      "Given an array of integers and a target, return the indices of the two numbers that add up to the target.",
    examples: [
      { in: "nums = [2,7,11,15], target = 9", out: "[0,1]" },
      { in: "nums = [3,2,4], target = 6", out: "[1,2]" },
    ],
  },
  {
    id: "valid-parens",
    title: "Valid Parentheses",
    difficulty: "Easy",
    tags: ["Stack"],
    statement: "Determine if the input string of brackets is valid.",
    examples: [{ in: '"()[]{}"', out: "true" }],
  },
  {
    id: "lru",
    title: "LRU Cache",
    difficulty: "Medium",
    tags: ["Design", "Hash Map"],
    statement: "Design a data structure that supports get/put with O(1) average time.",
    examples: [{ in: "capacity = 2", out: "LRUCache" }],
  },
];

const starter = `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
`;

const tests = [
  { name: "[2,7,11,15] / 9", pass: true },
  { name: "[3,2,4] / 6", pass: true },
  { name: "[3,3] / 6", pass: true },
  { name: "Empty array", pass: false },
];

const diffColor: Record<string, string> = {
  Easy: "text-emerald bg-emerald/10",
  Medium: "text-amber bg-amber/10",
  Hard: "text-violet bg-violet/15",
};

function CodingPage() {
  const [active, setActive] = useState(problems[0]);
  const [code, setCode] = useState(starter);
  const [ran, setRan] = useState(false);
  const passed = tests.filter((t) => t.pass).length;

  return (
    <div>
      <PracticeHeader
        title="Coding Practice"
        description="Real interview problems — write, run and ship in a single workspace."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5">
        <aside className="glass rounded-3xl p-4 h-fit">
          <p className="text-[10px] uppercase tracking-widest text-cyan mb-3 px-2">Problems</p>
          <ul className="space-y-1">
            {problems.map((p) => {
              const isActive = active.id === p.id;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      setActive(p);
                      setRan(false);
                    }}
                    className={`w-full text-left rounded-xl px-3 py-2.5 transition ${
                      isActive
                        ? "bg-gradient-to-r from-cyan/20 to-brand/10 ring-1 ring-cyan/30"
                        : "hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm font-medium">{p.title}</span>
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-widest rounded-full px-1.5 py-0.5 ${diffColor[p.difficulty]}`}
                    >
                      {p.difficulty}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div className="glass-strong rounded-3xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-2xl">{active.title}</h2>
              <span
                className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 ${diffColor[active.difficulty]}`}
              >
                {active.difficulty}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {active.tags.map((t) => (
                <span
                  key={t}
                  className="text-[10px] rounded-full px-2 py-0.5 bg-white/[0.04] ring-1 ring-border text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              {active.statement}
            </p>

            <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Examples</p>
            <div className="space-y-2 mb-5">
              {active.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl p-3 bg-white/[0.02] ring-1 ring-border font-mono text-xs"
                >
                  <div className="text-muted-foreground">in:  {ex.in}</div>
                  <div className="text-emerald">out: {ex.out}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3 bg-white/[0.02] ring-1 ring-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" /> Time limit
                </div>
                <div className="font-display text-lg mt-1">2 s</div>
              </div>
              <div className="rounded-xl p-3 bg-white/[0.02] ring-1 ring-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Cpu className="h-3 w-3" /> Memory
                </div>
                <div className="font-display text-lg mt-1">256 MB</div>
              </div>
            </div>
          </div>

          <div className="glass-strong rounded-3xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] uppercase tracking-widest text-cyan">solution.js</p>
              <button
                onClick={() => setRan(true)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold bg-gradient-to-r from-cyan to-brand text-primary-foreground hover:opacity-90"
              >
                <Play className="h-3 w-3" /> Run tests
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 min-h-[260px] w-full rounded-2xl bg-black/40 border border-border p-4 font-mono text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-cyan/40 leading-relaxed"
            />

            {ran && (
              <div className="mt-4 rounded-2xl p-4 bg-white/[0.02] ring-1 ring-border">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold">
                    {passed}/{tests.length} tests passed
                  </p>
                  <span
                    className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 ${
                      passed === tests.length
                        ? "bg-emerald/15 text-emerald"
                        : "bg-amber/15 text-amber"
                    }`}
                  >
                    {passed === tests.length ? "All green" : "Needs work"}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {tests.map((t) => (
                    <li
                      key={t.name}
                      className="flex items-center gap-2 text-xs rounded-lg px-2.5 py-1.5 bg-white/[0.02]"
                    >
                      {t.pass ? (
                        <Check className="h-3.5 w-3.5 text-emerald" strokeWidth={3} />
                      ) : (
                        <X className="h-3.5 w-3.5 text-amber" strokeWidth={3} />
                      )}
                      <span className={t.pass ? "" : "text-amber"}>{t.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
