import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-violet shadow-[0_0_20px_oklch(0.72_0.18_255_/_0.5)] transition-transform group-hover:scale-105">
        <Sparkles className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg tracking-tight text-foreground">NextHire</span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">AI</span>
      </div>
    </Link>
  );
}
