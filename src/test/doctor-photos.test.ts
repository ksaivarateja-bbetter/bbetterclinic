import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { getDoctor } from "@/config/site";

describe("Original doctor photographs", () => {
  it.each([
    ["dr-madhuri", "5e33d2771d48d44d8b9b73cbec8684d1c2a7276787d8f0e9179ee3868593ae92"],
    ["dr-deepa", "87a2d6587d5a9d6ca6d290396bc8633bcee3f8aff82b203ea4fe85b2adc67438"],
    ["dr-gayatri", "ce64aca00009325d2875e12103b74f1f22370f0d13bd359a17ee5cfe84d3ad5a"],
  ])("serves the unmodified original for %s from the public directory", (id, hash) => {
    const path = `/images/doctors/${id}.png`;
    expect(getDoctor(id)?.photo).toBe(path);
    const bytes = readFileSync(new URL(`../../public${path}`, import.meta.url));
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(hash);
    expect(bytes.readUInt32BE(16)).toBe(1086);
    expect(bytes.readUInt32BE(20)).toBe(1448);
  });
});