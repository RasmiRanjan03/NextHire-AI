import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Code2, ListChecks, Play, Timer } from "lucide-react";
import { AnalysisHeader } from "@/components/analysis/AnalysisHeader";

export const Route = createFileRoute("/analysis/assessment")({
  component: AssessmentPage,
});

const mcqs = [
  {
    q: "Which hook would you use to memoize an expensive computation in React?",
    options: ["useEffect", "useMemo", "useRef", "useCallback"],
    correct: 1,
  },
  {
    q: "Big-O of binary search on a sorted array of n elements?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
    correct: 2,
  },
  {
    q: "Which CSS unit is relative to the root font size?",
    options: ["em", "rem", "vh", "%"],
    correct: 1,
  },
];

const starterCode = `// Two Sum — return indices of two numbers that add up to target.
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (map.has(need)) return [map.get(need), i];
    map.set(nums[i], i);
  }
  return [];
}
`;

function AssessmentPage() {
  const [tab, setTab] = useState<"mcq" | "code">("mcq");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [code, setCode] = useState(starterCode);

  const score = mcqs.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0);

  return (
    <div>
      <AnalysisHeader
        title="Assessment"
        description="Take a focused MCQ round or solve a coding challenge to benchmark your level."
      />

      <div className="glass rounded-2xl p-1.5 inline-flex mb-5">
        <button
          onClick={() => setTab("mcq")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
            tab === "mcq"
              ? "bg-gradient-to-r from-brand/25 to-violet/15 text-foreground ring-1 ring-brand/40"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ListChecks className="h-4 w-4" />
          MCQ Round
        </button>
        <button
          onClick={() => setTab("code")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
            tab === "code"
              ? "bg-gradient-to-r from-brand/25 to-violet/15 text-foreground ring-1 ring-brand/40"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Code2 className="h-4 w-4" />
          Coding Test
        </button>
      </div>

      {tab === "mcq" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="glass rounded-3xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg">Frontend fundamentals · 3 questions</h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground glass rounded-full px-3 py-1.5">
                <Timer className="h-3.5 w-3.5 text-amber" />
                09:42 left
              </span>
            </div>

            <ul className="space-y-5">
              {mcqs.map((q, i) => (
                <li key={i} className="rounded-2xl p-4 bg-white/[0.02] ring-1 ring-border">
                  <p className="text-sm font-medium text-foreground mb-3">
                    <span className="text-brand mr-2">Q{i + 1}.</span>
                    {q.q}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      const selected = answers[i] === oi;
                      const correct = submitted && oi === q.correct;
                      const wrong = submitted && selected && oi !== q.correct;
                      return (
                        <button
                          key={oi}
                          onClick={() => !submitted && setAnswers((a) => ({ ...a, [i]: oi }))}
                          className={`text-left text-sm rounded-xl px-3 py-2.5 ring-1 transition-all ${
                            correct
                              ? "bg-emerald/15 text-emerald ring-emerald/40"
                              : wrong
                                ? "bg-destructive/15 text-destructive ring-destructive/40"
                                : selected
                                  ? "bg-brand/15 text-foreground ring-brand/40"
                                  : "bg-white/[0.02] text-foreground ring-border hover:bg-white/[0.04]"
                          }`}
                        >
                          <span className="inline-block w-5 text-muted-foreground">
                            {String.fromCharCode(65 + oi)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {Object.keys(answers).length} of {mcqs.length} answered
              </span>
              {submitted ? (
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setAnswers({});
                  }}
                  className="rounded-xl bg-secondary text-foreground px-4 py-2 text-sm font-medium hover:opacity-90"
                >
                  Retake
                </button>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  disabled={Object.keys(answers).length !== mcqs.length}
                  className="rounded-xl bg-gradient-to-r from-brand to-violet text-primary-foreground px-4 py-2 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                >
                  Submit
                </button>
              )}
            </div>
          </div>

          <div className="glass-strong rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Live score
            </p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="font-display text-5xl gradient-text-brand">
                {submitted ? score : "—"}
              </span>
              <span className="text-sm text-muted-foreground">/ {mcqs.length}</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-violet transition-all"
                style={{ width: submitted ? `${(score / mcqs.length) * 100}%` : "0%" }}
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              {submitted
                ? score === mcqs.length
                  ? "Perfect — you nailed it."
                  : "Solid — review the misses to lock the concepts in."
                : "Submit to see your performance breakdown."}
            </p>

            <div className="mt-5 space-y-2">
              {mcqs.map((q, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Question {i + 1}</span>
                  {submitted ? (
                    answers[i] === q.correct ? (
                      <span className="inline-flex items-center gap-1 text-emerald">
                        <Check className="h-3 w-3" /> Correct
                      </span>
                    ) : (
                      <span className="text-destructive">Wrong</span>
                    )
                  ) : (
                    <span className={answers[i] !== undefined ? "text-brand" : "text-muted-foreground"}>
                      {answers[i] !== undefined ? "Answered" : "Pending"}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="glass rounded-3xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg">Two Sum</h3>
              <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald/10 text-emerald ring-1 ring-emerald/30">
                Easy
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Given an array of integers <code className="text-brand">nums</code> and an integer{" "}
              <code className="text-brand">target</code>, return indices of the two numbers such
              that they add up to <code className="text-brand">target</code>.
            </p>
            <div className="mt-4 rounded-2xl bg-white/[0.03] ring-1 ring-border p-4 font-mono text-xs leading-relaxed text-muted-foreground">
              <div>
                <span className="text-foreground">Input:</span> nums = [2,7,11,15], target = 9
              </div>
              <div>
                <span className="text-foreground">Output:</span> [0, 1]
              </div>
              <div className="mt-2">
                <span className="text-foreground">Explanation:</span> nums[0] + nums[1] == 9.
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["O(n) time", "O(n) space", "Hash map"].map((c) => (
                <span
                  key={c}
                  className="text-xs text-center px-3 py-1.5 rounded-full bg-brand/10 text-brand ring-1 ring-brand/25"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald/70" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">two-sum.js</span>
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand to-violet text-primary-foreground px-3 py-1.5 text-xs font-semibold hover:opacity-90">
                <Play className="h-3 w-3" /> Run
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 min-h-[280px] bg-transparent text-foreground font-mono text-xs p-4 outline-none resize-none leading-relaxed"
            />
            <div className="border-t border-border px-4 py-3 bg-white/[0.02] text-xs text-muted-foreground font-mono">
              <span className="text-emerald">✓</span> 4 / 4 test cases passing · 84 ms
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
