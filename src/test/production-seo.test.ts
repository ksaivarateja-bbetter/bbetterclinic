import { describe, expect, it } from "vitest";
import { SITE } from "@/config/site";
import { JOINT_HEALTH_PAGES } from "@/data/joint-health";
import { seo } from "@/lib/seo";

const PRODUCTION_ORIGIN = "https://www.bbetterayurvedaclinics.com";

describe("production SEO URLs", () => {
  it("uses the confirmed production domain", () => {
    expect(SITE.url).toBe(PRODUCTION_ORIGIN);
  });

  it.each(JOINT_HEALTH_PAGES.map((page) => page.slug))(
    "builds self-referencing production metadata for /treatments/%s",
    (slug) => {
      const path = `/treatments/${slug}`;
      const metadata = seo({ title: "Test", description: "Test", path });
      const pageUrl = `${PRODUCTION_ORIGIN}${path}`;

      expect(metadata.links).toEqual([{ rel: "canonical", href: pageUrl }]);
      expect(metadata.meta).toContainEqual({ property: "og:url", content: pageUrl });
      expect(JSON.stringify(metadata)).not.toContain("lovable.app");
    },
  );
});
