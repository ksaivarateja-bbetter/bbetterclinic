import { Link } from "@tanstack/react-router";
import { CalendarCheck, Phone } from "lucide-react";
import { CallLink, WhatsAppLink, WhatsAppIcon } from "./ContactLinks";

/** Floating WhatsApp button (all pages) + persistent mobile action bar. */
export function FloatingActions() {
  return (
    <>
      <WhatsAppLink
        unstyled
        location="floating"
        className="fixed bottom-20 right-4 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform hover:scale-105 md:bottom-6 md:right-6"
      >
        <WhatsAppIcon className="size-7" />
        <span className="sr-only">Chat on WhatsApp</span>
      </WhatsAppLink>

      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <CallLink
          unstyled
          location="mobile_bar"
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-semibold text-primary"
        >
          <Phone className="size-5" /> Call
        </CallLink>
        <WhatsAppLink
          unstyled
          location="mobile_bar"
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-semibold text-primary"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp
        </WhatsAppLink>
        <Link
          to="/book-appointment"
          className="flex flex-col items-center gap-1 bg-primary py-2.5 text-[0.7rem] font-semibold text-primary-foreground"
        >
          <CalendarCheck className="size-5" /> Book
        </Link>
      </nav>
    </>
  );
}
