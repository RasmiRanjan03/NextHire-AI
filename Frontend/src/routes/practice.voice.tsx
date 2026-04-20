import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mic, Square, Play, RotateCcw, Volume2 } from "lucide-react";
import { PracticeHeader } from "@/components/practice/PracticeHeader";

export const Route = createFileRoute("/practice/voice")({
  component: VoicePage,
});

const prompts = [
  "Tell me about yourself in 60 seconds.",
  "Why do you want to work here?",
  "Describe your most challenging bug — and how you fixed it.",
  "Where do you see yourself in 3 years?",
];

const metrics = [
  { label: "Pace", value: 78, color: "from-emerald to-cyan", note: "138 wpm — well-paced" },
  { label: "Clarity", value: 84, color: "from-cyan to-brand", note: "Strong articulation" },
  { label: "Filler words", value: 62, color: "from-amber to-amber-glow", note: "8 \"um\" / minute" },
  { label: "Confidence", value: 71, color: "from-violet to-brand-glow", note: "Steady tone" },
];

function VoicePage() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [hasTake, setHasTake] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (recording) {
      timer.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    } else if (timer.current) {
      window.clearInterval(timer.current);
    }
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [recording]);

  const start = () => {
    setSeconds(0);
    setRecording(true);
    setHasTake(false);
  };
  const stop = () => {
    setRecording(false);
    setHasTake(true);
  };
  const reset = () => {
    setSeconds(0);
    setHasTake(false);
    setRecording(false);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div>
      <PracticeHeader
        title="Voice Interview"
        description="Speak your answers naturally — we analyse pace, clarity and filler words."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
        <div className="glass-strong rounded-3xl p-8 flex flex-col items-center justify-center text-center min-h-[520px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-cyan/5 pointer-events-none" />
          <p className="text-[10px] uppercase tracking-widest text-cyan mb-3">
            Question {promptIdx + 1} of {prompts.length}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl max-w-xl mb-10 relative">
            {prompts[promptIdx]}
          </h2>

          <div className="relative mb-8">
            <div
              className={`absolute inset-0 rounded-full ${
                recording ? "animate-ping bg-brand/30" : ""
              }`}
            />
            <button
              onClick={recording ? stop : start}
              className={`relative h-28 w-28 rounded-full flex items-center justify-center text-primary-foreground shadow-2xl transition-all ${
                recording
                  ? "bg-gradient-to-br from-amber to-brand scale-110"
                  : "bg-gradient-to-br from-cyan to-brand hover:scale-105"
              }`}
            >
              {recording ? <Square className="h-9 w-9" /> : <Mic className="h-10 w-10" />}
            </button>
          </div>

          <div className="font-mono text-3xl tabular-nums mb-2">
            {mm}:{ss}
          </div>
          <p className="text-xs text-muted-foreground mb-8">
            {recording ? "Listening…" : hasTake ? "Take recorded" : "Tap the mic to begin"}
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPromptIdx((i) => (i - 1 + prompts.length) % prompts.length)}
              className="rounded-xl px-4 py-2 text-xs glass hover:bg-white/10"
            >
              Previous
            </button>
            <button
              disabled={!hasTake}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs bg-gradient-to-r from-cyan to-brand text-primary-foreground disabled:opacity-40"
            >
              <Play className="h-3 w-3" /> Play back
            </button>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs glass hover:bg-white/10"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
            <button
              onClick={() => setPromptIdx((i) => (i + 1) % prompts.length)}
              className="rounded-xl px-4 py-2 text-xs glass hover:bg-white/10"
            >
              Next
            </button>
          </div>
        </div>

        <aside className="glass rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Volume2 className="h-4 w-4 text-cyan" />
            <h3 className="font-display text-lg">Live feedback</h3>
          </div>
          <ul className="space-y-4">
            {metrics.map((m) => (
              <li key={m.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span>{m.label}</span>
                  <span className="text-xs text-muted-foreground">{m.value}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${m.color} transition-all`}
                    style={{ width: `${m.value}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">{m.note}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl p-4 bg-gradient-to-br from-cyan/15 to-brand/10 ring-1 ring-cyan/25">
            <p className="text-[10px] uppercase tracking-widest text-cyan mb-1">Coach note</p>
            <p className="text-xs text-muted-foreground">
              Slow down by 10% in the opening sentence — it sets a confident tone.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
