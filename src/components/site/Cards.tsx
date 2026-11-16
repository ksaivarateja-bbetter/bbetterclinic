import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Bone,
  Brain,
  Clock,
  Flower2,
  Gauge,
  GraduationCap,
  Heart,
  HeartPulse,
  Leaf,
  MapPin,
  Moon,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Sun,
} from "lucide-react";
import { getBranch, getDoctor, SITE, type Branch, type Doctor } from "@/config/site";
import type { Therapy } from "@/data/therapies";
import type { ConcernIcon, TreatmentCategory } from "@/data/treatments";
import { concernsForCategory, type ConcernCategory, type HealthConcern } from "@/data/health-concerns";
import { Button } from "@/components/ui/button";
import { CallLink, DirectionsLink } from "./ContactLinks";

import { trackEvent } from "@/lib/analytics";

export function DoctorPortrait({ doctor, className = "" }: { doctor: Doctor; className?: string }) {
  if (doctor.photo) {
    return (
      <img
        src={doctor.photo}
        alt={`${doctor.name}, ${doctor.qualification}, BBETTER Ayurveda ${getBranch(doctor.branchId)?.shortName}`}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }
  // No clinic-supplied photo yet: elegant monogram, never a stock/generated face.
  return (
    <div
      className={`relative grid h-full w-full place-items-center overflow-hidden bg-forest ${className}`}
      role="img"
      aria-label={`${doctor.name} — photograph to be added`}
    >
      <span className="font-serif text-7xl text-gold/90">{doctor.firstName.charAt(0)}</span>
      <span className="absolute bottom-4 text-[0.65rem] uppercase tracking-[0.3em] text-primary-foreground/50">
        Photo coming soon
      </span>
    </div>
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const branch = getBranch(doctor.branchId)!;
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-card transition-shadow duration-500 hover:shadow-lift">
      <Link to="/doctors/$slug" params={{ slug: doctor.id }} className="block aspect-[4/5] overflow-hidden">
        <DoctorPortrait doctor={doctor} className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-3xl">
          <Link to="/doctors/$slug" params={{ slug: doctor.id }} className="hover:text-primary">
            {doctor.name}
          </Link>
        </h3>
        <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <GraduationCap className="size-4 text-gold" aria-hidden />
            <dt className="sr-only">Qualification</dt>
            <dd>{doctor.qualification}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-gold" aria-hidden />
            <dt className="sr-only">Experience</dt>
            <dd>{doctor.experienceLabel} experience</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-gold" aria-hidden />
            <dt className="sr-only">Branch</dt>
            <dd>{branch.shortName} Branch</dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          <Button asChild className="flex-1">
            <Link
              to="/book-appointment"
              search={{ doctor: doctor.id, branch: doctor.branchId }}
              onClick={() => trackEvent("doctor_selected", { doctor: doctor.id, branch: doctor.branchId, location: "doctor_card" })}
            >
              Book a Consultation
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/doctors/$slug" params={{ slug: doctor.id }}>
              Profile
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function TherapyCard({ therapy }: { therapy: Therapy }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow duration-500 hover:shadow-card">
      <Link to="/therapies/$slug" params={{ slug: therapy.slug }} className="block aspect-[4/3] overflow-hidden">
        <img
          src={therapy.image}
          alt={therapy.imageAlt}
          width={1024}
          height={768}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        {therapy.sanskrit && <p className="eyebrow mb-2 text-[0.62rem]">{therapy.sanskrit}</p>}
        <h3 className="text-2xl">{therapy.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{therapy.short}</p>
        <Link
          to="/therapies/$slug"
          params={{ slug: therapy.slug }}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
        >
          Learn More <ArrowRight className="size-4" aria-hidden />
          <span className="sr-only"> about {therapy.name}</span>
        </Link>
      </div>
    </article>
  );
}

export const CONCERN_ICONS: Record<ConcernIcon, typeof Bone> = {
  bone: Bone,
  leaf: Leaf,
  sparkles: Sparkles,
  activity: Activity,
  sun: Sun,
  heart: Heart,
  "heart-pulse": HeartPulse,
  gauge: Gauge,
  brain: Brain,
  moon: Moon,
  shield: ShieldPlus,
  flower: Flower2,
};
const ICONS = CONCERN_ICONS;

export function TreatmentCard({ t, index }: { t: TreatmentCategory; index: number }) {
  const Icon = ICONS[t.icon];
  return (
    <article className="group flex flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card">
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="font-serif text-2xl text-gold/70">{String.fromCharCode(65 + index)}</span>
      </div>
      <h3 className="mt-6 text-2xl">{t.name}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {t.conditions.map((c) => (
          <li key={c} className="rounded-full bg-muted px-3 py-1 text-xs text-foreground/80">
            {c}
          </li>
        ))}
      </ul>
      <Link
        to="/treatments/$slug"
        params={{ slug: t.slug }}
        className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
      >
        Explore Treatments <ArrowRight className="size-4" aria-hidden />
        <span className="sr-only"> for {t.name}</span>
      </Link>
    </article>
  );
}

/** Category card (home page): icon, name and its health concerns as chips. */
export function ConcernCategoryCard({ category, index }: { category: ConcernCategory; index: number }) {
  const Icon = CONCERN_ICONS[category.icon];
  const concerns = concernsForCategory(category.id);
  return (
    <article className="group flex flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card">
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="font-serif text-2xl text-gold/70">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-6 text-2xl">{category.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{category.intro}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {concerns.map((c) => (
          <li key={c.slug} className="font-ui rounded-full bg-muted px-3 py-1 text-xs text-foreground/80">
            {c.name}
          </li>
        ))}
      </ul>
      <Link
        to="/treatments/$slug"
        params={{ slug: category.page }}
        className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary transition-all hover:gap-2.5"
      >
        Explore {category.name} <ArrowRight className="size-4" aria-hidden />
      </Link>
    </article>
  );
}

/** Single health concern card: icon, name, short description, Learn More or consultation CTA. */
export function HealthConcernCard({ concern, icon }: { concern: HealthConcern; icon: ConcernIcon }) {
  const Icon = CONCERN_ICONS[icon];
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-gold/50 hover:shadow-card sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
          <Icon className="size-[1.1rem]" aria-hidden />
        </span>
        <h3 className="text-lg leading-snug">{concern.name}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{concern.short}</p>
      {concern.monitoring && (
        <p className="font-ui mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-soft px-2.5 py-1 text-[0.7rem] font-medium text-accent-foreground">
          <Stethoscope className="size-3" aria-hidden /> Continue medical monitoring
        </p>
      )}
      <div className="mt-auto pt-4">
        {concern.page ? (
          <Link
            to="/treatments/$slug"
            params={{ slug: concern.page }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
          >
            Learn More <ArrowRight className="size-4" aria-hidden />
            <span className="sr-only"> about {concern.name}</span>
          </Link>
        ) : (
          <Link
            to="/book-appointment"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
          >
            Ask Our Doctors <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}

export function ClinicCard({ branch }: { branch: Branch }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-card">
      <img
        src={branch.photo}
        alt={branch.photoAlt}
        width={1920}
        height={1440}
        loading="lazy"
        className="aspect-[16/9] w-full border-b object-cover"
      />
      <div className="flex flex-1 flex-col p-7 md:p-9">
        <p className="eyebrow mb-3">Hyderabad</p>
        <h3 className="text-3xl md:text-4xl">
          <Link to="/clinic/$slug" params={{ slug: branch.id }} className="hover:text-primary">
            {branch.name}
          </Link>
        </h3>
        <address className="mt-5 flex gap-3 not-italic text-sm leading-relaxed text-foreground/80">
          <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
          <span>
            {branch.addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </span>
        </address>
        <p className="mt-3 flex items-center gap-3 text-sm text-foreground/80">
          <Clock className="size-4 text-gold" aria-hidden /> {SITE.timings}
        </p>
        <div className="mt-5 border-t pt-5">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Doctors</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {branch.doctorIds.map((id) => {
              const d = getDoctor(id)!;
              return (
                <li key={id}>
                  <Link
                    to="/doctors/$slug"
                    params={{ slug: id }}
                    className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground hover:bg-sage/40"
                  >
                    {d.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-auto grid gap-2 pt-7 sm:grid-cols-3">
          <CallLink location={`clinic_${branch.id}`} size="sm" />
          <DirectionsLink href={branch.mapsUrl} branch={branch.id} size="sm" />
          <Button asChild size="sm">
            <Link to="/book-appointment" search={{ branch: branch.id }}>
              Book Appointment
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
