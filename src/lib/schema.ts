import { BRANCHES, DOCTORS, SITE, getBranch, type Branch, type Doctor } from "@/config/site";
import { jsonLd } from "./seo";

const hours = {
  "@type": "OpeningHoursSpecification",
  // Days of operation not yet confirmed by the clinic — only hours are published.
  opens: SITE.openTime,
  closes: SITE.closeTime,
};

export function clinicLd(b: Branch) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `${SITE.name} – ${b.shortName}`,
    medicalSpecialty: "Ayurveda",
    telephone: SITE.phoneE164,
    ...(SITE.url ? { url: `${SITE.url}/clinic/${b.id}` } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: b.addressLines.slice(0, 2).join(" ").replace(/,\s*$/, ""),
      addressLocality: b.locality,
      addressRegion: SITE.region,
      ...(b.postalCode ? { postalCode: b.postalCode } : {}),
      addressCountry: SITE.country,
    },
    hasMap: b.mapsUrl,
    openingHoursSpecification: hours,
    availableLanguage: SITE.languages,
    employee: DOCTORS.filter((d) => d.branchId === b.id).map((d) => ({
      "@type": "Person",
      name: d.name,
      jobTitle: "Ayurvedic Doctor",
      hasCredential: d.qualification,
    })),
  };
}

export function organizationLd() {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: SITE.name,
    telephone: SITE.phoneE164,
    medicalSpecialty: "Ayurveda",
    ...(SITE.url ? { url: SITE.url } : {}),
    areaServed: "Hyderabad",
    subOrganization: BRANCHES.map(clinicLd),
  });
}

export function physicianLd(d: Doctor) {
  const b = getBranch(d.branchId)!;
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "Physician",
    name: d.name,
    medicalSpecialty: "Ayurveda",
    hasCredential: d.qualification,
    telephone: SITE.phoneE164,
    worksFor: { "@type": "MedicalClinic", name: `${SITE.name} – ${b.shortName}` },
    address: { "@type": "PostalAddress", addressLocality: b.locality, addressRegion: SITE.region, addressCountry: SITE.country },
  });
}
