import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { SITE, whatsappHref } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonProps } from "@/components/ui/button";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4", className)} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.21 4.25-9.45 9.48-9.45a9.4 9.4 0 0 1 6.7 2.78 9.38 9.38 0 0 1 2.77 6.69c0 5.21-4.25 9.45-9.47 9.45zm8.06-17.52A11.32 11.32 0 0 0 12.05.64C5.77.64.66 5.74.66 12.01c0 2 .52 3.96 1.52 5.68L.57 23.36l5.8-1.52a11.4 11.4 0 0 0 5.67 1.45h.01c6.28 0 11.39-5.1 11.39-11.37 0-3.04-1.18-5.9-3.33-8.04z" />
    </svg>
  );
}

type Variant = ButtonProps["variant"];
type Size = ButtonProps["size"];

interface LinkProps {
  children?: ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
  location: string;
  unstyled?: boolean;
  message?: string;
}

export function CallLink({ children, className, variant = "outline", size, location, unstyled }: LinkProps) {
  return (
    <a
      href={SITE.telHref}
      onClick={() => trackEvent("click_to_call", { location })}
      className={unstyled ? className : cn(buttonVariants({ variant, size }), className)}
      aria-label={`Call ${SITE.name} on ${SITE.phoneDisplay}`}
    >
      {children ?? (
        <>
          <Phone /> Call Now
        </>
      )}
    </a>
  );
}

export function WhatsAppLink({ children, className, variant = "whatsapp", size, location, unstyled, message }: LinkProps) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { location })}
      className={unstyled ? className : cn(buttonVariants({ variant, size }), className)}
      aria-label={`Chat with ${SITE.name} on WhatsApp`}
    >
      {children ?? (
        <>
          <WhatsAppIcon /> WhatsApp
        </>
      )}
    </a>
  );
}

export function DirectionsLink({
  href,
  branch,
  children,
  className,
  variant = "outline",
  size,
}: {
  href: string;
  branch: string;
  children?: ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("get_directions", { branch })}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children ?? "Get Directions"}
    </a>
  );
}
