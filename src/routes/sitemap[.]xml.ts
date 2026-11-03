import { createFileRoute } from "@tanstack/react-router";
import { BRANCHES, DOCTORS, SITE } from "@/config/site";
import { THERAPIES } from "@/data/therapies";
import { TREATMENTS } from "@/data/treatments";
import { BLOG_POSTS } from "@/data/blog";

const STATIC = [
  "/",
  "/about-us",
  "/our-doctors",
  "/treatments",
  "/therapies",
  "/our-clinics",
  "/blog",
  "/contact-us",
  "/book-appointment",
  "/privacy-policy",
  "/terms-and-conditions",
  "/medical-disclaimer",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = SITE.url || new URL(request.url).origin;
        const paths = [
          ...STATIC,
          ...DOCTORS.map((d) => `/doctors/${d.id}`),
          ...TREATMENTS.map((t) => `/treatments/${t.slug}`),
          ...THERAPIES.map((t) => `/therapies/${t.slug}`),
          ...BRANCHES.map((b) => `/clinic/${b.id}`),
          ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
