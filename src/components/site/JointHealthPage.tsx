import { Link } from "@tanstack/react-router";
import { AlertTriangle, MapPin, CheckCircle2 } from "lucide-react";
import { BRANCHES, DOCTORS, SITE } from "@/config/site";
import { getTreatment } from "@/data/treatments";
import { getTherapy } from "@/data/therapies";
import { JOINT_HEALTH_PAGES, JOINT_HEALTH_DISCLAIMER, type JointHealthPage as PageContent } from "@/data/joint-health";
import { Button } from "@/components/ui/button";
import { PageHeader, Section, SectionHeading, MedicalNote } from "./Blocks";
import { DoctorCard, TherapyCard } from "./Cards";
import { CallLink } from "./ContactLinks";
import { CtaBand } from "./Sections";

export function JointHealthPage({ page: t }: { page: PageContent }) {
  const category = JOINT_HEALTH_PAGES[0];
  const isCategory = t.slug === category?.slug;
  const therapies = t.relatedTherapies.map(getTherapy).filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Treatments", to: "/treatments" },
          ...(!isCategory && category ? [{ label: category.name, to: "/treatments/$slug", params: { slug: category.slug } }] : []),
          { label: t.name },
        ]}
        eyebrow={t.name}
        title={t.h1}
        intro={t.intro}
      >
        <Button asChild variant="gold" size="lg"><Link to="/book-appointment">Book a Consultation</Link></Button>
        <CallLink location={`treatment_${t.slug}`} variant="outline-light" size="lg" />
      </PageHeader>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <article className="prose-clinic min-w-0 max-w-none">
            {t.body.slice(1).map((p) => <p key={p}>{p}</p>)}
            {isCategory && (
              <>
                <h2>Common Joint &amp; Bone Health Concerns</h2>
                <p>We provide consultations for the following conditions:</p>
                <ul className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
                  {JOINT_HEALTH_PAGES.slice(1).map((p) => (
                    <li key={p.slug} className="rounded-2xl border bg-card px-5 py-4">
                      <h3 className="text-lg"><Link to="/treatments/$slug" params={{ slug: p.slug }} className="text-primary hover:underline">{p.name}</Link></h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.conditionDescriptions?.[p.name]}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {t.sections.map((s) => {
              const urgent = /Warning|Precautions|Medical Attention/.test(s.heading);
              const groups: { kind: "paragraph" | "bullet" | "number"; texts: string[] }[] = [];
              for (const b of s.blocks) {
                const last = groups.at(-1);
                if (last && last.kind === b.kind && b.kind !== "paragraph") last.texts.push(b.text);
                else groups.push({ kind: b.kind, texts: [b.text] });
              }
              return (
                <section key={s.heading} className={urgent ? "mt-8 border-l-4 border-destructive bg-destructive/5 px-5 py-4" : undefined}>
                  <h2>{urgent && <AlertTriangle className="mr-2 inline size-5 text-destructive" aria-hidden />}{s.heading}</h2>
                  {groups.map((g, i) => g.kind === "paragraph" ? <p key={i}>{g.texts[0]}</p> : g.kind === "bullet" ? (
                    <ul key={i}>{g.texts.map((text) => <li key={text}>{text}</li>)}</ul>
                  ) : <ol key={i}>{g.texts.map((text) => <li key={text}>{text}</li>)}</ol>)}
                </section>
              );
            })}
            <h2>Frequently Asked Questions</h2>
            {t.faqs.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
          </article>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <MedicalNote />
            <div className="border-t pt-6">
              <h2 className="text-2xl">Related concerns</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {t.relatedConditions.map((slug) => {
                  const p = getTreatment(slug);
                  return p ? <li key={slug}><Link to="/treatments/$slug" params={{ slug }} className="text-primary hover:underline">{slug === "heart-circulatory-health" ? "High Uric Acid — Heart & Circulatory Health" : slug === "neurological-pain-concerns" ? "Sciatica — Neurological & Pain Concerns" : slug === "joint-musculoskeletal-health" ? "Joint & Bone Health — Back and Neck Concerns" : p.name}</Link></li> : null;
                })}
              </ul>
            </div>
          </aside>
        </div>
        <MedicalNote className="mt-14"><p><strong>Medical Disclaimer: </strong>{JOINT_HEALTH_DISCLAIMER}</p></MedicalNote>
      </Section>

      {therapies.length > 0 && <Section className="bg-surface">
        <SectionHeading eyebrow="Therapies" title="Therapies That May Be Considered" sub="Only where the doctor finds them suitable after assessment." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{therapies.map((th) => <TherapyCard key={th.slug} therapy={th} />)}</div>
      </Section>}

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Why Choose BBETTER Ayurveda?</h2>
            <p className="mt-5 leading-relaxed">At BBETTER Ayurveda, our focus is on understanding each individual's health requirements and discussing appropriate Ayurvedic care options.</p>
            <ul className="mt-5 space-y-3">
              {["Individual consultations", "Traditional Ayurvedic therapies", "Personalised recommendations based on clinical assessment", `Communication in ${SITE.languages.join(", ")}`].map((p) => <li key={p} className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{p}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Visit BBETTER Ayurveda in Hyderabad</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {BRANCHES.map((b) => <div key={b.id}>
                <img src={b.photo} alt={b.photoAlt} width={640} height={480} loading="lazy" className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover" />
                <h3 className="text-xl"><Link to="/clinic/$slug" params={{ slug: b.id }} className="text-primary hover:underline">{b.shortName} Branch</Link></h3>
                <p className="mt-3 flex gap-2 text-sm leading-relaxed"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{b.addressFull}</p>
              </div>)}
            </div>
            <p className="mt-5 text-sm">All eight listed Ayurvedic therapies are available at both branches, subject to individual assessment and suitability.</p>
            <p className="mt-3 text-sm">Clinic timings: {SITE.timings}</p>
          </div>
        </div>
        <div className="mt-16">
          <SectionHeading eyebrow="Consult" title="Our Doctors" />
          <div className="grid gap-6 md:grid-cols-3">{DOCTORS.map((d) => <DoctorCard key={d.id} doctor={d} />)}</div>
        </div>
      </Section>
      <CtaBand title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}