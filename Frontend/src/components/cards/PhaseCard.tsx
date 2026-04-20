import type { LucideIcon } from "lucide-react";

type Props = {
  index: number;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "brand" | "amber" | "cyan" | "violet";
};

const accentMap = {
  brand: {
    glow: "shadow-[0_0_60px_-15px_oklch(0.72_0.18_255_/_0.6)]",
    icon: "from-brand to-brand-glow",
    badge: "text-brand",
    ring: "ring-brand/30",
  },
  amber: {
    glow: "shadow-[0_0_60px_-15px_oklch(0.78_0.22_70_/_0.6)]",
    icon: "from-amber to-amber-glow",
    badge: "text-amber",
    ring: "ring-amber/30",
  },
  cyan: {
    glow: "shadow-[0_0_60px_-15px_oklch(0.78_0.16_195_/_0.5)]",
    icon: "from-cyan to-emerald",
    badge: "text-cyan",
    ring: "ring-cyan/30",
  },
  violet: {
    glow: "shadow-[0_0_60px_-15px_oklch(0.7_0.22_300_/_0.55)]",
    icon: "from-violet to-brand-glow",
    badge: "text-violet",
    ring: "ring-violet/30",
  },
};

export function PhaseCard({ index, title, description, icon: Icon, accent }: Props) {
  const a = accentMap[accent];
  return (
    <div
      className={`group relative glass rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:${a.glow} hover:ring-1 hover:${a.ring}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${a.icon} text-primary-foreground shadow-lg`}
        >
          <Icon className="h-6 w-6" strokeWidth={2.25} />
        </div>
        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${a.badge}`}>
          0{index}
        </span>
      </div>
      <h3 className="text-xl font-display text-foreground mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground/80">
        <span className={`inline-block h-1 w-8 rounded-full bg-gradient-to-r ${a.icon}`} />
        Phase {index} of 4
      </div>
    </div>
  );
}
