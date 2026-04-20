type Props = {
  score: number;
  size?: number;
  stroke?: number;
  label?: string;
};

export function ReadinessChart({ score, size = 220, stroke = 14, label }: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.72 0.18 255)" />
            <stop offset="50%" stopColor="oklch(0.7 0.22 300)" />
            <stop offset="100%" stopColor="oklch(0.78 0.22 70)" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="oklch(1 0 0 / 0.08)"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#readinessGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.25,1,0.5,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-5xl gradient-text-brand leading-none">{score}</span>
        <span className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {label ?? "Readiness"}
        </span>
      </div>
    </div>
  );
}
