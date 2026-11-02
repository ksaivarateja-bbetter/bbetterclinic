import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="BBETTER Ayurveda — Home">
      <span
        className={cn(
          "grid size-10 place-items-center rounded-full border",
          light ? "border-gold/60 text-gold" : "border-primary/20 text-primary",
        )}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M16 28c0-8 0-14 0-22" strokeLinecap="round" />
          <path d="M16 18c-5 0-9-3.5-9-9 5 0 9 3.5 9 9Z" />
          <path d="M16 14c4.5 0 8-3 8-8-4.5 0-8 3-8 8Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.45rem] font-semibold tracking-[0.04em]",
            light ? "text-primary-foreground" : "text-primary-deep",
          )}
        >
          BBETTER
        </span>
        <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.42em] text-gold">Ayurveda</span>
      </span>
    </Link>
  );
}
