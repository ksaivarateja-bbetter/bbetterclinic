import { describe, expect, it } from "vitest";
import { NEUROLOGICAL_HEALTH_DISCLAIMER, NEUROLOGICAL_HEALTH_PAGES, getNeurologicalHealthPage } from "@/data/neurological-health";
import { TREATMENTS, getTreatment } from "@/data/treatments";
import { CONCERN_CATEGORIES, HEALTH_CONCERNS } from "@/data/health-concerns";
import { seo } from "@/lib/seo";

const CONDITION_SLUGS = ["sciatica", "back-pain", "neck-pain", "migraine", "paralysis", "neuropathy"] as const;

const EXPECTED_METADATA = {
  sciatica: ["Sciatica Consultation & Care in Hyderabad | BBETTER Ayurveda", "Understand sciatica symptoms, possible causes and warning signs. Book an individual consultation at BBETTER Ayurveda, Hyderabad."],
  "back-pain": ["Back Pain Consultation & Care in Hyderabad | BBETTER Ayurveda", "Learn about back pain, possible causes and warning signs. Book an individual consultation at BBETTER Ayurveda, Hyderabad."],
  "neck-pain": ["Neck Pain Consultation & Care in Hyderabad | BBETTER Ayurveda", "Understand neck pain, stiffness, possible causes and warning signs. Book an individual consultation at BBETTER Ayurveda."],
  migraine: ["Migraine Consultation & Care in Hyderabad | BBETTER Ayurveda", "Learn about migraine symptoms, common triggers and headache warning signs. Book an individual consultation at BBETTER Ayurveda."],
  paralysis: ["Paralysis Assessment & Support Consultation in Hyderabad | BBETTER Ayurveda", "Learn about paralysis, possible causes, rehabilitation and emergency warning signs. Book a consultation at BBETTER Ayurveda only after urgent medical needs are addressed."],
  neuropathy: ["Neuropathy Consultation & Care in Hyderabad | BBETTER Ayurveda", "Understand neuropathy symptoms, possible causes and foot-care precautions. Book an individual consultation at BBETTER Ayurveda."],
} as const;

describe("Batch 6 routes and medical safeguards", () => {
  it("preserves the existing neurological category URL without duplication", () => {
    expect(CONCERN_CATEGORIES.find((category) => category.id === "neuro-pain")?.page).toBe("neurological-pain-concerns");
    expect(TREATMENTS.filter((page) => page.slug === "neurological-pain-concerns")).toHaveLength(1);
    expect(getNeurologicalHealthPage("neurological-pain-concerns")?.h1).toBe("Neurological & Pain Concerns");
  });

  it("registers the category and all six requested condition URLs exactly once", () => {
    expect(NEUROLOGICAL_HEALTH_PAGES.map((page) => page.slug)).toEqual(["neurological-pain-concerns", ...CONDITION_SLUGS]);
    for (const slug of CONDITION_SLUGS) expect(TREATMENTS.filter((page) => page.slug === slug)).toHaveLength(1);
    expect(getNeurologicalHealthPage("neurological-pain-concerns")?.conditionCards?.map((card) => card.slug)).toEqual(CONDITION_SLUGS);
  });

  it("never automatically assigns therapies and retains all 30 FAQs and every emergency warning", () => {
    for (const page of NEUROLOGICAL_HEALTH_PAGES) {
      expect(page.relatedTherapies).toEqual([]);
      expect(page.emergency.length).toBeGreaterThan(100);
      for (const slug of page.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
    }
    for (const slug of CONDITION_SLUGS) expect(getNeurologicalHealthPage(slug)?.faqs).toHaveLength(5);
    expect(NEUROLOGICAL_HEALTH_PAGES.reduce((total, page) => total + page.faqs.length, 0)).toBe(30);
  });

  it("keeps stroke and cauda equina instructions explicit and separate from ordinary booking", () => {
    const paralysis = getNeurologicalHealthPage("paralysis");
    expect(paralysis?.emergency).toContain("SUDDEN facial drooping, arm weakness, speech difficulty, sudden vision or balance problems");
    expect(paralysis?.emergency).toContain("call emergency services immediately");
    expect(paralysis?.faqs[0]?.a).toBe("Treat it as an emergency and call emergency services immediately. It may be a stroke. Do not wait or arrange an alternative therapy appointment first.");
    for (const slug of ["sciatica", "back-pain", "neuropathy"]) expect(getNeurologicalHealthPage(slug)?.emergency).toMatch(/bladder or bowel/);
    expect(getNeurologicalHealthPage("back-pain")?.emergency).toContain("progressive leg weakness");
    expect(NEUROLOGICAL_HEALTH_DISCLAIMER).toContain("Do not stop, reduce, delay or replace prescribed medicines, stroke treatment, diabetes treatment, pain treatment or rehabilitation");
  });

  it("connects existing concern cards to the appropriate dedicated Batch 6 pages", () => {
    const expected = {
      "lower-back-pain": "back-pain",
      "neck-cervical-pain": "neck-pain",
      sciatica: "sciatica",
      migraine: "migraine",
      "numbness-tingling": "neuropathy",
    } as const;
    for (const [slug, page] of Object.entries(expected)) expect(HEALTH_CONCERNS.find((concern) => concern.slug === slug)?.page).toBe(page);
  });

  it("uses the exact supplied condition metadata and production self-referencing URLs", () => {
    for (const page of NEUROLOGICAL_HEALTH_PAGES) {
      if (page.slug !== "neurological-pain-concerns") expect([page.seoTitle, page.seoDescription]).toEqual(EXPECTED_METADATA[page.slug as keyof typeof EXPECTED_METADATA]);
      const metadata = seo({ title: page.seoTitle, description: page.seoDescription, path: `/treatments/${page.slug}` });
      const url = `https://www.bbetterayurvedaclinics.com/treatments/${page.slug}`;
      expect(metadata.links).toEqual([{ rel: "canonical", href: url }]);
      expect(metadata.meta.find((tag) => "property" in tag && tag.property === "og:url")?.content).toBe(url);
    }
    expect(new Set(NEUROLOGICAL_HEALTH_PAGES.map((page) => page.seoTitle)).size).toBe(7);
    expect(new Set(NEUROLOGICAL_HEALTH_PAGES.map((page) => page.seoDescription)).size).toBe(7);
  });
});
