import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Plus, Trash2 } from "lucide-react";
import { PlacementHeader } from "@/components/placement/PlacementHeader";

export const Route = createFileRoute("/placement/resume-builder")({
  component: ResumeBuilderPage,
});

type Experience = { id: string; role: string; company: string; period: string; bullets: string };

function ResumeBuilderPage() {
  const [name, setName] = useState("Alex Morgan");
  const [title, setTitle] = useState("Frontend Engineer");
  const [email, setEmail] = useState("alex@nexthire.ai");
  const [phone, setPhone] = useState("+1 (415) 555-0142");
  const [summary, setSummary] = useState(
    "Frontend engineer with 4 years building performant React apps. Shipped products used by 1M+ users at Series B startups."
  );
  const [skills, setSkills] = useState("React, TypeScript, Next.js, Node.js, GraphQL, Tailwind, Postgres");
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: "e1",
      role: "Frontend Engineer",
      company: "Lumen Labs",
      period: "2022 — Present",
      bullets:
        "Reduced p95 dashboard render from 4.2s to 800ms via memoization + Web Workers.\nLed migration from CRA to Vite, cutting CI build time by 62%.\nMentored 3 juniors; built internal component library used across 4 squads.",
    },
    {
      id: "e2",
      role: "Junior Developer",
      company: "Northwind Apps",
      period: "2020 — 2022",
      bullets:
        "Built customer onboarding flow that lifted activation by 18%.\nOwned A/B testing harness on top of GrowthBook.",
    },
  ]);

  const addExp = () =>
    setExperiences((e) => [
      ...e,
      { id: `e${Date.now()}`, role: "Role", company: "Company", period: "Year — Year", bullets: "" },
    ]);
  const removeExp = (id: string) => setExperiences((e) => e.filter((x) => x.id !== id));
  const updateExp = (id: string, patch: Partial<Experience>) =>
    setExperiences((e) => e.map((x) => (x.id === id ? { ...x, ...patch } : x)));

  return (
    <div>
      <PlacementHeader
        title="Resume Builder"
        description="Edit on the left, see your recruiter-ready resume update live on the right."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Editor */}
        <div className="glass rounded-3xl p-6 space-y-5">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Header</p>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Full name" value={name} onChange={setName} />
              <Field label="Title" value={title} onChange={setTitle} />
              <Field label="Email" value={email} onChange={setEmail} />
              <Field label="Phone" value={phone} onChange={setPhone} />
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Summary</p>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={3}
              className="w-full rounded-xl bg-secondary/60 border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            />
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-cyan mb-2">Skills</p>
            <input
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] uppercase tracking-widest text-cyan">Experience</p>
              <button
                onClick={addExp}
                className="inline-flex items-center gap-1 text-xs text-cyan hover:text-brand"
              >
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="rounded-2xl bg-black/20 ring-1 ring-border p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={exp.role}
                      onChange={(e) => updateExp(exp.id, { role: e.target.value })}
                      className="flex-1 h-8 rounded-lg bg-secondary/60 border border-border px-2 text-sm"
                    />
                    <button
                      onClick={() => removeExp(exp.id)}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-amber"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={exp.company}
                      onChange={(e) => updateExp(exp.id, { company: e.target.value })}
                      className="h-8 rounded-lg bg-secondary/60 border border-border px-2 text-sm"
                    />
                    <input
                      value={exp.period}
                      onChange={(e) => updateExp(exp.id, { period: e.target.value })}
                      className="h-8 rounded-lg bg-secondary/60 border border-border px-2 text-sm"
                    />
                  </div>
                  <textarea
                    value={exp.bullets}
                    onChange={(e) => updateExp(exp.id, { bullets: e.target.value })}
                    rows={3}
                    placeholder="One bullet per line"
                    className="w-full rounded-lg bg-secondary/60 border border-border p-2 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="glass-strong rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] uppercase tracking-widest text-emerald">Live preview</p>
            <button className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs bg-gradient-to-r from-emerald to-cyan text-primary-foreground">
              <Download className="h-3 w-3" /> Export PDF
            </button>
          </div>
          <div className="rounded-2xl bg-white text-zinc-900 p-8 shadow-2xl min-h-[600px] text-sm leading-relaxed">
            <h2 className="text-2xl font-bold tracking-tight">{name}</h2>
            <p className="text-zinc-600">{title}</p>
            <p className="text-xs text-zinc-500 mt-1">
              {email} · {phone}
            </p>
            <hr className="my-4 border-zinc-200" />
            <Section title="Summary">
              <p>{summary}</p>
            </Section>
            <Section title="Skills">
              <p className="text-zinc-700">{skills}</p>
            </Section>
            <Section title="Experience">
              <div className="space-y-4">
                {experiences.map((e) => (
                  <div key={e.id}>
                    <div className="flex items-baseline justify-between">
                      <p className="font-semibold">
                        {e.role} · <span className="text-zinc-700">{e.company}</span>
                      </p>
                      <span className="text-xs text-zinc-500">{e.period}</span>
                    </div>
                    <ul className="mt-1 list-disc pl-5 text-zinc-700 text-[13px]">
                      {e.bullets
                        .split("\n")
                        .filter(Boolean)
                        .map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
      />
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h3 className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}
