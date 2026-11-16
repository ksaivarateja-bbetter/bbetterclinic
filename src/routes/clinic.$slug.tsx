import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, Languages, MapPin, Phone } from "lucide-react";
import { BRANCHES, doctorsForBranch, getBranch, SITE } from "@/config/site";
import { THERAPIES } from "@/data/therapies";
import { breadcrumbLd, jsonLd, seo } from "@/lib/seo";
import { clinicLd } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { MedicalNote, PageHeader, Section, SectionHeading } from "@/components/site/Blocks";
import { DoctorCard } from "@/components/site/Cards";
import { CallLink, DirectionsLink, WhatsAppLink } from "@/components/site/ContactLinks";
import { CtaBand, FaqSection } from "@/components/site/Sections";

const COPY: Record<string, { title: string; description: string; h1: string; intro: string }> = {
  kukatpally: {
    title: "Ayurveda Clinic in Kukatpally, Hyderabad | Ayurvedic Doctors – BBETTER Ayurveda",
    description:
      "BBETTER Ayurveda Kukatpally, KPHB Colony: consult Dr. Madhuri and Dr. Deepa (MD Ayurveda). Open 9 AM – 8 PM. Call +91 92475 34449 to book.",
    h1: "Ayurveda Clinic in Kukatpally",
    intro:
      "Our Kukatpally branch in Kukatpally Housing Board Colony is home to Dr. Madhuri and Dr. Deepa, both MD Ayurveda-qualified with 9+ years of experience.",
  },
  nallagandla: {
    title: "Ayurvedic Clinic in Nallagandla, Hyderabad | BBETTER Ayurveda",
    description:
      "BBETTER Ayurveda Nallagandla, Huda Layout: consult Dr. Gayatri (MD Ayurveda, 13+ years). Open 9 AM – 8 PM. Call +91 92475 34449 to book.",
    h1: "Ayurvedic Clinic in Nallagandla",
    intro:
      "Our Nallagandla branch in Huda Layout is where Dr. Gayatri — MD Ayurveda, with 13+ years of experience — consults.",
  },
};

export const Route = createFileRoute("/clinic/$slug")({
  loader: ({ params }) => {
    const branch = getBranch(params.slug);
    if (!branch) throw notFound();
    return { branch };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Clinic not found | BBETTER Ayurveda" }, { name: "robots", content: "noindex" }] };
    const b = loaderData.branch;
    const c = COPY[b.id]!;
    return {
      ...seo({ title: c.title, description: c.description, path: `/clinic/${b.id}` }),
      scripts: [
        jsonLd(clinicLd(b)),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Our Clinics", path: "/our-clinics" },
          { name: b.name, path: `/clinic/${b.id}` },
        ]),
      ],
    };
  },
  component: ClinicPage,
});

function ClinicPage() {
  const { branch: b } = Route.useLoaderData();
  const c = COPY[b.id]!;
  const doctors = doctorsForBranch(b.id);
  const other = BRANCHES.find((x) => x.id !== b.id)!;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Our Clinics", to: "/our-clinics" }, { label: b.name }]}
        eyebrow={`${b.shortName} · Hyderabad`}
        title={c.h1}
        intro={c.intro}
      >
        <Button asChild variant="gold" size="lg">
          <Link to="/book-appointment" search={{ branch: b.id }}>
            Book at {b.shortName}
          </Link>
        </Button>
        <DirectionsLink href={b.mapsUrl} branch={b.id} variant="outline-light" size="lg" />
      </PageHeader>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-3xl bg-card p-8 shadow-card">
              <h2 className="text-3xl">Clinic details</h2>
              <ul className="mt-6 space-y-5 text-foreground/85">
                <li className="flex gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden />
                  <address className="not-italic leading-relaxed">{b.addressFull}</address>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                  <span>{SITE.timings}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                  <CallLink unstyled location={`branch_${b.id}`} className="hover:text-primary">
                    {SITE.phoneDisplay}
                  </CallLink>
                </li>
                <li className="flex gap-3">
                  <Languages className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                  <span>Consultations in {SITE.languages.join(", ")}</span>
                </li>
              </ul>
              <div className="mt-8 grid gap-2 sm:grid-cols-3">
                <CallLink location={`branch_${b.id}`} size="sm" />
                <WhatsAppLink
                  location={`branch_${b.id}`}
                  size="sm"
                  message={`Hello BBETTER Ayurveda, I would like to book a consultation at the ${b.shortName} branch. Please share the appointment details.`}
                />
                <DirectionsLink href={b.mapsUrl} branch={b.id} size="sm" />
              </div>
            </div>
            <MedicalNote />
          </div>
          <div className="space-y-4">
            <div className="overflow-hidden rounded-3xl border shadow-soft">
              <iframe
                title={`Map showing BBETTER Ayurveda ${b.shortName}`}
                src={b.mapEmbedSrc}
                width="100%"
                className="block h-[300px] w-full border-0 md:h-[400px]"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/clinic/clinic-reception.jpg"
                alt={`Reception area at BBETTER Ayurveda ${b.shortName}`}
                width={1920}
                height={1440}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
              />
              <img
                src="/images/clinic/therapy-room.jpg"
                alt={`Therapy room at BBETTER Ayurveda ${b.shortName}`}
                width={1920}
                height={1440}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Doctors" title={`Ayurvedic Doctors at ${b.shortName}`} />
        <div className={`mx-auto grid gap-6 ${doctors.length > 1 ? "max-w-4xl md:grid-cols-2" : "max-w-sm"}`}>
          {doctors.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Therapies" title={`Ayurvedic Therapies in ${b.shortName}`} sub="Recommended only after consultation. Please call to confirm a specific therapy's availability at this branch." />
        <ul className="flex flex-wrap justify-center gap-3">
          {THERAPIES.map((t) => (
            <li key={t.slug}>
              <Link
                to="/therapies/$slug"
                params={{ slug: t.slug }}
                className="inline-block rounded-full border bg-card px-5 py-2.5 font-serif text-lg text-primary-deep hover:border-primary"
              >
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Closer to {other.shortName}?{" "}
          <Link to="/clinic/$slug" params={{ slug: other.id }} className="font-semibold text-primary hover:underline">
            Visit our {other.name}
          </Link>
        </p>
      </Section>

      <FaqSection limit={6} />
      <CtaBand />
    </>
  );
}
