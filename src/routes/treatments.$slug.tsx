import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, Stethoscope } from "lucide-react";
import { concernsForPage } from "@/data/health-concerns";
import { getTreatment, TREATMENTS } from "@/data/treatments";
import { getTherapy } from "@/data/therapies";
import { DOCTORS } from "@/config/site";
import { breadcrumbLd, seo } from "@/lib/seo";
import { getJointHealthPage } from "@/data/joint-health";
import { JointHealthPage } from "@/components/site/JointHealthPage";
import { getDigestiveHealthPage } from "@/data/digestive-health";
import { DigestiveHealthPage } from "@/components/site/DigestiveHealthPage";
import { getHeartHealthPage } from "@/data/heart-health";
import { HeartHealthPage } from "@/components/site/HeartHealthPage";
import { getMetabolicHealthPage } from "@/data/metabolic-health";
import { MetabolicHealthPage } from "@/components/site/MetabolicHealthPage";
import { getSkinHealthPage } from "@/data/skin-health";
import { SkinHealthPage } from "@/components/site/SkinHealthPage";
import { getNeurologicalHealthPage } from "@/data/neurological-health";
import { NeurologicalHealthPage } from "@/components/site/NeurologicalHealthPage";
import { getSleepWellnessPage } from "@/data/sleep-wellness";
import { SleepWellnessPage } from "@/components/site/SleepWellnessPage";
import { getMensHealthPage } from "@/data/mens-health";
import { MensHealthPage } from "@/components/site/MensHealthPage";
import { getHairWomensHealthPage } from "@/data/hair-womens-health";
import { HairWomensHealthPage } from "@/components/site/HairWomensHealthPage";
import { Button } from "@/components/ui/button";
import { MedicalNote, PageHeader, Section, SectionHeading } from "@/components/site/Blocks";
import { DoctorCard, TherapyCard } from "@/components/site/Cards";
import { CallLink } from "@/components/site/ContactLinks";
import { CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/treatments/$slug")({
  loader: ({ params }) => {
    const treatment = getTreatment(params.slug);
    if (!treatment) throw notFound();
    return { treatment };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Page not found | BBETTER Ayurveda" }, { name: "robots", content: "noindex" }] };
    const t = loaderData.treatment;
    const metadata = seo({ title: t.seoTitle, description: t.seoDescription, path: `/treatments/${t.slug}` });
    return {
      ...metadata,
      scripts: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Treatments", path: "/treatments" },
          ...(t.slug !== "joint-musculoskeletal-health" && getJointHealthPage(t.slug) ? [{ name: "Joint & Bone Health", path: "/treatments/joint-musculoskeletal-health" }] : []),
          ...(t.slug !== "digestive-health" && getDigestiveHealthPage(t.slug) ? [{ name: "Digestive Health", path: "/treatments/digestive-health" }] : []),
          ...(t.slug !== "heart-circulatory-health" && getHeartHealthPage(t.slug) ? [{ name: "Heart & Circulatory Health", path: "/treatments/heart-circulatory-health" }] : []),
          ...(t.slug !== "metabolic-health" && getMetabolicHealthPage(t.slug) ? [{ name: "Metabolic Health", path: "/treatments/metabolic-health" }] : []),
          ...(t.slug !== "skin-health" && getSkinHealthPage(t.slug) ? [{ name: "Skin Health", path: "/treatments/skin-health" }] : []),
          ...(t.slug !== "neurological-pain-concerns" && getNeurologicalHealthPage(t.slug) ? [{ name: "Neurological & Pain Concerns", path: "/treatments/neurological-pain-concerns" }] : []),
          ...(t.slug !== "sleep-general-wellness" && getSleepWellnessPage(t.slug) ? [{ name: "Sleep & General Wellness", path: "/treatments/sleep-general-wellness" }] : []),
          ...(t.slug !== "mens-health" && getMensHealthPage(t.slug) ? [{ name: "Men’s Health", path: "/treatments/mens-health" }] : []),
          ...(t.slug !== "hair-womens-health" && getHairWomensHealthPage(t.slug) ? [{ name: "Hair & Women’s Health", path: "/treatments/hair-womens-health" }] : []),
          { name: t.name, path: `/treatments/${t.slug}` },
        ]),
      ],
    };
  },
  component: TreatmentPage,
});

function TreatmentPage() {
  const { treatment: t } = Route.useLoaderData();
  const therapies = t.relatedTherapies.map(getTherapy).filter((x): x is NonNullable<typeof x> => !!x);
  const others = TREATMENTS.filter((x) => x.slug !== t.slug);
  const concerns = concernsForPage(t.slug);
  const jointPage = getJointHealthPage(t.slug);
  if (jointPage) return <JointHealthPage page={jointPage} />;
  const digestivePage = getDigestiveHealthPage(t.slug);
  if (digestivePage) return <DigestiveHealthPage page={digestivePage} />;
  const heartPage = getHeartHealthPage(t.slug);
  if (heartPage) return <HeartHealthPage page={heartPage} />;
  const metabolicPage = getMetabolicHealthPage(t.slug);
  if (metabolicPage) return <MetabolicHealthPage page={metabolicPage} />;
  const skinPage = getSkinHealthPage(t.slug);
  if (skinPage) return <SkinHealthPage page={skinPage} />;
  const neurologicalPage = getNeurologicalHealthPage(t.slug);
  if (neurologicalPage) return <NeurologicalHealthPage page={neurologicalPage} />;
  const sleepPage = getSleepWellnessPage(t.slug);
  if (sleepPage) return <SleepWellnessPage page={sleepPage} />;
  const mensPage = getMensHealthPage(t.slug);
  if (mensPage) return <MensHealthPage page={mensPage} />;
  const hairWomensPage = getHairWomensHealthPage(t.slug);
  if (hairWomensPage) return <HairWomensHealthPage page={hairWomensPage} />;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Treatments", to: "/treatments" }, { label: t.name }]}
        eyebrow={t.name}
        title={t.h1}
        intro={t.intro}
      >
        <Button asChild variant="gold" size="lg">
          <Link to="/book-appointment">Book a Consultation</Link>
        </Button>
        <CallLink location={`treatment_${t.slug}`} variant="outline-light" size="lg" />
      </PageHeader>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-clinic">
            <h2 className="!mt-0">Concerns we consult on</h2>
            {concerns.length > 0 ? (
              <ul className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
                {concerns.map((c) => (
                  <li key={c.slug} id={c.slug} className="rounded-2xl border bg-card px-5 py-4">
                    <p className="font-serif text-lg font-medium text-primary-deep">{c.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.short}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
                {t.conditions.map((c) => (
                  <li key={c} className="rounded-2xl border bg-card px-5 py-4 font-serif text-xl text-primary-deep">
                    {c}
                  </li>
                ))}
              </ul>
            )}
            <h2>How our doctors approach it</h2>
            {t.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul>
              {t.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <MedicalNote />
            {t.monitoringNote && (
              <div className="flex gap-3 rounded-2xl border border-gold/40 bg-gold-soft p-5 text-sm leading-relaxed">
                <Stethoscope className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <p>
                  <strong className="font-semibold text-primary-deep">Medical monitoring: </strong>
                  {t.monitoringNote}
                </p>
              </div>
            )}
            {t.seekUrgentCare && (
              <div className="flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-sm leading-relaxed">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
                <p>
                  <strong className="font-semibold text-primary-deep">When to seek urgent care: </strong>
                  {t.seekUrgentCare} In an emergency, call 108.
                </p>
              </div>
            )}
          </aside>
        </div>
      </Section>

      {therapies.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading
            eyebrow="Therapies"
            title="Therapies That May Be Considered"
            sub="Only where the doctor finds them suitable after assessment."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {therapies.map((th) => (
              <TherapyCard key={th.slug} therapy={th} />
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHeading eyebrow="Consult" title="Our Doctors" />
        <div className="grid gap-6 md:grid-cols-3">
          {DOCTORS.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
        <div className="mt-16 border-t pt-10">
          <p className="eyebrow mb-4">Other consultation areas</p>
          <ul className="flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  to="/treatments/$slug"
                  params={{ slug: o.slug }}
                  className="inline-block rounded-full border px-4 py-2 text-sm text-primary hover:border-primary"
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
