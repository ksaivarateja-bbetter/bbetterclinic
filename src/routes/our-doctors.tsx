import { createFileRoute } from "@tanstack/react-router";
import { DOCTORS } from "@/config/site";
import { breadcrumbLd, seo } from "@/lib/seo";
import { PageHeader, Section, MedicalNote } from "@/components/site/Blocks";
import { DoctorCard } from "@/components/site/Cards";
import { ApproachSection, CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/our-doctors")({
  head: () => ({
    ...seo({
      title: "Ayurvedic Doctors in Kukatpally & Nallagandla | BBETTER Ayurveda Hyderabad",
      description:
        "Meet Dr. Madhuri, Dr. Deepa and Dr. Gayatri — MD Ayurveda-qualified doctors at BBETTER Ayurveda, Hyderabad. Book a consultation at Kukatpally or Nallagandla.",
      path: "/our-doctors",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Our Doctors", path: "/our-doctors" }])],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Our Doctors" }]}
        eyebrow="Our Doctors"
        title="Experienced Ayurvedic Doctors in Hyderabad"
        intro="Professional Knowledge. Individual Attention. Traditional Expertise. All three of our consulting doctors hold an MD in Ayurveda."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {DOCTORS.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
        <MedicalNote className="mt-14" />
      </Section>
      <ApproachSection />
      <CtaBand />
    </>
  );
}
