import { Link } from "@tanstack/react-router";
import { AlertTriangle, MapPin } from "lucide-react";
import { BRANCHES, SITE } from "@/config/site";
import { getTreatment } from "@/data/treatments";
import { METABOLIC_HEALTH_DISCLAIMER, type MetabolicHealthContent } from "@/data/metabolic-health";
import { Button } from "@/components/ui/button";
import { MedicalNote, PageHeader, Section } from "./Blocks";
import { CallLink, WhatsAppLink } from "./ContactLinks";

function ContentBlocks({ blocks, orderedStart = 1 }: { blocks: MetabolicHealthContent["sections"][number]["blocks"]; orderedStart?: number }) {
  const groups: { kind: "paragraph" | "bullet" | "number"; texts: string[] }[] = [];
  for (const block of blocks) {
    const last = groups.at(-1);
    if (last && last.kind === block.kind && block.kind !== "paragraph") last.texts.push(block.text);
    else groups.push({ kind: block.kind, texts: [block.text] });
  }
  return groups.map((group, index) => group.kind === "paragraph" ? <p key={index}>{group.texts[0]}</p> : group.kind === "bullet" ?
    <ul key={index}>{group.texts.map((text) => <li key={text}>{text}</li>)}</ul> :
    <ol key={index} start={orderedStart}>{group.texts.map((text) => <li key={text}>{text}</li>)}</ol>);
}

export function MetabolicHealthPage({ page }: { page: MetabolicHealthContent }) {
  const isCategory = page.slug === "metabolic-health";
  return <>
    <PageHeader
      crumbs={[{ label: "Home", to: "/" }, { label: "Treatments", to: "/treatments" },
        ...(!isCategory ? [{ label: "Metabolic Health", to: "/treatments/$slug", params: { slug: "metabolic-health" } }] : []),
        { label: page.name }]}
      eyebrow={page.name} title={page.h1} intro={page.intro}
    >
      <Button asChild variant="gold" size="lg"><Link to="/book-appointment">Book a Consultation</Link></Button>
      <CallLink location={`treatment_${page.slug}`} variant="outline-light" size="lg" />
    </PageHeader>
    <Section>
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <article className="prose-clinic min-w-0 max-w-none">
          {page.slug !== "metabolic-health" && <h2>Introduction</h2>}
          {page.body.slice(1).map((text) => <p key={text}>{text}</p>)}
          {page.conditionCards && <>
            <h2>Metabolic health concerns</h2>
            <ul className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
              {page.conditionCards.map((condition) => <li key={condition.slug} className="rounded-2xl border bg-card px-5 py-4">
                <h3 className="text-lg">{condition.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{condition.description}</p>
                <Link to="/treatments/$slug" params={{ slug: condition.slug }} className="mt-3 inline-block text-sm text-primary hover:underline">{condition.linkText}</Link>
              </li>)}
            </ul>
          </>}
          {page.sections.map((section) => {
            const urgent = /when to seek|warning signs/i.test(section.heading);
            return <section key={section.heading} className={urgent ? "mt-8 border-l-4 border-destructive bg-destructive/5 px-5 py-4" : undefined}>
              <h2>{urgent && <AlertTriangle className="mr-2 inline size-5 text-destructive" aria-hidden />}{section.heading}</h2>
              <ContentBlocks blocks={section.blocks} {...(section.orderedStart !== undefined ? { orderedStart: section.orderedStart } : {})} />
            </section>;
          })}
          {page.faqs.length > 0 && <h2>FAQs</h2>}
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
      <MedicalNote className="mt-14"><h2 className="font-semibold text-primary-deep">Medical Disclaimer</h2>
        <p className="mt-3">{METABOLIC_HEALTH_DISCLAIMER}</p>
      </MedicalNote>
    </Section>
    <Section>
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