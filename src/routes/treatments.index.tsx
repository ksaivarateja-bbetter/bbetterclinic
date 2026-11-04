import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CONCERN_CATEGORIES, concernsForCategory } from "@/data/health-concerns";
import { breadcrumbLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MedicalNote, PageHeader, Section } from "@/components/site/Blocks";
import { CONCERN_ICONS, HealthConcernCard } from "@/components/site/Cards";
import { ApproachSection, CtaBand } from "@/components/site/Sections";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    ...seo({
      title: "Ayurvedic Treatment Consultation in Hyderabad | BBETTER Ayurveda",
      description:
        "Ayurvedic consultations for joint, digestive, heart, metabolic, skin, nerve, sleep, men's, hair and women's health concerns at BBETTER Ayurveda, Kukatpally and Nallagandla, Hyderabad.",
      path: "/treatments",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Treatments", path: "/treatments" }])],
  }),
  component: TreatmentsPage,
});

function TreatmentsPage() {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? CONCERN_CATEGORIES : CONCERN_CATEGORIES.filter((c) => c.id === active);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Treatments" }]}
        eyebrow="Treatments"
        title="Ayurvedic Consultations for Different Health Concerns"
        intro="Our doctors offer consultation and clinical assessment across these areas. We do not promise that every condition can be treated through Ayurveda — the right approach depends on you."
      />
      <Section>
        <div
          role="toolbar"
          aria-label="Filter health concerns by category"
          className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {[{ id: "all", name: "All Concerns" }, ...CONCERN_CATEGORIES].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={active === c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-primary hover:border-primary",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="space-y-16">
          {shown.map((cat) => {
            const Icon = CONCERN_ICONS[cat.icon];
            return (
              <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h2 id={`cat-${cat.id}`} className="text-2xl md:text-3xl">
                        {cat.name}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">{cat.intro}</p>
                    </div>
                  </div>
                  <Link
                    to="/treatments/$slug"
                    params={{ slug: cat.page }}
                    className="font-ui inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                  >
                    About this area <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
                <div className="grid gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {concernsForCategory(cat.id).map((c) => (
                    <HealthConcernCard key={c.slug} concern={c} icon={cat.icon} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-3xl bg-surface p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div>
            <h2 className="text-2xl">Not sure which area fits your concern?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Book a consultation and our doctors will assess whether Ayurvedic care is suitable for you.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/book-appointment">Book a Consultation</Link>
          </Button>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
          Descriptions are for general information and are pending review by our doctors. For diabetes, blood pressure,
          thyroid, fatty liver, iron deficiency and heart-related concerns, please continue regular monitoring with your
          physician and do not stop prescribed medicines.
        </p>
        <MedicalNote className="mt-6" />
      </Section>
      <ApproachSection />
      <CtaBand />
    </>
  );
}
