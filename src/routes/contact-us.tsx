import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Languages, MapPin, Phone } from "lucide-react";
import { BRANCHES, SITE } from "@/config/site";
import { breadcrumbLd, seo } from "@/lib/seo";
import { PageHeader, Section } from "@/components/site/Blocks";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { CallLink, DirectionsLink, WhatsAppLink, WhatsAppIcon } from "@/components/site/ContactLinks";
import { FaqSection } from "@/components/site/Sections";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    ...seo({
      title: "Contact BBETTER Ayurveda | Call +91 92475 34449 – Kukatpally & Nallagandla",
      description:
        "Contact BBETTER Ayurveda by phone, WhatsApp or appointment request. Clinics in Kukatpally and Nallagandla, Hyderabad, open 9 AM – 8 PM.",
      path: "/contact-us",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us" }])],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
        eyebrow="Contact Us"
        title="We're Here to Help"
        intro="Call, WhatsApp or send an appointment request. One number reaches both of our clinics."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl bg-card p-7 shadow-soft">
            <Phone className="size-6 text-gold" aria-hidden />
            <h2 className="mt-4 text-2xl">Call us</h2>
            <CallLink unstyled location="contact_card" className="mt-2 block font-serif text-2xl text-primary hover:underline">
              {SITE.phoneDisplay}
            </CallLink>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-4" aria-hidden /> {SITE.timings}
            </p>
          </div>
          <div className="rounded-3xl bg-card p-7 shadow-soft">
            <WhatsAppIcon className="size-6 text-gold" />
            <h2 className="mt-4 text-2xl">WhatsApp</h2>
            <p className="mt-2 text-sm text-muted-foreground">Send us a message and our team will reply during clinic hours.</p>
            <WhatsAppLink location="contact_card" size="sm" className="mt-4">
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
          <div className="rounded-3xl bg-card p-7 shadow-soft">
            <Languages className="size-6 text-gold" aria-hidden />
            <h2 className="mt-4 text-2xl">Languages</h2>
            <p className="mt-2 text-sm text-muted-foreground">Consultations in {SITE.languages.join(", ")}.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {BRANCHES.map((b) => (
            <div key={b.id} className="rounded-3xl border bg-card p-7">
              <h2 className="text-2xl">
                <Link to="/clinic/$slug" params={{ slug: b.id }} className="hover:text-primary">
                  {b.name}
                </Link>
              </h2>
              <p className="mt-3 flex gap-2 text-sm leading-relaxed text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> {b.addressFull}
              </p>
              <DirectionsLink href={b.mapsUrl} branch={b.id} size="sm" className="mt-5" />
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-4xl">Request an Appointment</h2>
          <AppointmentForm />
        </div>
      </Section>
      <FaqSection />
    </>
  );
}
