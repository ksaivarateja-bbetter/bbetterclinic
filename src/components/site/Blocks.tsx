import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, ImageIcon, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  to?: string;
  params?: Record<string, string>;
}

export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-1.5 text-xs", light ? "text-primary-foreground/70" : "text-muted-foreground")}>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3 opacity-60" aria-hidden />}
            {c.to && i < items.length - 1 ? (
              <Link to={c.to as never} params={c.params as never} className="hover:text-gold">
                {c.label}
              </Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined} className={light ? "text-primary-foreground" : "text-foreground"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-forest">
      <div className="container-page py-14 md:py-20">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-8 max-w-3xl animate-fade-up">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="text-4xl leading-[1.08] text-primary-foreground md:text-6xl">{title}</h1>
          {intro && <div className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">{intro}</div>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  as: As = "h2",
}: {
  eyebrow?: string;
  title: string;
  sub?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <As className="text-3xl leading-[1.12] md:text-5xl">{title}</As>
      {sub && <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{sub}</p>}
    </div>
  );
}

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function PhotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gold/50 bg-gold-soft/50 p-6 text-center",
        className,
      )}
      role="img"
      aria-label={`${label} — photograph coming soon`}
    >
      <ImageIcon className="size-6 text-gold" aria-hidden />
      <p className="font-serif text-lg text-primary-deep">{label}</p>
      <p className="text-xs text-muted-foreground">Photograph coming soon</p>
    </div>
  );
}

export function MedicalNote({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <aside className={cn("flex gap-3 rounded-2xl border border-gold/40 bg-gold-soft/60 p-5 text-sm leading-relaxed", className)}>
      <Info className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
      <div>
        {children ?? (
          <p>
            <strong className="font-semibold text-primary-deep">Please note:</strong> Treatment suitability varies by
            patient. Every recommendation follows an individual assessment of your medical history and the doctor's
            clinical judgement. Ayurvedic care does not replace emergency or necessary conventional medical care, and you
            should not stop prescribed medicines without your treating doctor's advice.
          </p>
        )}
      </div>
    </aside>
  );
}
