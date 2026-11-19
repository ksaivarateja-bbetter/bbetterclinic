import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BRANCH_AVAILABILITY_NOTE,
  getTherapy,
  THERAPIES,
  THERAPY_DISCLAIMER,
  THERAPY_SUPERVISION_NOTE,
  WHY_CHOOSE_INTRO,
  WHY_CHOOSE_POINTS,
} from "@/data/therapies";
import { BRANCHES, SITE } from "@/config/site";
import { getTreatment } from "@/data/treatments";
import { breadcrumbLd, jsonLd, seo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, MedicalNote, Section, SectionHeading } from "@/components/site/Blocks";
import { TherapyCard } from "@/components/site/Cards";
import { WhatsAppLink } from "@/components/site/ContactLinks";
import { CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/therapies/$slug")({
  loader: ({ params }) => {
    const therapy = getTherapy(params.slug);
    if (!therapy) throw notFound();
    return { therapy };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Therapy not found | BBETTER Ayurveda" }, { name: "robots", content: "noindex" }] };
    const t = loaderData.therapy;
    return {
      ...seo({ title: t.seoTitle, description: t.seoDescription, path: `/therapies/${t.slug}` }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "MedicalTherapy",
          name: t.name,
          description: t.short,
          relevantSpecialty: "Ayurveda",
        }),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Therapies", path: "/therapies" },
          { name: t.name, path: `/therapies/${t.slug}` },
        ]),
      ],
    };
  },
  component: TherapyPage,
});

function TherapyPage() {
  const { therapy: t } = Route.useLoaderData();
  const others = t.relatedTherapies
    .map((slug) => THERAPIES.find((x) => x.slug === slug))
    .filter((x): x is (typeof THERAPIES)[number] => Boolean(x))
    .slice(0, 4);

  return (
    <>
      <section className="bg-texture">
        <div className="container-page py-12 md:py-16">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Therapies", to: "/therapies" }, { label: t.name }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-up">
              {t.sanskrit && <p className="eyebrow">{t.sanskrit}</p>}
              <h1 className="mt-4 text-5xl md:text-6xl">{t.name} Therapy</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.short}</p>
              <p className="mt-6 flex gap-3 rounded-2xl bg-secondary p-4 text-sm text-secondary-foreground">
                <ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden />
                {THERAPY_SUPERVISION_NOTE}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/book-appointment">Book a Consultation</Link>
                </Button>
                <WhatsAppLink
                  location={`therapy_${t.slug}`}
                  size="lg"
                  message={`Hello BBETTER Ayurveda, I would like to know more about ${t.name}. Please share the consultation details.`}
                >
                  Ask about {t.name}
                </WhatsAppLink>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <img src={t.image} alt={t.imageAlt} width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <article className="prose-clinic max-w-none">
            <h2>{t.introHeading}</h2>
            {t.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {t.extra && (
              <>
                <h2>{t.extra.heading}</h2>
                <p>{t.extra.intro}</p>
                {t.extra.items.map((it) => (
                  <div key={it.title}>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                  </div>
                ))}
                {t.extra.note && <p>{t.extra.note}</p>}
              </>
            )}
            <h2>How Is {t.name} Performed?</h2>
            {t.procedureIntro && <p>{t.procedureIntro}</p>}
            <ol className="not-prose mt-6 space-y-5">
              {t.procedure.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-serif text-primary-foreground">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-foreground/85">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2>Traditional Ayurvedic Purpose</h2>
            {t.purpose.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {t.benefits && (
              <>
                <h2>{t.benefits.heading}</h2>
                {t.benefits.intro && <p>{t.benefits.intro}</p>}
                {t.benefits.items && (
                  <ul>
                    {t.benefits.items.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {t.benefits.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {t.benefits.note && <p><em>{t.benefits.note}</em></p>}
              </>
            )}
            <h2>Frequently Asked Questions</h2>
            {t.faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-card p-7 shadow-soft">
              <h3 className="flex items-center gap-2 text-2xl">
                <CheckCircle2 className="size-5 text-primary" aria-hidden /> {t.suitabilityHeading}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                {t.suitability.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">Suitability is decided only after individual assessment.</p>
            </div>
            <div className="rounded-3xl border border-gold/40 bg-gold-soft/60 p-7">
              <h3 className="flex items-center gap-2 text-2xl">
                <AlertTriangle className="size-5 text-gold" aria-hidden /> {t.precautionsHeading}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                {t.precautions.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            {t.relatedTreatments.length > 0 && (
              <div className="rounded-3xl bg-card p-7 shadow-soft">
                <h3 className="text-xl">Related consultation areas</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {t.relatedTreatments.map((slug) => {
                    const tr = getTreatment(slug);
                    return tr ? (
                      <li key={slug}>
                        <Link to="/treatments/$slug" params={{ slug }} className="text-primary hover:underline">
                          {tr.name}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            )}
          </aside>
        </div>
        <MedicalNote className="mt-14">
          <p>
            <strong className="font-semibold text-primary-deep">Medical Disclaimer:</strong> {THERAPY_DISCLAIMER}
          </p>
        </MedicalNote>
      </Section>

      <Section className="bg-surface">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our approach" title="Why Choose BBETTER Ayurveda?" sub={WHY_CHOOSE_INTRO} />
            <ul className="-mt-4 space-y-3 text-foreground/85">
              {WHY_CHOOSE_POINTS.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Visit Our Clinics in Hyderabad</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {BRANCHES.map((b) => (
                <div key={b.id} className="rounded-3xl bg-card p-6 shadow-soft">
                  <h3 className="text-xl">
                    <Link to="/clinic/$slug" params={{ slug: b.id }} className="hover:text-primary">
                      BBETTER Ayurveda – {b.shortName}
                    </Link>
                  </h3>
                  <p className="mt-3 flex gap-2 text-sm text-foreground/85">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {b.addressFull}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-foreground/85">{BRANCH_AVAILABILITY_NOTE}</p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-2"><Clock className="size-4 text-primary" aria-hidden /> Clinic timings: {SITE.timings}</span>
              <a href={SITE.telHref} className="flex items-center gap-2 text-primary hover:underline"><Phone className="size-4" aria-hidden /> Appointments: {SITE.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Explore" title="Related Ayurvedic Therapies" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <TherapyCard key={o.slug} therapy={o} />
          ))}
        </div>
      </Section>
      <CtaBand
        title="Find the Right Ayurvedic Therapy for Your Needs"
        text="Every individual has different health requirements. Consult our experienced Ayurvedic doctors to understand your condition and explore appropriate traditional treatment options. Visit BBETTER Ayurveda at Kukatpally or Nallagandla, Hyderabad."
      />
    </>
  );
}
