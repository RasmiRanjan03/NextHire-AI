import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Copy, Sparkles } from "lucide-react";
import { PlacementHeader } from "@/components/placement/PlacementHeader";

export const Route = createFileRoute("/placement/cover-letter")({
  component: CoverLetterPage,
});

const tones = ["Confident", "Friendly", "Formal", "Enthusiastic"] as const;
type Tone = (typeof tones)[number];

function CoverLetterPage() {
  const [company, setCompany] = useState("Stripe");
  const [role, setRole] = useState("Senior Frontend Engineer");
  const [highlights, setHighlights] = useState(
    "Cut p95 dashboard render from 4.2s to 800ms\nLed Vite migration\nMentored 3 juniors"
  );
  const [tone, setTone] = useState<Tone>("Confident");
  const [generated, setGenerated] = useState(false);

  const letter = `Dear ${company} Hiring Team,

I'm applying for the ${role} role and I'm excited about the chance to help build the financial infrastructure the internet runs on.

Over the last four years I've been the kind of frontend engineer who treats performance and design polish as features. ${highlights
    .split("\n")
    .filter(Boolean)
    .map((h) => `I ${h.toLowerCase()}.`)
    .join(" ")}

What draws me to ${company} specifically is the obsession with developer experience and craft. I'd love to bring the same standards to your platform.

Looking forward to talking.

— Alex Morgan`;

  return (
    <div>
      <PlacementHeader
        title="Cover Letter Generator"
        description="A tailored letter in seconds — pick the tone, paste your wins, ship it."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-5">
        <div className="glass rounded-3xl p-5 space-y-4">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Company</p>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Role</p>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Highlights</p>
            <textarea
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              rows={5}
              className="w-full rounded-xl bg-secondary/60 border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Tone</p>
            <div className="flex flex-wrap gap-1.5">
              {tones.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`text-xs rounded-full px-3 py-1.5 ring-1 transition ${
                    tone === t
                      ? "bg-brand/20 text-foreground ring-brand/40"
                      : "ring-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setGenerated(true)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-brand to-violet text-primary-foreground hover:opacity-90"
          >
            <Sparkles className="h-4 w-4" /> Generate letter
          </button>
        </div>

        <div className="glass-strong rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand" />
              <p className="text-[10px] uppercase tracking-widest text-brand">{tone} draft</p>
            </div>
            <button className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              <Copy className="h-3 w-3" /> Copy
            </button>
          </div>
          {generated ? (
            <div className="rounded-2xl bg-white text-zinc-900 p-8 shadow-2xl whitespace-pre-wrap text-sm leading-relaxed font-mono">
              {letter}
            </div>
          ) : (
            <div className="rounded-2xl bg-black/20 ring-1 ring-border p-12 text-center text-sm text-muted-foreground">
              Fill in the fields and hit <span className="text-brand">Generate letter</span> to see your draft.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
