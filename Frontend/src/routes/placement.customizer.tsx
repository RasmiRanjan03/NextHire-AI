import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Wand2, CheckCircle2, AlertCircle } from "lucide-react";
import { PlacementHeader } from "@/components/placement/PlacementHeader";

export const Route = createFileRoute("/placement/customizer")({
  component: CustomizerPage,
});

const baseResume = `Frontend engineer with 4 years building React apps. Shipped products used by 1M+ users.
Skills: React, TypeScript, Tailwind, Node, Postgres.
Experience: Lumen Labs (2022-Now), Northwind Apps (2020-2022).`;

const sampleJD = `We are hiring a Senior Frontend Engineer with deep React + Next.js experience.
You will own performance, accessibility (a11y) and design systems work. Bonus: GraphQL, Storybook, Playwright.`;

function CustomizerPage() {
  const [jd, setJd] = useState(sampleJD);
  const [tuned, setTuned] = useState(false);

  const keywords = useMemo(() => {
    const tokens = jd
      .toLowerCase()
      .match(/[a-z][a-z+.#-]*/g)
      ?.filter((t) => t.length > 2) ?? [];
    const freq = new Map<string, number>();
    tokens.forEach((t) => freq.set(t, (freq.get(t) ?? 0) + 1));
    const stop = new Set(["the", "and", "for", "with", "you", "are", "will", "our", "have"]);
    return [...freq.entries()]
      .filter(([k]) => !stop.has(k))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([k]) => k);
  }, [jd]);

  const matched = keywords.filter((k) => baseResume.toLowerCase().includes(k));
  const missing = keywords.filter((k) => !baseResume.toLowerCase().includes(k));
  const score = Math.round((matched.length / Math.max(keywords.length, 1)) * 100);

  return (
    <div>
      <PlacementHeader
        title="Resume Customizer"
        description="Drop a job description and we'll rewrite your resume bullets to match the role."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="glass rounded-3xl p-5">
          <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Job description</p>
          <textarea
            value={jd}
            onChange={(e) => {
              setJd(e.target.value);
              setTuned(false);
            }}
            rows={10}
            className="w-full rounded-2xl bg-black/30 border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
          />
          <button
            onClick={() => setTuned(true)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold bg-gradient-to-r from-cyan to-brand text-primary-foreground hover:opacity-90"
          >
            <Wand2 className="h-3.5 w-3.5" /> Tune my resume
          </button>
        </div>

        <div className="glass rounded-3xl p-5">
          <p className="text-[10px] uppercase tracking-widest text-emerald mb-2">Keyword match</p>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display text-4xl">{score}%</span>
            <span className="text-xs text-muted-foreground">alignment</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden mb-4">
            <div
              className="h-full bg-gradient-to-r from-emerald to-cyan transition-all"
              style={{ width: `${score}%` }}
            />
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-emerald mb-1.5">Matched</p>
              <div className="flex flex-wrap gap-1.5">
                {matched.map((k) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1 text-[11px] rounded-full px-2 py-0.5 bg-emerald/10 text-emerald ring-1 ring-emerald/30"
                  >
                    <CheckCircle2 className="h-3 w-3" /> {k}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-amber mb-1.5">Missing</p>
              <div className="flex flex-wrap gap-1.5">
                {missing.map((k) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1 text-[11px] rounded-full px-2 py-0.5 bg-amber/10 text-amber ring-1 ring-amber/30"
                  >
                    <AlertCircle className="h-3 w-3" /> {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {tuned && (
        <div className="glass-strong rounded-3xl p-6">
          <p className="text-[10px] uppercase tracking-widest text-violet mb-3">Tuned bullets</p>
          <ul className="space-y-2.5 text-sm">
            <li className="rounded-xl bg-black/20 ring-1 ring-violet/20 p-3">
              Led <strong className="text-violet">React</strong> + <strong className="text-violet">Next.js</strong>{" "}
              migration that improved Lighthouse perf score from 62 → 94 across 8 routes.
            </li>
            <li className="rounded-xl bg-black/20 ring-1 ring-violet/20 p-3">
              Owned <strong className="text-violet">accessibility</strong> sweep — closed 47 axe issues; site reached WCAG 2.1 AA.
            </li>
            <li className="rounded-xl bg-black/20 ring-1 ring-violet/20 p-3">
              Built component library in <strong className="text-violet">Storybook</strong> with{" "}
              <strong className="text-violet">Playwright</strong> visual regression tests on every PR.
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
