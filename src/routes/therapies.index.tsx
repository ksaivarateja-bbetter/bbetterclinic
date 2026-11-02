import { createFileRoute } from "@tanstack/react-router";
import { THERAPIES } from "@/data/therapies";
import { breadcrumbLd, seo } from "@/lib/seo";
import { MedicalNote, PageHeader, Section } from "@/components/site/Blocks";
import { TherapyCard } from "@/components/site/Cards";
import { CtaBand, FaqSection } from "@/components/site/Sections";

export const Route = createFileRoute("/therapies/")({
  head: () => ({
    ...seo({
      title: "Ayurvedic Therapies in Hyderabad – Panchakarma, Shirodhara & More | BBETTER Ayurveda",
      description:
        "Explore Panchakarma, Abhyanga, Janu Basti, Kati Basti, Shirodhara, Nasya, Virechana and Basti at BBETTER Ayurveda, Kukatpally & Nallagandla.",
      path: "/therapies",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Therapies", path: "/therapies" }])],
  }),
  component: TherapiesPage,
});

function TherapiesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Therapies" }]}
        eyebrow="Therapies"
        title="Traditional Ayurvedic Therapies in Hyderabad"
        intro="Classical therapies, offered at our Kukatpally and Nallagandla clinics — always after a consultation and under practitioner supervision."
      />
      <Section>
        <MedicalNote className="mb-12" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {THERAPIES.map((t) => (
            <TherapyCard key={t.slug} therapy={t} />
          ))}
        </div>
      </Section>
      <FaqSection limit={7} />
      <CtaBand />
    </>
  );
}
