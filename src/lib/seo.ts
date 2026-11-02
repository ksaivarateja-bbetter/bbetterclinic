import { SITE } from "@/config/site";

interface SeoInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

/** Builds unique per-page meta + canonical link for a route head(). */
export function seo({ title, description, path, type = "website" }: SeoInput) {
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  const links = SITE.url ? [{ rel: "canonical", href: `${SITE.url}${path}` }] : [];
  if (SITE.url) meta.push({ property: "og:url", content: `${SITE.url}${path}` });
  return { meta, links };
}

export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(SITE.url ? { item: `${SITE.url}${it.path}` } : {}),
    })),
  });
}
