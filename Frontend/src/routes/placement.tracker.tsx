import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Building2 } from "lucide-react";
import { PlacementHeader } from "@/components/placement/PlacementHeader";

export const Route = createFileRoute("/placement/tracker")({
  component: TrackerPage,
});

type Status = "Applied" | "Phone Screen" | "Onsite" | "Offer" | "Rejected";
type Application = {
  id: string;
  company: string;
  role: string;
  date: string;
  status: Status;
};

const initial: Application[] = [
  { id: "a1", company: "Stripe", role: "Senior Frontend", date: "Apr 02", status: "Onsite" },
  { id: "a2", company: "Linear", role: "Frontend Engineer", date: "Apr 05", status: "Phone Screen" },
  { id: "a3", company: "Vercel", role: "Full-Stack", date: "Apr 08", status: "Applied" },
  { id: "a4", company: "Notion", role: "Product Engineer", date: "Mar 28", status: "Offer" },
  { id: "a5", company: "Figma", role: "UI Engineer", date: "Mar 30", status: "Rejected" },
  { id: "a6", company: "Airbnb", role: "Frontend", date: "Apr 10", status: "Applied" },
  { id: "a7", company: "Shopify", role: "Frontend", date: "Apr 11", status: "Phone Screen" },
];

const statuses: Status[] = ["Applied", "Phone Screen", "Onsite", "Offer", "Rejected"];

const statusColor: Record<Status, string> = {
  Applied: "from-cyan/20 to-cyan/5 ring-cyan/30 text-cyan",
  "Phone Screen": "from-brand/20 to-brand/5 ring-brand/30 text-brand",
  Onsite: "from-violet/20 to-violet/5 ring-violet/30 text-violet",
  Offer: "from-emerald/25 to-emerald/5 ring-emerald/40 text-emerald",
  Rejected: "from-amber/20 to-amber/5 ring-amber/30 text-amber",
};

function TrackerPage() {
  const [apps, setApps] = useState<Application[]>(initial);
  const [dragId, setDragId] = useState<string | null>(null);

  const move = (id: string, status: Status) =>
    setApps((a) => a.map((x) => (x.id === id ? { ...x, status } : x)));

  return (
    <div>
      <PlacementHeader
        title="Application Tracker"
        description="Drag applications across stages — keep every opportunity moving."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statuses.map((s) => {
          const list = apps.filter((a) => a.status === s);
          return (
            <div
              key={s}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragId) {
                  move(dragId, s);
                  setDragId(null);
                }
              }}
              className="glass rounded-3xl p-3 min-h-[420px]"
            >
              <div className="flex items-center justify-between px-2 mb-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  {s}
                </h3>
                <span className="text-[10px] rounded-full px-2 py-0.5 bg-white/5 text-muted-foreground">
                  {list.length}
                </span>
              </div>
              <div className="space-y-2">
                {list.map((a) => (
                  <div
                    key={a.id}
                    draggable
                    onDragStart={() => setDragId(a.id)}
                    className={`cursor-grab active:cursor-grabbing rounded-2xl p-3 bg-gradient-to-br ${statusColor[a.status]} ring-1`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] mb-1 opacity-80">
                      <Building2 className="h-3 w-3" /> {a.company}
                    </div>
                    <p className="text-sm font-medium text-foreground">{a.role}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">Applied {a.date}</p>
                  </div>
                ))}
                <button className="w-full flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] text-muted-foreground hover:text-foreground hover:bg-white/5 transition">
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
