import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, GraduationCap, Languages, MapPin } from "lucide-react";
import { DOCTORS, getBranch, getDoctor, SITE } from "@/config/site";
import { seo, breadcrumbLd } from "@/lib/seo";
import { physicianLd } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, MedicalNote, Section, SectionHeading } from "@/components/site/Blocks";
import { DoctorCard, DoctorPortrait } from "@/components/site/Cards";
import { CallLink, DirectionsLink, WhatsAppLink } from "@/components/site/ContactLinks";
import { CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/doctors/$slug")({
  loader: ({ params }) => {
    const doctor = getDoctor(params.slug);
    if (!doctor) throw notFound();
    return { doctor };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Doctor not found | BBETTER Ayurveda" }, { name: "robots", content: "noindex" }] };
    const d = loaderData.doctor;
    const b = getBranch(d.branchId)!;
    return {
      ...seo({
        title: `${d.name}, ${d.qualification} – Ayurvedic Doctor in ${b.shortName}, Hyderabad | BBETTER Ayurveda`,
        description: `${d.name} (${d.qualification}, ${d.experienceLabel} experience) consults at BBETTER Ayurveda ${b.shortName}, Hyderabad. Book an Ayurvedic consultation in Telugu, English or Hindi.`,
        path: `/doctors/${d.id}`,
      }),
      scripts: [
        physicianLd(d),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Our Doctors", path: "/our-doctors" },
          { name: d.name, path: `/doctors/${d.id}` },
        ]),
      ],
    };
  },
  component: DoctorPage,
});

function DoctorPage() {
  const { doctor: d } = Route.useLoaderData();
  const b = getBranch(d.branchId)!;
  const others = DOCTORS.filter((x) => x.id !== d.id);

  return (
    <>
      <section className="bg-texture">
        <div className="container-page py-12 md:py-16">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Our Doctors", to: "/our-doctors" },
              { label: d.name },
            ]}
          />
          <div className="mt-10 grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
              <DoctorPortrait doctor={d} />
            </div>
            <div className="animate-fade-up">
              <p className="eyebrow">Ayurvedic Doctor · {b.shortName}</p>
              <h1 className="mt-4 text-5xl md:text-6xl">{d.name}</h1>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: GraduationCap, label: "Qualification", value: d.qualification },
                  { icon: Clock, label: "Experience", value: d.experienceLabel },
                  { icon: MapPin, label: "Branch", value: `${b.shortName}, Hyderabad` },
                  { icon: Languages, label: "Consultation languages", value: SITE.languages.join(", ") },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-2xl border bg-card p-5">
                    <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      <Icon className="size-4 text-gold" aria-hidden /> {label}
                    </dt>
                    <dd className="mt-2 font-serif text-2xl text-primary-deep">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
                {d.name} consults at our {b.name} in Hyderabad. During your visit, the doctor will take time to understand
                your health concerns, medical history and routine before recommending a suitable approach.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/book-appointment" search={{ doctor: d.id, branch: d.branchId }}>
                    Book a Consultation with {d.name}
                  </Link>
                </Button>
                <CallLink location={`doctor_${d.id}`} size="lg" />
                <WhatsAppLink
                  location={`doctor_${d.id}`}
                  size="lg"
                  message={`Hello BBETTER Ayurveda, I would like to book a consultation with ${d.name} at the ${b.shortName} branch. Please share the appointment details.`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section className="bg-surface">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-card p-8 shadow-soft">
            <h2 className="text-3xl">Where {d.name} consults</h2>
            <p className="mt-4 font-serif text-xl text-primary-deep">{b.name}</p>
            <address className="mt-2 not-italic leading-relaxed text-muted-foreground">{b.addressFull}</address>
            <p className="mt-2 text-sm text-muted-foreground">Open {SITE.timings}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <DirectionsLink href={b.mapsUrl} branch={b.id} size="sm" />
              <Button asChild size="sm" variant="ghost">
                <Link to="/clinic/$slug" params={{ slug: b.id }}>
                  View branch
                </Link>
              </Button>
            </div>
          </div>
          <MedicalNote className="self-start" />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Our Team" title="Other Doctors at BBETTER Ayurveda" />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {others.map((o) => (
            <DoctorCard key={o.id} doctor={o} />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
