import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { CallLink, WhatsAppLink, WhatsAppIcon } from "./ContactLinks";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="hidden bg-primary-deep text-primary-foreground/85 lg:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <p className="flex items-center gap-2">
            <Clock className="size-3.5 text-gold" aria-hidden />
            Both clinics open {SITE.timings} · Kukatpally & Nallagandla, Hyderabad
          </p>
          <div className="flex items-center gap-5">
            <CallLink unstyled location="topbar" className="flex items-center gap-1.5 hover:text-gold">
              <Phone className="size-3.5" /> {SITE.phoneDisplay}
            </CallLink>
            <WhatsAppLink unstyled location="topbar" className="flex items-center gap-1.5 hover:text-gold">
              <WhatsAppIcon className="size-3.5" /> WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>

      <div className="container-page flex h-18 items-center justify-between gap-6 py-3">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className="rounded-full px-3 py-2 text-[0.84rem] font-medium text-foreground/80 transition-colors hover:text-primary data-[status=active]:text-primary"
                  activeProps={{ "data-status": "active", className: "text-primary font-semibold" } as never}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CallLink location="header" variant="ghost" size="icon" className="xl:hidden">
            <Phone />
          </CallLink>
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/book-appointment">Book Appointment</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[86vw] max-w-sm flex-col bg-background p-0 [&>button]:hidden">
              <div className="flex items-center justify-between border-b px-5 py-4">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
                <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="size-5" />
                </Button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                  {NAV_LINKS.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        onClick={() => setOpen(false)}
                        activeOptions={{ exact: l.to === "/" }}
                        className="block rounded-xl px-4 py-3 font-serif text-xl text-primary-deep transition-colors hover:bg-secondary"
                        activeProps={{ className: "bg-secondary" }}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-2 border-t p-5">
                <Button asChild className="w-full">
                  <Link to="/book-appointment" onClick={() => setOpen(false)}>
                    Book Appointment
                  </Link>
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <CallLink location="mobile_menu" />
                  <WhatsAppLink location="mobile_menu" />
                </div>
                <p className="pt-2 text-center text-xs text-muted-foreground">Open {SITE.timings}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
