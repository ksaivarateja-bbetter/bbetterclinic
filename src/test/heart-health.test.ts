import { describe, expect, it } from "vitest";
import { HEART_HEALTH_PAGES, getHeartHealthPage } from "@/data/heart-health";
import { CONCERN_CATEGORIES, HEALTH_CONCERNS } from "@/data/health-concerns";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { seo } from "@/lib/seo";

describe("Batch 3 destination and suitability rules", () => {
  it("preserves the existing category and registers the two condition URLs exactly once", () => {
    expect(CONCERN_CATEGORIES.find((c) => c.id === "heart-circulatory")?.page).toBe("heart-circulatory-health");
    expect(HEART_HEALTH_PAGES.map((p) => p.slug)).toEqual(["heart-circulatory-health", "varicose-veins", "poor-circulation"]);
    for (const slug of ["heart-circulatory-health", "varicose-veins", "poor-circulation"]) {
      expect(TREATMENTS.filter((p) => p.slug === slug)).toHaveLength(1);
    }
  });
  it("never automatically assigns therapies to either condition or its category", () => {
    for (const page of HEART_HEALTH_PAGES) expect(page.relatedTherapies).toEqual([]);
  });
  it("makes both conditions reachable from the category and existing concern entries", () => {
    expect(getHeartHealthPage("heart-circulatory-health")?.conditionCards?.map((c) => c.slug)).toEqual(["varicose-veins", "poor-circulation"]);
    expect(HEALTH_CONCERNS.find((c) => c.slug === "varicose-veins")?.page).toBe("varicose-veins");
    expect(HEALTH_CONCERNS.find((c) => c.slug === "circulation-problems")?.page).toBe("poor-circulation");
    for (const page of HEART_HEALTH_PAGES) {
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
  });
  it("uses the confirmed production domain and self-referencing canonical and Open Graph URLs", () => {
    for (const page of HEART_HEALTH_PAGES) {
      const meta = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      expect(meta.links).toEqual([{ rel: "canonical", href: url }]);
      expect(meta.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
});