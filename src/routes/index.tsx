import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Languages, Leaf, MapPin, Stethoscope } from "lucide-react";
import heroImg from "@/assets/hero-ayurveda.jpg";
import deskImg from "@/assets/consultation-desk.jpg";
import { BRANCHES, DOCTORS } from "@/config/site";
import { THERAPIES, THERAPY_SECTION_INTRO } from "@/data/therapies";
import { CONCERN_CATEGORIES } from "@/data/health-concerns";
import { seo } from "@/lib/seo";
import { organizationLd } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading, MedicalNote } from "@/components/site/Blocks";
import { ClinicCard, ConcernCategoryCard, DoctorCard, TherapyCard } from "@/components/site/Cards";
import { PatientStoriesSection } from "@/components/site/PatientStories";
import {
  ApproachSection,
  CtaBand,
  FaqSection,
  GallerySection,
  TestimonialsSection,
  WhyChooseSection,
} from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "BBETTER Ayurveda | Ayurveda Clinic in Kukatpally & Nallagandla, Hyderabad",
      description:
        "Consult experienced MD Ayurveda doctors at BBETTER Ayurveda, Kukatpally and Nallagandla, Hyderabad. Personalised consultations, Panchakarma and traditional therapies.",
      path: "/",
    }),
    scripts: [organizationLd()],
  }),
  component: HomePage,
});

const TRUST = [
  { icon: Stethoscope, label: "Experienced Ayurvedic Doctors" },
  { icon: GraduationCap, label: "MD Ayurveda Qualified" },
  { icon: Leaf, label: "Traditional Ayurvedic Therapies" },
  { icon: Languages, label: "Three Consultation Languages" },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-texture">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow flex items-center gap-2">
              <MapPin className="size-3.5" aria-hidden /> Kukatpally & Nallagandla, Hyderabad
            </p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
              Traditional Ayurveda.
              <br />
              <span className="italic text-primary">Experienced Doctors.</span>
              <br />
              Personalised Healthcare.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Discover a personalised approach to Ayurvedic healthcare at BBETTER Ayurveda. Our experienced MD
              Ayurveda-qualified doctors bring years of clinical experience and expertise across traditional Ayurvedic
              therapies.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/book-appointment">Book Your Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/our-doctors">Talk to Our Doctors</Link>
              </Button>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-8">
              {TRUST.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm font-medium text-primary-deep">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src={heroImg}
                alt="Brass bowl of warm herbal oil with neem, tulsi and turmeric — traditional Ayurvedic ingredients"
                width={1280}
                height={1536}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-card/95 p-5 shadow-card backdrop-blur sm:left-auto sm:right-[-1rem] sm:w-72">
              <p className="eyebrow text-[0.6rem]">Our Doctors</p>
              <ul className="mt-3 space-y-2">
                {DOCTORS.map((d) => (
                  <li key={d.id} className="flex items-center justify-between text-sm">
                    <Link to="/doctors/$slug" params={{ slug: d.id }} className="font-serif text-lg text-primary-deep hover:text-primary">
                      {d.name}
                    </Link>
                    <span className="text-xs text-muted-foreground">{d.experienceLabel}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 overflow-hidden rounded-[2rem] lg:order-1">
            <img
              src={deskImg}
              alt="An Ayurvedic consultation desk with a pulse cushion, notebook and herbs"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow mb-4">Welcome</p>
            <h2 className="text-4xl leading-tight md:text-5xl">Welcome to BBETTER Ayurveda</h2>
            <p className="mt-4 font-serif text-2xl italic text-primary">
              Your Health. Our Experience. The Wisdom of Ayurveda.
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                At BBETTER Ayurveda, we believe that understanding an individual's health concerns is an important first
                step towards providing appropriate care.
              </p>
              <p>
                Our experienced doctors combine their knowledge of Ayurvedic principles with traditional therapies and
                individual consultations to understand different health requirements.
              </p>
              <p>
                From joint and musculoskeletal concerns to digestive health, skin-related conditions and general
                wellness, our doctors assess each patient's needs and recommend suitable treatment approaches.
              </p>
            </div>
            <Button asChild variant="outline" className="mt-8">
              <Link to="/about-us">
                Discover Our Clinic <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <WhyChooseSection />

      {/* CONDITIONS */}
      <Section>
        <SectionHeading
          eyebrow="Areas of Consultation"
          title="Ayurvedic Consultations for Different Health Concerns"
          sub="These are areas for consultation and clinical assessment. Suitability and outcomes vary from person to person."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CONCERN_CATEGORIES.map((c, i) => (
            <ConcernCategoryCard key={c.id} category={c} index={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline">
            <Link to="/treatments">
              View All Health Concerns <ArrowRight />
            </Link>
          </Button>
        </div>
      </Section>

      {/* THERAPIES */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Therapies"
          title="Experience Traditional Ayurvedic Therapies"
          sub={THERAPY_SECTION_INTRO}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {THERAPIES.map((t) => (
            <TherapyCard key={t.slug} therapy={t} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <h3 className="text-2xl md:text-3xl">Not sure which Ayurvedic therapy is appropriate for you?</h3>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Consult our experienced Ayurvedic doctors at BBETTER Ayurveda. We assess your health requirements and
            recommend suitable treatment options. Available at Kukatpally and Nallagandla, Hyderabad.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link to="/book-appointment">Book Your Consultation</Link>
          </Button>
        </div>
      </Section>

      {/* DOCTORS */}
      <Section>
        <SectionHeading
          eyebrow="Our Doctors"
          title="Meet Our Experienced Ayurvedic Doctors"
          sub="Professional Knowledge. Individual Attention. Traditional Expertise."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {DOCTORS.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      </Section>

      <ApproachSection />

      {/* CLINICS */}
      <Section className="bg-surface">
        <SectionHeading eyebrow="Our Clinics" title="Visit BBETTER Ayurveda" sub="Two clinics in Hyderabad. One number for both: +91 92475 34449." />
        <div className="grid gap-6 lg:grid-cols-2">
          {BRANCHES.map((b) => (
            <ClinicCard key={b.id} branch={b} />
          ))}
        </div>
      </Section>

      <GallerySection />
      <PatientStoriesSection />
      <TestimonialsSection />
      <FaqSection />

      <div className="container-page pb-16 pt-4">
        <MedicalNote />
      </div>

      <CtaBand />
    </>
  );
}
