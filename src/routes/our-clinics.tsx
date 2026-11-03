import { createFileRoute } from "@tanstack/react-router";
import { BRANCHES } from "@/config/site";
import { breadcrumbLd, jsonLd, seo } from "@/lib/seo";
import { clinicLd } from "@/lib/schema";
import { PageHeader, Section } from "@/components/site/Blocks";
import { ClinicCard } from "@/components/site/Cards";
import { CtaBand, GallerySection } from "@/components/site/Sections";

export const Route = createFileRoute("/our-clinics")({
  head: () => ({
    ...seo({
      title: "Our Ayurveda Clinics in Kukatpally & Nallagandla, Hyderabad | BBETTER Ayurveda",
      description:
        "Visit BBETTER Ayurveda in Kukatpally Housing Board Colony or Huda Layout, Nallagandla. Open 9 AM – 8 PM. Addresses, directions and doctors at each branch.",
      path: "/our-clinics",
    }),
    scripts: [
      ...BRANCHES.map((b) => jsonLd(clinicLd(b))),
      breadcrumbLd([{ name: "Home", path: "/" }, { name: "Our Clinics", path: "/our-clinics" }]),
    ],
  }),
  component: ClinicsPage,
});

function ClinicsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Our Clinics" }]}
        eyebrow="Our Clinics"
        title="Visit BBETTER Ayurveda in Hyderabad"
        intro="Two clinics — Kukatpally and Nallagandla — both open 9:00 AM to 8:00 PM, reachable on one number: +91 92475 34449."
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {BRANCHES.map((b) => (
            <ClinicCard key={b.id} branch={b} />
          ))}
        </div>
      </Section>
      <GallerySection />
      <CtaBand />
    </>
  );
}
