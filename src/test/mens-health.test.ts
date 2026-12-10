import { describe, expect, it } from "vitest";
import { MENS_HEALTH_PAGES, getMensHealthPage } from "@/data/mens-health";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { seo } from "@/lib/seo";

const SLUGS = ["mens-health", "mens-wellness", "sexual-wellness-concerns"];

describe("Batch 8 navigation and medical safety", () => {
  it("registers exactly the requested pages and preserves the category slug", () => {
    expect(MENS_HEALTH_PAGES.map((page) => page.slug)).toEqual(SLUGS);
    for (const slug of SLUGS) expect(TREATMENTS.filter((page) => page.slug === slug)).toHaveLength(1);
  });
  it("assigns category cards exclusively to both condition pages", () => {
    expect(getMensHealthPage("mens-health")?.conditionCards?.map((card) => card.slug)).toEqual(SLUGS.slice(1));
  });
  it("connects every sibling destination without self-links", () => {
    for (const page of MENS_HEALTH_PAGES) {
      expect(page.relatedConditions).toEqual(SLUGS.filter((slug) => slug !== page.slug));
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
  });
  it("does not automatically assign therapies, medicines or treatment plans", () => {
    for (const page of MENS_HEALTH_PAGES) {
      expect(page.relatedTherapies).toEqual([]);
      expect(page.approach).toEqual([]);
    }
  });
  it("retains emergency and prescribed-care safeguards", () => {
    expect(getMensHealthPage("sexual-wellness-concerns")?.warning.paragraphs.join(" ")).toContain("Seek emergency care for an erection lasting four hours or longer, sudden severe testicular pain");
    expect(getMensHealthPage("mens-wellness")?.warning.paragraphs.join(" ")).toContain("Seek urgent care for chest pain, severe breathlessness, fainting, sudden weakness");
    expect(getMensHealthPage("mens-health")?.monitoringNote).toBe("Prostate symptoms should be evaluated by a urologist. Please continue any prescribed treatment and follow-up tests.");
  });
  it("self-references the confirmed production domain", () => {
    for (const page of MENS_HEALTH_PAGES) {
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
});
