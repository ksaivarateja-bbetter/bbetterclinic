import { describe, expect, it } from "vitest";
import { doctorsForBranch } from "@/config/site";
import { availableSlots, buildAppointmentSchema, normalizeIndianMobile } from "@/lib/appointment";

// 2026-11-02 10:00 IST == 04:30 UTC
const NOW = new Date("2026-11-02T04:30:00Z");
const schema = buildAppointmentSchema(() => NOW);
const base = {
  submissionId: "test-submission-123",
  patientName: "Ravi Kumar",
  mobile: "9876543210",
  branch: "kukatpally",
  date: "2026-11-03",
  time: "10:00",
};
const errorsFor = (data: object) => {
  const r = schema.safeParse(data);
  return r.success ? [] : r.error.issues.map((i) => String(i.path[0]));
};

describe("branch → doctor mapping", () => {
  it("Kukatpally offers Dr. Madhuri and Dr. Deepa", () => {
    expect(doctorsForBranch("kukatpally").map((d) => d.id)).toEqual(["dr-madhuri", "dr-deepa"]);
  });
  it("Nallagandla offers Dr. Gayatri", () => {
    expect(doctorsForBranch("nallagandla").map((d) => d.id)).toEqual(["dr-gayatri"]);
  });
  it.each(["kukatpally", "nallagandla"])("accepts %s requests without a doctor", (branch) => {
    expect(schema.safeParse({ ...base, branch }).success).toBe(true);
  });
  it("discards legacy doctor selections from appointment data", () => {
    const result = schema.parse({ ...base, doctor: "dr-gayatri" });
    expect(result).not.toHaveProperty("doctor");
  });
});

describe("mobile validation", () => {
  it("accepts 10-digit Indian mobiles with optional +91", () => {
    expect(normalizeIndianMobile("98765 43210")).toBe("+919876543210");
    expect(normalizeIndianMobile("+91 6123456789")).toBe("+916123456789");
  });
  it("rejects numbers not starting 6–9 or wrong length", () => {
    expect(normalizeIndianMobile("5876543210")).toBeNull();
    expect(normalizeIndianMobile("98765")).toBeNull();
  });
});

describe("dates and times", () => {
  it("accepts a valid future request", () => {
    expect(errorsFor(base)).toEqual([]);
  });
  it("rejects past dates", () => {
    expect(errorsFor({ ...base, date: "2026-11-01" })).toContain("date");
  });
  it("rejects a time that has already passed today", () => {
    expect(errorsFor({ ...base, date: "2026-11-02", time: "09:30" })).toContain("time");
  });
  it("only offers slots between 9:00 AM and 7:30 PM", () => {
    const slots = availableSlots("2026-11-03", NOW);
    expect(slots[0]?.value).toBe("09:00");
    expect(slots.at(-1)?.value).toBe("19:30");
  });
  it("requires name, mobile, branch, date and time", () => {
    const errs = errorsFor({ submissionId: "test-submission-123" });
    for (const f of ["patientName", "mobile", "branch", "date", "time"]) expect(errs).toContain(f);
  });
});
