import { createFileRoute } from "@tanstack/react-router";
import { TREATMENTS } from "@/data/treatments";
import { breadcrumbLd, seo } from "@/lib/seo";
import { MedicalNote, PageHeader, Section } from "@/components/site/Blocks";
import { TreatmentCard } from "@/components/site/Cards";
import { ApproachSection, CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    ...seo({
      title: "Ayurvedic Treatment Consultation in Hyderabad | BBETTER Ayurveda",
      description:
        "Ayurvedic consultations for joint, digestive, skin, vascular and lifestyle concerns at BBETTER Ayurveda, Kukatpally and Nallagandla, Hyderabad.",
      path: "/treatments",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Treatments", path: "/treatments" }])],
  }),
  component: TreatmentsPage,
});

function TreatmentsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Treatments" }]}
        eyebrow="Treatments"
        title="Ayurvedic Consultations for Different Health Concerns"
        intro="Our doctors offer consultation and clinical assessment across these areas. We do not promise that every condition can be treated through Ayurveda — the right approach depends on you."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((t, i) => (
            <TreatmentCard key={t.slug} t={t} index={i} />
          ))}
        </div>
        <MedicalNote className="mt-14" />
      </Section>
      <ApproachSection />
      <CtaBand />
    </>
  );
}
