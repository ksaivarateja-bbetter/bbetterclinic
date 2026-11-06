import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";
import { BRANCHES, NAV_LINKS, SITE } from "@/config/site";
import { THERAPIES } from "@/data/therapies";
import { Logo } from "./Logo";
import { CallLink, WhatsAppLink, WhatsAppIcon } from "./ContactLinks";

export function Footer() {
  return (
    <footer className="bg-forest">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            An Ayurvedic healthcare clinic in Kukatpally and Nallagandla, Hyderabad, with experienced MD
            Ayurveda-qualified doctors.
          </p>
          <div className="space-y-2 text-sm text-primary-foreground/85">
            <CallLink unstyled location="footer" className="flex items-center gap-2 hover:text-gold">
              <Phone className="size-4 text-gold" /> {SITE.phoneDisplay}
            </CallLink>
            <WhatsAppLink unstyled location="footer" className="flex items-center gap-2 hover:text-gold">
              <WhatsAppIcon className="size-4 text-gold" /> WhatsApp us
            </WhatsAppLink>
            <p className="flex items-center gap-2">
              <Clock className="size-4 text-gold" aria-hidden /> {SITE.timings}
            </p>
          </div>
        </div>

        <div>
          <h2 className="eyebrow mb-5">Explore</h2>
          <ul className="space-y-2.5 text-sm text-primary-foreground/80">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/patient-experiences" className="hover:text-gold">
                Patient Experiences
              </Link>
            </li>
            <li>
              <Link to="/book-appointment" className="hover:text-gold">
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow mb-5">Therapies</h2>
          <ul className="space-y-2.5 text-sm text-primary-foreground/80">
            {THERAPIES.map((t) => (
              <li key={t.slug}>
                <Link to="/therapies/$slug" params={{ slug: t.slug }} className="hover:text-gold">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h2 className="eyebrow">Our Clinics</h2>
          {BRANCHES.map((b) => (
            <div key={b.id} className="text-sm text-primary-foreground/80">
              <Link
                to="/clinic/$slug"
                params={{ slug: b.id }}
                className="font-serif text-lg text-primary-foreground hover:text-gold"
              >
                {b.name}
              </Link>
              <p className="mt-1 flex gap-2 leading-relaxed">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span>{b.addressFull}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-page space-y-4 py-8 text-xs leading-relaxed text-primary-foreground/60">
          <p>
            <strong className="font-semibold text-primary-foreground/80">Medical disclaimer:</strong> Information on this
            website is for general education and is not a substitute for professional medical advice, diagnosis or
            treatment. Treatment suitability varies by patient and requires individual assessment by a qualified doctor.
            Do not stop or change prescribed medicines without advice from your treating doctor. In an emergency, call
            108 or visit the nearest hospital.{" "}
            <Link to="/medical-disclaimer" className="underline hover:text-gold">
              Read the full disclaimer
            </Link>
            .
          </p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <li>
                <Link to="/privacy-policy" className="hover:text-gold">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-gold">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/medical-disclaimer" className="hover:text-gold">
                  Medical Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
