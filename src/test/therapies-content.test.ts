import { describe, expect, it } from "vitest";
import { THERAPIES } from "@/data/therapies";

const SLUGS = ["panchakarma", "abhyanga", "janu-basti", "kati-basti", "shirodhara", "nasya", "virechana", "basti"];

describe("therapy content", () => {
  it("keeps the eight existing therapy URLs", () => {
    expect(THERAPIES.map((t) => t.slug)).toEqual(SLUGS);
  });
  it("uses unique SEO titles and descriptions", () => {
    expect(new Set(THERAPIES.map((t) => t.seoTitle)).size).toBe(8);
    expect(new Set(THERAPIES.map((t) => t.seoDescription)).size).toBe(8);
  });
  it("gives every therapy five FAQs and precautions", () => {
    for (const t of THERAPIES) {
      expect(t.faqs).toHaveLength(5);
      expect(t.precautions.length).toBeGreaterThan(0);
    }
  });
  it("links related therapies only to existing pages", () => {
    for (const t of THERAPIES) for (const r of t.relatedTherapies) expect(SLUGS).toContain(r);
  });
  it("uses the clinic-supplied Panchakarma SEO title", () => {
    expect(THERAPIES[0]?.seoTitle).toBe("Panchakarma Treatment in Hyderabad | BBETTER Ayurveda");
  });
});
