import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { getTherapy, THERAPIES, THERAPY_SUPERVISION_NOTE } from "@/data/therapies";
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
  const others = THERAPIES.filter((x) => x.slug !== t.slug).slice(0, 4);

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
            <h2>About {t.name}</h2>
            {t.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2>Traditional background</h2>
            <p>{t.background}</p>
            <h2>What the procedure involves</h2>
            <ol className="not-prose mt-6 space-y-4">
              {t.procedure.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-serif text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="pt-1.5">{step}</span>
                </li>
              ))}
            </ol>
            <h2>Practitioner supervision</h2>
            <p>
              {t.name} is carried out by trained therapists at BBETTER Ayurveda under the supervision of our MD
              Ayurveda doctors. The doctor decides the preparation, duration and number of sessions, and may change or
              stop the plan based on how you respond.
            </p>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-card p-7 shadow-soft">
              <h3 className="flex items-center gap-2 text-2xl">
                <CheckCircle2 className="size-5 text-primary" aria-hidden /> May be considered for
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                {t.consideredFor.map((c) => (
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
                <AlertTriangle className="size-5 text-gold" aria-hidden /> Precautions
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
        <MedicalNote className="mt-14" />
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Explore" title="Other Ayurvedic Therapies" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <TherapyCard key={o.slug} therapy={o} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
