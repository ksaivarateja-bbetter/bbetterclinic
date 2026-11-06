import { describe, expect, it } from "vitest";
import { PATIENT_STORIES, MORE_PATIENT_STORIES_URL, patientStoryEmbedUrl } from "@/data/patient-stories";

describe("supplied patient stories", () => {
  it("uses exactly the four supplied video IDs in order", () => {
    expect(PATIENT_STORIES.map((story) => story.id)).toEqual([
      "f0z3tu4XgZ4", "LGNqmBk5tkY", "WzWEmIfNtdU", "NRRS3crnAUM",
    ]);
  });
  it("opens the supplied channel for more stories", () => {
    expect(MORE_PATIENT_STORIES_URL).toBe("https://www.youtube.com/@BBETTERAYURVEDACLINICS/shorts");
  });
  it("uses the corresponding privacy-enhanced player", () => {
    expect(patientStoryEmbedUrl("f0z3tu4XgZ4")).toBe("https://www.youtube-nocookie.com/embed/f0z3tu4XgZ4?autoplay=1&playsinline=1&rel=0");
  });
});