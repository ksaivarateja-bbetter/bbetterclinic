import { Link } from "@tanstack/react-router";
import {
  CalendarCheck,
  ClipboardList,
  GraduationCap,
  HandHeart,
  Languages,
  MessagesSquare,
  Repeat,
  Stethoscope,
  UserRoundCheck,
  Flower2,
  HeartHandshake,
} from "lucide-react";
import { FAQS } from "@/data/faqs";
import { BRANCHES } from "@/config/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CallLink, WhatsAppLink } from "./ContactLinks";
import { Section, SectionHeading } from "./Blocks";

const WHY = [
  { icon: Stethoscope, title: "Experienced Ayurvedic Doctors", text: "Our doctors bring 9+ and 13+ years of individual clinical experience." },
  { icon: GraduationCap, title: "MD Ayurveda Qualified Practitioners", text: "Every consulting doctor holds an MD in Ayurveda." },
  { icon: UserRoundCheck, title: "Personalised Consultations", text: "Time to understand your history, routine and concerns before any recommendation." },
  { icon: Flower2, title: "Multiple Traditional Therapies", text: "Panchakarma, Abhyanga, Basti therapies, Shirodhara, Nasya and more — when suitable." },
  { icon: HeartHandshake, title: "Patient-Centred Healthcare", text: "Clear explanations, honest guidance and follow-up through your care." },
  { icon: Languages, title: "Telugu, English and Hindi Consultations", text: "Speak with your doctor in the language you're most comfortable in." },
];

export function WhyChooseSection() {
  return (
    <Section className="bg-surface">
      <SectionHeading eyebrow="Why BBETTER" title="Why Choose BBETTER Ayurveda?" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl bg-card p-8 shadow-soft transition-shadow hover:shadow-card">
            <span className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-6 text-2xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const STEPS = [
  { icon: CalendarCheck, title: "Book an Appointment", text: "Request online, call or WhatsApp. Our team confirms your slot." },
  { icon: MessagesSquare, title: "Consult Our Doctor", text: "Meet your MD Ayurveda doctor in Telugu, English or Hindi." },
  { icon: ClipboardList, title: "Individual Health Assessment", text: "History, examination and review of any reports you bring." },
  { icon: HandHeart, title: "Personalised Treatment Recommendations", text: "Diet, routine, medicines and therapies — only where suitable." },
  { icon: Repeat, title: "Follow-up Consultation", text: "Review progress and adjust the plan with your doctor." },
];

export function ApproachSection() {
  return (
    <Section>
      <SectionHeading eyebrow="Our Approach" title="Your Healthcare Journey at BBETTER Ayurveda" />
      <ol className="relative grid gap-6 md:grid-cols-5">
        <span aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-gold/40 md:block" />
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative flex gap-5 md:flex-col md:gap-0">
            <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground ring-8 ring-background">
              <Icon className="size-5" aria-hidden />
            </span>
            <div className="md:mt-6">
              <p className="font-serif text-lg text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-xl leading-snug">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const GALLERY = [
  { src: "/images/clinic/clinic-reception.jpg", alt: "Reception area at BBETTER Ayurveda" },
  { src: "/images/clinic/consultation-room.jpg", alt: "Doctor consulting a patient at BBETTER Ayurveda" },
  { src: "/images/clinic/therapy-room.jpg", alt: "Ayurvedic therapy room with traditional wooden therapy table" },
  { src: "/images/clinic/panchakarma-facility.jpg", alt: "Panchakarma facility with Shirodhara stand at BBETTER Ayurveda" },
  { src: "/images/clinic/clinic-interior.jpg", alt: "Waiting area inside BBETTER Ayurveda clinic" },
  { src: "/images/clinic/kukatpally-clinic.png", alt: "BBETTER Ayurveda Kukatpally clinic entrance" },
];

export function GallerySection() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="Inside Our Clinics"
        title="Clinic Gallery"
        sub="Photographs from our Kukatpally and Nallagandla clinics."
      />
      <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {GALLERY.map((photo, i) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={1920}
            height={1440}
            loading="lazy"
            className={`h-full w-full rounded-2xl object-cover shadow-soft ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "md:col-span-2" : ""}`}
          />
        ))}
      </div>
    </Section>
  );
}

export function TestimonialsSection() {
  return (
    <Section className="bg-surface">
      <SectionHeading eyebrow="Google Reviews" title="Reviews from Our Clinics" />
      <div className="grid gap-8 md:grid-cols-2">
        {BRANCHES.map((branch) => (
          <div key={branch.id} className="border-t border-gold/40 pt-6">
            <h3 className="text-2xl">{branch.shortName} Google Reviews</h3>
            <p className="mt-3 text-sm text-muted-foreground">Verified Google reviews are not connected yet.</p>
            <Button asChild variant="link" className="mt-4 tracking-normal">
              <a href={branch.googleReviewsMapsUrl} target="_blank" rel="noopener noreferrer">View Clinic on Google Maps</a>
            </Button>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function FaqSection({ limit }: { limit?: number }) {
  const items = limit ? FAQS.slice(0, limit) : FAQS;
  return (
    <Section className="bg-surface">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" align="left" sub="Can't find what you're looking for? Call or WhatsApp our team." />
          <div className="flex flex-wrap gap-3">
            <CallLink location="faq" />
            <WhatsAppLink location="faq" />
          </div>
        </div>
        <Accordion type="single" collapsible className="rounded-3xl bg-card px-6 shadow-soft md:px-8">
          {items.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="last:border-b-0">
              <AccordionTrigger className="py-6 font-serif text-xl text-primary-deep hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

export function CtaBand({
  title = "Take the First Step Towards Understanding Your Health",
  text = "Consult experienced Ayurvedic doctors at BBETTER Ayurveda and discover treatment options appropriate for your individual health requirements.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-forest">
      <div className="container-page py-20 text-center md:py-24">
        <span className="gold-rule mx-auto mb-8" />
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight text-primary-foreground md:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/80">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="gold" size="lg">
            <Link to="/book-appointment">Book Appointment</Link>
          </Button>
          <CallLink location="cta_band" variant="outline-light" size="lg" />
          <WhatsAppLink location="cta_band" size="lg">
            WhatsApp Us
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
