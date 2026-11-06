import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Blocks";
import { PatientStoriesSection } from "@/components/site/PatientStories";
import { CtaBand, TestimonialsSection } from "@/components/site/Sections";

export const Route = createFileRoute("/patient-experiences")({
  head: () => seo({
    title: "Patient Experiences | BBETTER Ayurveda, Hyderabad",
    description: "Watch four patient stories shared on the BBETTER Ayurveda YouTube channel, with separate Google review sections for Kukatpally and Nallagandla.",
    path: "/patient-experiences",
  }),
  component: PatientExperiencesPage,
});

function PatientExperiencesPage() {
  return (
    <>
      <div className="container-page pt-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Patient Experiences" }]} />
        <h1 className="mt-6 text-3xl tracking-normal md:text-4xl">Patient Experiences at BBETTER Ayurveda</h1>
      </div>
      <PatientStoriesSection />
      <TestimonialsSection />
      <CtaBand />
    </>
  );
}