import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Bookmark, Search } from "lucide-react";
import { PracticeHeader } from "@/components/practice/PracticeHeader";

export const Route = createFileRoute("/practice/questions")({
  component: QuestionsPage,
});

type Q = {
  id: string;
  question: string;
  topic: string;
  company: string;
  role: string;
  difficulty: "Easy" | "Medium" | "Hard";
  asked: number;
};

const bank: Q[] = [
  { id: "1", question: "Explain how the event loop works in JavaScript.", topic: "JavaScript", company: "Google", role: "Frontend", difficulty: "Medium", asked: 412 },
  { id: "2", question: "Design a URL shortener like bit.ly.", topic: "System Design", company: "Amazon", role: "Backend", difficulty: "Hard", asked: 380 },
  { id: "3", question: "Find the longest substring without repeating characters.", topic: "DSA", company: "Meta", role: "Fullstack", difficulty: "Medium", asked: 521 },
  { id: "4", question: "What's the difference between var, let and const?", topic: "JavaScript", company: "Microsoft", role: "Frontend", difficulty: "Easy", asked: 612 },
  { id: "5", question: "Tell me about a time you disagreed with your manager.", topic: "Behavioral", company: "Amazon", role: "Any", difficulty: "Medium", asked: 290 },
  { id: "6", question: "Implement a debounce function.", topic: "JavaScript", company: "Stripe", role: "Frontend", difficulty: "Medium", asked: 340 },
  { id: "7", question: "Design Instagram's feed.", topic: "System Design", company: "Meta", role: "Fullstack", difficulty: "Hard", asked: 215 },
  { id: "8", question: "Explain CAP theorem with examples.", topic: "Distributed Systems", company: "Google", role: "Backend", difficulty: "Hard", asked: 178 },
  { id: "9", question: "Write SQL to find the second highest salary.", topic: "SQL", company: "Microsoft", role: "Backend", difficulty: "Easy", asked: 455 },
];

const companies = ["All", "Google", "Meta", "Amazon", "Microsoft", "Stripe"];
const topics = ["All", "JavaScript", "DSA", "System Design", "SQL", "Behavioral", "Distributed Systems"];

const diffColor: Record<Q["difficulty"], string> = {
  Easy: "text-emerald bg-emerald/10",
  Medium: "text-amber bg-amber/10",
  Hard: "text-violet bg-violet/15",
};

function QuestionsPage() {
  const [company, setCompany] = useState("All");
  const [topic, setTopic] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return bank.filter(
      (q) =>
        (company === "All" || q.company === company) &&
        (topic === "All" || q.topic === topic) &&
        (search === "" || q.question.toLowerCase().includes(search.toLowerCase()))
    );
  }, [company, topic, search]);

  const toggleSave = (id: string) => {
    setSaved((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div>
      <PracticeHeader
        title="Question Bank"
        description="Real questions sourced from real interviews. Filter, search and save the ones to revisit."
      />

      <div className="glass rounded-2xl p-4 mb-5 flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full h-10 rounded-xl bg-secondary/60 border border-border pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
          />
        </div>
        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
        >
          {companies.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="h-10 rounded-xl bg-secondary/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan/40"
        >
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="glass-strong rounded-3xl divide-y divide-border overflow-hidden">
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No questions match your filters.
          </div>
        )}
        {filtered.map((q) => (
          <div key={q.id} className="p-5 hover:bg-white/[0.02] transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-0.5 ${diffColor[q.difficulty]}`}
                  >
                    {q.difficulty}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-cyan">
                    {q.company}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {q.topic} · {q.role}
                  </span>
                </div>
                <p className="text-sm">{q.question}</p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  Asked {q.asked} times in the last year
                </p>
              </div>
              <button
                onClick={() => toggleSave(q.id)}
                className={`shrink-0 h-9 w-9 rounded-xl flex items-center justify-center ring-1 transition ${
                  saved.has(q.id)
                    ? "bg-amber/15 text-amber ring-amber/40"
                    : "ring-border text-muted-foreground hover:text-foreground"
                }`}
                aria-label="Save question"
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={saved.has(q.id) ? "currentColor" : "none"}
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
