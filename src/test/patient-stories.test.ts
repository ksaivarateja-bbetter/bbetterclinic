import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { PATIENT_STORIES, MORE_PATIENT_STORIES_URL, patientStoryEmbedUrl } from "@/data/patient-stories";

describe("supplied patient stories", () => {
  it.each([
    ["f0z3tu4XgZ4", "4908b1bab4f28d2eca11bcb6085c806f49be18d3fcff05d8cd8fe579b3e91b23"],
    ["LGNqmBk5tkY", "9d91818560f262639493862fdcdba96e0c13462313bbf688d0703f483eff89fd"],
    ["WzWEmIfNtdU", "8b75fe4ee5d516d87f07ab405aff60b7b4347bd22059ad0fd483eb1117dd013a"],
    ["NRRS3crnAUM", "d19ba2df5f90bdf48662c40aa214fddd4e8072b1a77bc91a2f077c0f798cd51a"],
  ])("serves the unchanged original thumbnail for %s without a Lovable proxy", (id, hash) => {
    const path = `/images/patient-stories/patient-story-${id}.jpg`;
    expect(PATIENT_STORIES.find((story) => story.id === id)?.thumbnail).toBe(path);
    const bytes = readFileSync(`${process.cwd()}/public${path}`);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(hash);
  });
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