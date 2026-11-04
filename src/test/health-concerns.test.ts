import { describe, expect, it } from "vitest";
import { CONCERN_CATEGORIES, HEALTH_CONCERNS } from "@/data/health-concerns";
import { getTreatment, TREATMENTS } from "@/data/treatments";
import { getBranch } from "@/config/site";

const REQUIRED = [
  "Knee Pain", "Joint Pain", "Lower Back Pain", "Neck / Cervical Pain", "Shoulder Pain", "Muscle Stiffness", "Osteoarthritis", "Low Bone Density",
  "Gas", "Acidity", "Constipation", "Indigestion", "Piles / Hemorrhoids", "Fatty Liver", "Bloating",
  "Varicose Veins", "High Blood Pressure", "High Cholesterol", "High Uric Acid", "Leg Swelling", "Circulation Problems",
  "Type 2 Diabetes", "Overweight / Obesity", "Abdominal Fat", "Thyroid Disorders", "Insulin Resistance", "Metabolic Syndrome",
  "Psoriasis", "Eczema", "Dry Skin", "Itching / Allergies", "Skin Discoloration / Spots",
  "Sciatica", "Migraine", "Numbness / Tingling", "Frequent Headaches",
  "Insomnia", "Low Energy / Fatigue",
  "Prostate Problems", "Sexual Health Concerns",
  "Hair Loss", "PCOS", "Hormonal Imbalance", "Menopause Symptoms", "Iron Deficiency",
];

describe("health concerns", () => {
  it("lists every requested concern exactly once", () => {
    const names = HEALTH_CONCERNS.map((c) => c.name);
    expect(new Set(names).size).toBe(names.length);
    expect([...names].sort()).toEqual([...REQUIRED].sort());
    expect(names.filter((n) => n === "Abdominal Fat")).toHaveLength(1);
    expect(names.filter((n) => n === "Low Bone Density")).toHaveLength(1);
  });

  it("has 9 categories and no empty ones", () => {
    expect(CONCERN_CATEGORIES).toHaveLength(9);
    for (const cat of CONCERN_CATEGORIES) expect(HEALTH_CONCERNS.some((c) => c.category === cat.id)).toBe(true);
  });

  it("links only to existing treatment pages with unique URLs", () => {
    for (const c of HEALTH_CONCERNS) if (c.page) expect(getTreatment(c.page)).toBeDefined();
    for (const c of CONCERN_CATEGORIES) expect(getTreatment(c.page)).toBeDefined();
    const slugs = TREATMENTS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps the original treatment page URLs", () => {
    for (const s of ["joint-musculoskeletal-health", "digestive-health", "skin-health", "vascular-health", "lifestyle-wellness", "other-health-concerns"])
      expect(getTreatment(s)).toBeDefined();
  });

  it("flags monitoring for diabetes, BP, thyroid, fatty liver and iron deficiency", () => {
    for (const n of ["Type 2 Diabetes", "High Blood Pressure", "Thyroid Disorders", "Fatty Liver", "Iron Deficiency", "High Cholesterol"])
      expect(HEALTH_CONCERNS.find((c) => c.name === n)?.monitoring).toBe(true);
  });
});

describe("branch maps", () => {
  it("uses the correct embed for each branch", () => {
    expect(getBranch("kukatpally")?.mapEmbedSrc).toContain("0x125be56d8d8f58fb");
    expect(getBranch("kukatpally")?.mapEmbedSrc).toContain("BBETTER%20Ayurveda%20Clinic!");
    expect(getBranch("nallagandla")?.mapEmbedSrc).toContain("0x409e5bcaf2b6a29a");
    expect(getBranch("nallagandla")?.mapEmbedSrc).toContain("NALLAGANDLA");
  });
});
