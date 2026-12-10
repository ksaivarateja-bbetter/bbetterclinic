import { describe, expect, it } from "vitest";
import { SLEEP_WELLNESS_PAGES, getSleepWellnessPage } from "@/data/sleep-wellness";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { CONCERN_CATEGORIES, HEALTH_CONCERNS } from "@/data/health-concerns";
import { seo } from "@/lib/seo";

const SLUGS = ["sleep-general-wellness", "stress", "sleep-disturbances", "fatigue"];

describe("Batch 7 navigation and care rules", () => {
  it("registers exactly the four requested URLs without removing the established lifestyle URL", () => {
    expect(SLEEP_WELLNESS_PAGES.map((page) => page.slug)).toEqual(SLUGS);
    for (const slug of SLUGS) expect(TREATMENTS.filter((page) => page.slug === slug)).toHaveLength(1);
    expect(getTreatment("lifestyle-wellness")?.slug).toBe("lifestyle-wellness");
  });

  it("assigns category cards exclusively to the three requested conditions", () => {
    expect(getSleepWellnessPage("sleep-general-wellness")?.conditionCards?.map((card) => card.slug)).toEqual(["stress", "sleep-disturbances", "fatigue"]);
  });

  it("connects all sibling links to registered pages", () => {
    for (const page of SLEEP_WELLNESS_PAGES) {
      expect(page.relatedConditions).toHaveLength(3);
      expect(page.relatedConditions).not.toContain(page.slug);
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
  });

  it("does not assign herbs, supplements or therapies without individual assessment", () => {
    for (const page of SLEEP_WELLNESS_PAGES) {
      expect(page.relatedTherapies).toEqual([]);
      expect(page.approach).toEqual([]);
    }
  });

  it("links the existing sleep category and its two existing concerns to Batch 7", () => {
    expect(CONCERN_CATEGORIES.find((category) => category.id === "sleep-wellness")?.page).toBe("sleep-general-wellness");
    expect(HEALTH_CONCERNS.find((concern) => concern.slug === "insomnia")?.page).toBe("sleep-disturbances");
    expect(HEALTH_CONCERNS.find((concern) => concern.slug === "low-energy-fatigue")?.page).toBe("fatigue");
  });

  it("self-references the confirmed production domain for all four canonical and Open Graph URLs", () => {
    for (const page of SLEEP_WELLNESS_PAGES) {
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
});