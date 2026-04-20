import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Sparkles, Bot, User } from "lucide-react";
import { PracticeHeader } from "@/components/practice/PracticeHeader";

export const Route = createFileRoute("/practice/mock-interview")({
  component: MockInterviewPage,
});

type Msg = { id: string; from: "ai" | "you"; text: string };

const seed: Msg[] = [
  {
    id: "1",
    from: "ai",
    text: "Hi! I'll be your interviewer today for a Senior Frontend Engineer loop. Let's start easy — walk me through a project you're proud of and your specific role on it.",
  },
];

const suggestions = [
  "Tell me about a time you optimized a slow page",
  "How do you decide between SSR and CSR?",
  "Explain the React reconciliation process",
];

const roles = ["Frontend Engineer", "Backend Engineer", "Fullstack", "Data Scientist"];
const levels = ["Junior", "Mid", "Senior", "Staff"];

function MockInterviewPage() {
  const [messages, setMessages] = useState<Msg[]>(seed);
  const [input, setInput] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [level, setLevel] = useState(levels[2]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const you: Msg = { id: crypto.randomUUID(), from: "you", text };
    const reply: Msg = {
      id: crypto.randomUUID(),
      from: "ai",
      text: "Good context. Now dig deeper — what was the specific bottleneck and how did you measure improvement after the change?",
    };
    setMessages((m) => [...m, you, reply]);
    setInput("");
  };

  return (
    <div>
      <PracticeHeader
        title="Mock Interview"
        description="Conversational practice — pick a role and level, then warm up with realistic questions."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
        <div className="glass-strong rounded-3xl p-6 flex flex-col h-[600px]">
          <div className="flex items-center gap-2 pb-4 border-b border-border">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan to-brand flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold">Mira · AI Interviewer</p>
              <p className="text-[10px] uppercase tracking-widest text-emerald">live · {role}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.from === "you" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center ${
                    m.from === "ai"
                      ? "bg-gradient-to-br from-cyan to-brand"
                      : "bg-gradient-to-br from-violet to-brand-glow"
                  }`}
                >
                  {m.from === "ai" ? (
                    <Bot className="h-3.5 w-3.5 text-primary-foreground" />
                  ) : (
                    <User className="h-3.5 w-3.5 text-primary-foreground" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.from === "ai"
                      ? "bg-white/[0.04] ring-1 ring-border"
                      : "bg-gradient-to-br from-cyan/15 to-brand/10 ring-1 ring-cyan/25"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-border">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-[11px] rounded-full px-2.5 py-1 bg-white/[0.04] ring-1 ring-border text-muted-foreground hover:text-foreground hover:ring-cyan/40 transition"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your answer..."
                className="flex-1 h-11 rounded-full bg-secondary/60 border border-border px-4 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
              />
              <button
                type="submit"
                className="h-11 w-11 rounded-full bg-gradient-to-br from-cyan to-brand text-primary-foreground flex items-center justify-center hover:opacity-90"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="glass rounded-2xl p-5">
            <p className="text-[10px] uppercase tracking-widest text-cyan mb-3">Session</p>
            <label className="text-xs text-muted-foreground">Target role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 w-full h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            >
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <label className="text-xs text-muted-foreground mt-3 block">Seniority</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="mt-1 w-full h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
            >
              {levels.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-amber" />
              <p className="text-sm font-semibold">Tips</p>
            </div>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>• Use STAR: situation, task, action, result.</li>
              <li>• Quantify outcomes — numbers beat adjectives.</li>
              <li>• Ask one clarifying question before answering.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
