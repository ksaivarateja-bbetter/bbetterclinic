import { describe, expect, it } from "vitest";
import { SKIN_HEALTH_PAGES, getSkinHealthPage } from "@/data/skin-health";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { CONCERN_CATEGORIES, HEALTH_CONCERNS } from "@/data/health-concerns";
import { seo } from "@/lib/seo";

const CONDITION_SLUGS = ["psoriasis", "eczema", "acne", "hair-scalp-conditions"];

describe("Batch 5 routes and medical safeguards", () => {
  it("preserves the existing skin category URL without duplication", () => {
    expect(CONCERN_CATEGORIES.find((category) => category.id === "skin")?.page).toBe("skin-health");
    expect(TREATMENTS.filter((page) => page.slug === "skin-health")).toHaveLength(1);
    expect(getSkinHealthPage("skin-health")?.h1).toBe("Skin Health");
  });

  it("registers the category and all four requested condition URLs exactly once", () => {
    expect(SKIN_HEALTH_PAGES.map((page) => page.slug)).toEqual(["skin-health", ...CONDITION_SLUGS]);
    for (const slug of CONDITION_SLUGS) expect(TREATMENTS.filter((page) => page.slug === slug)).toHaveLength(1);
    expect(getSkinHealthPage("skin-health")?.conditionCards?.map((card) => card.slug)).toEqual(CONDITION_SLUGS);
  });

  it("never automatically assigns therapies and keeps warnings and all 20 FAQs", () => {
    for (const page of SKIN_HEALTH_PAGES) {
      expect(page.relatedTherapies).toEqual([]);
      expect(page.sections.some((section) => /medical attention|^Important$/.test(section.heading))).toBe(true);
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
    for (const slug of CONDITION_SLUGS) expect(getSkinHealthPage(slug)?.faqs).toHaveLength(5);
  });

  it("connects existing psoriasis, eczema and hair-loss concerns to their dedicated pages", () => {
    expect(HEALTH_CONCERNS.find((concern) => concern.slug === "psoriasis")?.page).toBe("psoriasis");
    expect(HEALTH_CONCERNS.find((concern) => concern.slug === "eczema")?.page).toBe("eczema");
    expect(HEALTH_CONCERNS.find((concern) => concern.slug === "hair-loss")?.page).toBe("hair-scalp-conditions");
  });

  it("uses the exact supplied condition metadata and production self-referencing URLs", () => {
    const expected = {
      psoriasis: ["Psoriasis Care & Consultation in Hyderabad | BBETTER Ayurveda", "Learn about psoriasis symptoms, common triggers and assessment options. Book an individual consultation at BBETTER Ayurveda, Hyderabad."],
      eczema: ["Eczema Care & Consultation in Hyderabad | BBETTER Ayurveda", "Understand eczema symptoms, skin-care basics and when to seek medical advice. Book an individual consultation at BBETTER Ayurveda."],
      acne: ["Acne Care & Consultation in Hyderabad | BBETTER Ayurveda", "Learn about acne types, contributing factors and safe skin-care practices. Book an individual consultation at BBETTER Ayurveda, Hyderabad."],
      "hair-scalp-conditions": ["Hair Fall & Scalp Care Consultation in Hyderabad | BBETTER Ayurveda", "Explore common causes of hair shedding, thinning and scalp concerns. Book an individual hair and scalp consultation at BBETTER Ayurveda."],
    } as const;
    for (const page of SKIN_HEALTH_PAGES) {
      if (page.slug !== "skin-health") expect([page.seoTitle, page.seoDescription]).toEqual(expected[page.slug as keyof typeof expected]);
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
  });
});
