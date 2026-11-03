import { createFileRoute, Link } from "@tanstack/react-router";
import deskImg from "@/assets/consultation-desk.jpg";
import panchakarmaImg from "@/assets/therapy-panchakarma.jpg";
import { DOCTORS, BRANCHES } from "@/config/site";
import { breadcrumbLd, seo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { MedicalNote, PageHeader, Section } from "@/components/site/Blocks";
import { ApproachSection, CtaBand, WhyChooseSection } from "@/components/site/Sections";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    ...seo({
      title: "About BBETTER Ayurveda | Ayurvedic Healthcare Clinic in Hyderabad",
      description:
        "BBETTER Ayurveda is an Ayurvedic healthcare clinic in Kukatpally and Nallagandla, Hyderabad, with three MD Ayurveda-qualified doctors and traditional therapies.",
      path: "/about-us",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about-us" }])],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        eyebrow="About Us"
        title="Your Health. Our Experience. The Wisdom of Ayurveda."
        intro="BBETTER Ayurveda is an Ayurvedic healthcare clinic serving patients in Kukatpally, Nallagandla and across Hyderabad."
      />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="eyebrow">Our Philosophy</p>
            <h2 className="text-4xl text-primary-deep md:text-5xl">Understanding comes before treatment</h2>
            <p>
              At BBETTER Ayurveda, we believe that understanding an individual's health concerns is an important first
              step towards providing appropriate care.
            </p>
            <p>
              Our experienced doctors combine their knowledge of Ayurvedic principles with traditional therapies and
              individual consultations to understand different health requirements — from joint and musculoskeletal
              concerns to digestive health, skin-related conditions and general wellness.
            </p>
            <p>
              We believe in honest guidance. Not every therapy is right for every patient, and Ayurvedic care does not
              replace emergency or necessary conventional medical treatment. Our doctors will always explain what they
              recommend, and why.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={deskImg} alt="Ayurvedic consultation desk with herbs and a notebook" width={1280} height={960} loading="lazy" className="aspect-[3/4] w-full rounded-[2rem] object-cover" />
            <img src={panchakarmaImg} alt="Traditional Panchakarma therapy table" width={1024} height={768} loading="lazy" className="mt-12 aspect-[3/4] w-full rounded-[2rem] object-cover" />
          </div>
        </div>
      </Section>

      <section className="bg-forest">
        <div className="container-page grid gap-10 py-16 text-center sm:grid-cols-3">
          {[
            { n: String(DOCTORS.length), l: "MD Ayurveda doctors" },
            { n: String(BRANCHES.length), l: "Clinics in Hyderabad" },
            { n: "3", l: "Consultation languages" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-serif text-6xl text-gold">{s.n}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-primary-foreground/75">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <WhyChooseSection />
      <ApproachSection />
      <Section className="pt-0 md:pt-0">
        <MedicalNote />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/our-doctors">Meet Our Doctors</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/our-clinics">Find a Clinic</Link>
          </Button>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
