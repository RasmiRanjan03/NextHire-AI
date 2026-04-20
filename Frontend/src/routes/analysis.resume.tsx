import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { AnalysisHeader } from "@/components/analysis/AnalysisHeader";

export const Route = createFileRoute("/analysis/resume")({
  component: ResumeAnalyzerPage,
});

const keywordMatches = [
  { word: "React", matched: true },
  { word: "TypeScript", matched: true },
  { word: "REST APIs", matched: true },
  { word: "CI/CD", matched: false },
  { word: "Jest", matched: false },
  { word: "Tailwind", matched: true },
  { word: "Accessibility", matched: false },
  { word: "Performance", matched: true },
];

const suggestions = [
  {
    title: "Quantify your impact",
    body: "3 of your bullets are descriptive. Add metrics like '%', 'users' or 'ms' to strengthen them.",
    severity: "high" as const,
  },
  {
    title: "Add missing keywords",
    body: "Include 'CI/CD', 'Jest' and 'Accessibility' — they appear in 8 of 10 target job descriptions.",
    severity: "high" as const,
  },
  {
    title: "Tighten your summary",
    body: "Your summary is 78 words. Aim for 35–50 words focused on outcomes.",
    severity: "medium" as const,
  },
  {
    title: "Reorder sections",
    body: "Move 'Projects' above 'Education' — recruiters scan for proof of work first.",
    severity: "low" as const,
  },
];

function ResumeAnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const ats = 78;
  const matchPct = Math.round(
    (keywordMatches.filter((k) => k.matched).length / keywordMatches.length) * 100,
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files?.[0];
    if (f) setFile(f);
  };

  return (
    <div>
      <AnalysisHeader
        title="Resume Analyzer"
        description="Upload your resume to get an ATS score, keyword match and prioritized fixes."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Upload + scores */}
        <div className="lg:col-span-1 space-y-5">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            className={`glass rounded-3xl p-8 text-center cursor-pointer transition-all ${
              drag ? "ring-2 ring-brand/50 bg-brand/5" : "hover:bg-white/5"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              hidden
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-violet glow-brand">
              {file ? (
                <FileText className="h-6 w-6 text-primary-foreground" />
              ) : (
                <UploadCloud className="h-6 w-6 text-primary-foreground" />
              )}
            </div>
            {file ? (
              <>
                <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">Click to replace</p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-foreground">Drop your resume here</p>
                <p className="mt-1 text-xs text-muted-foreground">PDF, DOC or DOCX up to 5 MB</p>
              </>
            )}
          </div>

          <div className="glass-strong rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">ATS score</p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="font-display text-5xl gradient-text-brand">{ats}</span>
              <span className="text-sm text-muted-foreground">/ 100</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-violet"
                style={{ width: `${ats}%` }}
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Strong — passes most parsers. Address the 4 suggestions to push past 90.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Keyword match</p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="font-display text-3xl">{matchPct}%</span>
              <span className="text-sm text-muted-foreground">vs target JD</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {keywordMatches.map((k) => (
                <span
                  key={k.word}
                  className={`text-xs px-2.5 py-1 rounded-full ring-1 ${
                    k.matched
                      ? "bg-emerald/10 text-emerald ring-emerald/30"
                      : "bg-amber/10 text-amber ring-amber/30 line-through opacity-80"
                  }`}
                >
                  {k.word}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="glass rounded-3xl p-6 lg:col-span-2">
          <h3 className="font-display text-lg flex items-center gap-2 mb-1">
            <Lightbulb className="h-4 w-4 text-amber" />
            Prioritized suggestions
          </h3>
          <p className="text-xs text-muted-foreground mb-5">
            Apply these top to bottom — they're ordered by impact on your score.
          </p>

          <ul className="space-y-3">
            {suggestions.map((s, i) => {
              const sev =
                s.severity === "high"
                  ? "bg-amber/10 text-amber ring-amber/30"
                  : s.severity === "medium"
                    ? "bg-cyan/10 text-cyan ring-cyan/30"
                    : "bg-emerald/10 text-emerald ring-emerald/30";
              return (
                <li
                  key={s.title}
                  className="rounded-2xl p-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors ring-1 ring-border"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-semibold">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <h4 className="text-sm font-semibold text-foreground">{s.title}</h4>
                        <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full ring-1 ${sev}`}>
                          {s.severity}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl p-4 bg-emerald/10 ring-1 ring-emerald/25">
              <div className="flex items-center gap-2 text-emerald text-xs uppercase tracking-widest">
                <CheckCircle2 className="h-3.5 w-3.5" /> Strengths
              </div>
              <p className="mt-2 text-sm text-foreground">
                Strong project section, consistent formatting, action verbs throughout.
              </p>
            </div>
            <div className="rounded-2xl p-4 bg-amber/10 ring-1 ring-amber/25">
              <div className="flex items-center gap-2 text-amber text-xs uppercase tracking-widest">
                <AlertCircle className="h-3.5 w-3.5" /> Watch outs
              </div>
              <p className="mt-2 text-sm text-foreground">
                Missing metrics, gaps in keywords, summary too long.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
