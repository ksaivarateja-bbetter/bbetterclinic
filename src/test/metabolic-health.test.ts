import { describe, expect, it } from "vitest";
import { METABOLIC_HEALTH_PAGES, getMetabolicHealthPage } from "@/data/metabolic-health";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { CONCERN_CATEGORIES, HEALTH_CONCERNS } from "@/data/health-concerns";
import { seo } from "@/lib/seo";

describe("Batch 4 destination and suitability rules", () => {
  it("preserves the existing metabolic category URL without duplication", () => {
    expect(CONCERN_CATEGORIES.find((c) => c.id === "metabolic")?.page).toBe("metabolic-health");
    expect(TREATMENTS.filter((p) => p.slug === "metabolic-health")).toHaveLength(1);
  });
  it("registers all four requested condition URLs exactly once", () => {
    expect(METABOLIC_HEALTH_PAGES.map((p) => p.slug)).toEqual([
      "metabolic-health", "diabetes", "high-cholesterol", "obesity", "uric-acid",
    ]);
    for (const slug of ["diabetes", "high-cholesterol", "obesity", "uric-acid"]) {
      expect(TREATMENTS.filter((p) => p.slug === slug)).toHaveLength(1);
    }
  });
  it("never automatically assigns therapies to any Batch 4 page", () => {
    for (const page of METABOLIC_HEALTH_PAGES) expect(page.relatedTherapies).toEqual([]);
  });
  it("connects the category cards and existing metabolic concern destinations", () => {
    expect(getMetabolicHealthPage("metabolic-health")?.conditionCards?.map((c) => c.slug)).toEqual([
      "diabetes", "high-cholesterol", "obesity", "uric-acid",
    ]);
    expect(HEALTH_CONCERNS.find((c) => c.slug === "type-2-diabetes")?.page).toBe("diabetes");
    expect(HEALTH_CONCERNS.find((c) => c.slug === "overweight-obesity")?.page).toBe("obesity");
    for (const page of METABOLIC_HEALTH_PAGES) {
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
  });
  it("uses self-referencing canonical and Open Graph URLs on the confirmed production domain", () => {
    for (const page of METABOLIC_HEALTH_PAGES) {
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
});