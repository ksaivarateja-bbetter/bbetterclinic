import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Clock, Phone } from "lucide-react";
import { BRANCHES, DOCTORS, SITE, type BranchId, type DoctorId } from "@/config/site";
import { breadcrumbLd, seo } from "@/lib/seo";
import { PageHeader, Section, MedicalNote } from "@/components/site/Blocks";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { CallLink, WhatsAppLink } from "@/components/site/ContactLinks";

const searchSchema = z.object({
  doctor: z.enum(DOCTORS.map((d) => d.id) as [DoctorId, ...DoctorId[]]).optional().catch(undefined),
  branch: z.enum(BRANCHES.map((b) => b.id) as [BranchId, ...BranchId[]]).optional().catch(undefined),
});

export const Route = createFileRoute("/book-appointment")({
  validateSearch: searchSchema,
  head: () => ({
    ...seo({
      title: "Book an Ayurvedic Consultation in Kukatpally or Nallagandla | BBETTER Ayurveda",
      description:
        "Request an appointment with an MD Ayurveda doctor at BBETTER Ayurveda, Hyderabad. Choose your branch, doctor, date and time — our team will confirm.",
      path: "/book-appointment",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Book Appointment", path: "/book-appointment" }])],
  }),
  component: BookPage,
});

function BookPage() {
  const { doctor, branch } = Route.useSearch();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Book Appointment" }]}
        eyebrow="Appointments"
        title="Book Your Ayurvedic Consultation"
        intro="Send us an appointment request and our clinic team will call you to confirm your consultation."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <AppointmentForm defaultDoctor={doctor} defaultBranch={branch} />
          <aside className="space-y-6">
            <div className="rounded-3xl bg-card p-7 shadow-soft">
              <h2 className="text-2xl">Prefer to talk?</h2>
              <p className="mt-2 text-sm text-muted-foreground">One number for both branches.</p>
              <p className="mt-4 flex items-center gap-2 font-serif text-2xl text-primary-deep">
                <Phone className="size-5 text-gold" aria-hidden /> {SITE.phoneDisplay}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 text-gold" aria-hidden /> {SITE.timings}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <CallLink location="book_page" size="sm" />
                <WhatsAppLink location="book_page" size="sm" />
              </div>
            </div>
            <div className="rounded-3xl bg-card p-7 shadow-soft">
              <h2 className="text-2xl">Doctors by branch</h2>
              {BRANCHES.map((b) => (
                <div key={b.id} className="mt-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{b.shortName}</p>
                  <p className="mt-1 font-serif text-lg text-primary-deep">
                    {DOCTORS.filter((d) => d.branchId === b.id)
                      .map((d) => d.name)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </div>
            <MedicalNote />
          </aside>
        </div>
      </Section>
    </>
  );
}
