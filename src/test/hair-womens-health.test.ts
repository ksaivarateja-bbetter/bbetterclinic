import { describe, expect, it } from "vitest";
import { HAIR_WOMENS_HEALTH_PAGES, getHairWomensHealthPage } from "@/data/hair-womens-health";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { seo } from "@/lib/seo";

const SLUGS = ["hair-womens-health", "hair-fall", "pcos", "menstrual-irregularities", "womens-wellness"];

describe("Batch 9 navigation and care safeguards", () => {
  it("keeps the category slug and registers each requested destination once", () => {
    expect(HAIR_WOMENS_HEALTH_PAGES.map((page) => page.slug)).toEqual(SLUGS);
    for (const slug of SLUGS) expect(TREATMENTS.filter((page) => page.slug === slug)).toHaveLength(1);
    expect(getTreatment("hair-scalp-conditions")?.slug).toBe("hair-scalp-conditions");
  });
  it("assigns the four category cards to their own condition destinations", () => {
    expect(getHairWomensHealthPage("hair-womens-health")?.conditionCards?.map((card) => card.slug)).toEqual(SLUGS.slice(1));
  });
  it("links to the category and sibling conditions without self-links", () => {
    for (const page of HAIR_WOMENS_HEALTH_PAGES) {
      expect(page.relatedConditions).toEqual(SLUGS.filter((slug) => slug !== page.slug));
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
  });
  it("does not automatically assign therapies or treatment plans", () => {
    for (const page of HAIR_WOMENS_HEALTH_PAGES) {
      expect(page.relatedTherapies).toEqual([]);
      expect(page.approach).toEqual([]);
    }
  });
  it("distinguishes prompt hair assessment from emergency symptoms", () => {
    expect(getHairWomensHealthPage("hair-fall")?.warning.emergency).toBe(false);
    for (const slug of ["hair-womens-health", "pcos", "menstrual-irregularities", "womens-wellness"]) {
      expect(getHairWomensHealthPage(slug)?.warning.emergency).toBe(true);
    }
  });
  it("preserves the existing category’s ongoing monitoring guidance", () => {
    expect(getHairWomensHealthPage("hair-womens-health")?.monitoringNote).toBe("Iron deficiency and hormonal conditions need blood tests and medical follow-up. Please continue prescribed iron, hormone or other medicines unless your treating doctor advises otherwise.");
  });
  it("retains pregnancy-related urgent assessment on relevant condition pages", () => {
    expect(getHairWomensHealthPage("pcos")?.warning.paragraphs.join(" ")).toContain("possible pregnancy accompanied by pain or bleeding");
    expect(getHairWomensHealthPage("menstrual-irregularities")?.warning.paragraphs.join(" ")).toContain("possible pregnancy with pain or bleeding");
    expect(getHairWomensHealthPage("womens-wellness")?.warning.paragraphs.join(" ")).toContain("pregnancy-related pain or bleeding");
  });
  it("self-references the requested production domain", () => {
    for (const page of HAIR_WOMENS_HEALTH_PAGES) {
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
});