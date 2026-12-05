import { Link } from "@tanstack/react-router";
import { AlertTriangle, MapPin, PhoneCall } from "lucide-react";
import { BRANCHES, SITE } from "@/config/site";
import { getTreatment } from "@/data/treatments";
import { NEUROLOGICAL_HEALTH_DISCLAIMER, type NeurologicalHealthContent } from "@/data/neurological-health";
import { Button } from "@/components/ui/button";
import { MedicalNote, PageHeader, Section } from "./Blocks";
import { CallLink, WhatsAppLink } from "./ContactLinks";

function ContentBlocks({ blocks }: { blocks: NeurologicalHealthContent["sections"][number]["blocks"] }) {
  const groups: { kind: "paragraph" | "bullet"; texts: string[] }[] = [];
  for (const block of blocks) {
    const last = groups.at(-1);
    if (last && last.kind === block.kind && block.kind !== "paragraph") last.texts.push(block.text);
    else groups.push({ kind: block.kind, texts: [block.text] });
  }
  return groups.map((group, index) => group.kind === "paragraph"
    ? <p key={index}>{group.texts[0]}</p>
    : <ul key={index}>{group.texts.map((text) => <li key={text}>{text}</li>)}</ul>);
}

export function NeurologicalHealthPage({ page }: { page: NeurologicalHealthContent }) {
  const isCategory = page.slug === "neurological-pain-concerns";
  const isParalysis = page.slug === "paralysis";
  return <>
    <PageHeader
      crumbs={[{ label: "Home", to: "/" }, { label: "Treatments", to: "/treatments" },
        ...(!isCategory ? [{ label: "Neurological & Pain Concerns", to: "/treatments/$slug", params: { slug: "neurological-pain-concerns" } }] : []),
        { label: page.name }]}
      eyebrow={page.name} title={page.h1} intro={isCategory ? page.intro : undefined}
    >
      {isParalysis ? (
        <Button asChild variant="gold" size="lg"><a href="tel:108"><PhoneCall aria-hidden />Call Emergency Services: 108</a></Button>
      ) : (
        <Button asChild variant="gold" size="lg"><Link to="/book-appointment">Book a Consultation</Link></Button>
      )}
      <CallLink location={`treatment_${page.slug}`} variant="outline-light" size="lg" />
    </PageHeader>

    <section aria-labelledby={`emergency-${page.slug}`} className="border-b border-destructive/30 bg-destructive/10">
      <div className="container-page pt-6 pb-24 md:py-8">
        <div className="flex gap-4">
          <AlertTriangle className="mt-1 size-7 shrink-0 text-destructive" aria-hidden />
          <div>
            <h2 id={`emergency-${page.slug}`} className="text-2xl text-destructive">Emergency warning</h2>
            <p className="mt-3 max-w-4xl leading-relaxed">{page.emergency}</p>
            <Button asChild variant="destructive" className="mt-5"><a href="tel:108"><PhoneCall aria-hidden />Call Emergency Services: 108</a></Button>
          </div>
        </div>
      </div>
    </section>

    <Section>
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <article className="prose-clinic min-w-0 max-w-none">
          {!isCategory && <h2 className="!mt-0">Introduction</h2>}
          {!isCategory && page.body.map((text) => <p key={text}>{text}</p>)}
          {page.conditionCards && <>
            <h2 className="!mt-0">Conditions covered</h2>
            <ul className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
              {page.conditionCards.map((condition) => <li key={condition.slug} className="rounded-2xl border bg-card px-5 py-4">
                <h3 className="text-lg">{condition.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{condition.description}</p>
                <Link to="/treatments/$slug" params={{ slug: condition.slug }} className="mt-3 inline-block text-sm text-primary hover:underline">{condition.linkText}</Link>
              </li>)}
            </ul>
          </>}
          {page.sections.map((section) => <section key={section.heading}>
            <h2>{section.heading}</h2>
            <ContentBlocks blocks={section.blocks} />
          </section>)}
          {page.faqs.length > 0 && <h2>Frequently asked questions</h2>}
          {page.faqs.map((faq) => <div key={faq.q}><h3>{faq.q}</h3><p>{faq.a}</p></div>)}
        </article>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <MedicalNote><p><strong>Pending doctor review.</strong> Medical content requires BBETTER doctor review before publication.</p></MedicalNote>
          <div className="border-t pt-6">
            <h2 className="text-2xl">Related concerns</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {page.relatedConditions.map((slug) => {
                const related = getTreatment(slug);
                return related ? <li key={slug}><Link to="/treatments/$slug" params={{ slug }} className="text-primary hover:underline">{related.name}</Link></li> : null;
              })}
            </ul>
          </div>
        </aside>
      </div>
      <MedicalNote className="mt-14"><h2 className="font-semibold text-primary-deep">Shared medical disclaimer</h2>
        <p className="mt-3">{NEUROLOGICAL_HEALTH_DISCLAIMER}</p>
      </MedicalNote>
    </Section>
    <Section className="bg-surface">
      <h2 className="text-3xl md:text-4xl">Visit BBETTER Ayurveda in Hyderabad</h2>
      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        {BRANCHES.map((branch) => <div key={branch.id}>
          <img src={branch.photo} alt={branch.photoAlt} width={640} height={480} loading="lazy" className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover" />
          <h3 className="text-xl"><Link to="/clinic/$slug" params={{ slug: branch.id }} className="text-primary hover:underline">{branch.shortName} Branch</Link></h3>
          <p className="mt-3 flex gap-2 text-sm leading-relaxed"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{branch.addressFull}</p>
          <Button asChild variant="link" className="mt-3"><a href={branch.mapsUrl} target="_blank" rel="noopener noreferrer">View Clinic on Google Maps</a></Button>
        </div>)}
      </div>
      <p className="mt-5 text-sm">Clinic timings: {SITE.timings}</p>
    </Section>
    <section className="bg-forest">
      <div className="container-page py-20 text-center md:py-24">
        <span className="gold-rule mx-auto mb-8" />
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight text-primary-foreground md:text-5xl">{page.ctaTitle}</h2>
        {page.ctaParagraphs.map((text) => <p key={text} className="mx-auto mt-5 max-w-2xl text-primary-foreground/80">{text}</p>)}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="gold" size="lg"><Link to="/book-appointment">Book a Consultation</Link></Button>
          <CallLink location="cta_band" variant="outline-light" size="lg" />
          <WhatsAppLink location="cta_band" size="lg">WhatsApp Us</WhatsAppLink>
        </div>
      </div>
    </section>
  </>;
}
