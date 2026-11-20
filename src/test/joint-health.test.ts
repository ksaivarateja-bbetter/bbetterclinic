import { describe, expect, it } from "vitest";
import { JOINT_HEALTH_PAGES } from "@/data/joint-health";
import { getTreatment, TREATMENTS } from "@/data/treatments";
import { getTherapy } from "@/data/therapies";
import { HEALTH_CONCERNS } from "@/data/health-concerns";

const CONDITIONS = ["joint-pain", "knee-pain", "arthritis", "osteoarthritis", "gout", "cervical-spondylitis", "lumbar-spondylitis"];

describe("Batch 1 treatment destinations", () => {
  it("reuses the original category URL instead of creating a duplicate", () => {
    expect(JOINT_HEALTH_PAGES.map((p) => p.slug)).toEqual(["joint-musculoskeletal-health", ...CONDITIONS]);
    expect(getTreatment("joint-bone-health")).toBeUndefined();
    expect(TREATMENTS.filter((p) => p.slug === "joint-musculoskeletal-health")).toHaveLength(1);
  });
  it("makes all seven conditions reachable from the category", () => {
    expect(JOINT_HEALTH_PAGES[0]?.relatedConditions).toEqual(CONDITIONS);
    for (const slug of CONDITIONS) expect(getTreatment(slug)?.slug).toBe(slug);
  });
  it("resolves every related condition and therapy without placeholders", () => {
    for (const p of JOINT_HEALTH_PAGES) {
      for (const slug of p.relatedConditions) expect(getTreatment(slug)?.slug).toBe(slug);
      for (const slug of p.relatedTherapies) expect(getTherapy(slug)?.slug).toBe(slug);
    }
  });
  it("routes existing knee, joint and osteoarthritis cards to their dedicated pages", () => {
    for (const slug of ["joint-pain", "knee-pain", "osteoarthritis"])
      expect(HEALTH_CONCERNS.find((c) => c.slug === slug)?.page).toBe(slug);
  });
});