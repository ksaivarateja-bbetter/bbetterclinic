import { describe, expect, it } from "vitest";
import { DIGESTIVE_HEALTH_PAGES } from "@/data/digestive-health";
import { getTreatment, TREATMENTS } from "@/data/treatments";
import { HEALTH_CONCERNS } from "@/data/health-concerns";
import { seo } from "@/lib/seo";

const slugs = ["digestive-health", "piles", "anal-fissure", "acidity", "constipation", "ibs", "fatty-liver"];

describe("Batch 2 digestive destinations", () => {
  it("preserves the category URL and registers exactly six individual destinations without duplicates", () => {
    expect(DIGESTIVE_HEALTH_PAGES.map((page) => page.slug)).toEqual(slugs);
    for (const slug of slugs) expect(TREATMENTS.filter((page) => page.slug === slug)).toHaveLength(1);
    expect(getTreatment("anal-fissures")).toBeUndefined();
  });
  it("makes all six conditions reachable from the original category", () => {
    expect(DIGESTIVE_HEALTH_PAGES[0]?.conditionCards?.map((card) => card.slug)).toEqual(slugs.slice(1));
  });
  it("resolves related digestive destinations and existing other health categories", () => {
    for (const page of DIGESTIVE_HEALTH_PAGES) {
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
      if (page.slug !== "digestive-health") {
        expect(page.relatedConditions).toContain("digestive-health");
        expect(page.relatedConditions.some((slug) => ["metabolic-health", "lifestyle-wellness", "heart-circulatory-health"].includes(slug))).toBe(true);
      }
    }
  });
  it("does not automatically recommend a therapy for any digestive condition", () => {
    for (const page of DIGESTIVE_HEALTH_PAGES) expect(page.relatedTherapies).toEqual([]);
  });
  it("uses self-referencing confirmed production SEO URLs", () => {
    for (const page of DIGESTIVE_HEALTH_PAGES) {
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
  it("updates existing digestive concern links without changing their card identities", () => {
    for (const [concern, page] of [["piles-hemorrhoids", "piles"], ["acidity", "acidity"], ["constipation", "constipation"], ["fatty-liver", "fatty-liver"]]) {
      expect(HEALTH_CONCERNS.find((item) => item.slug === concern)?.page).toBe(page);
    }
  });
});