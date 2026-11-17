import { describe, expect, it } from "vitest";
import { getBranch } from "@/config/site";

const Kukatpally = "https://maps.app.goo.gl/pec9QzJDBS9H4RMQA";
const Nallagandla = "https://maps.app.goo.gl/R7uMxFoqPfPMDK7X6";

describe("Google Reviews clinic destinations", () => {
  it("assigns the supplied Kukatpally listing only to Kukatpally", () => {
    expect(getBranch("kukatpally")?.googleReviewsMapsUrl).toBe(Kukatpally);
    expect(getBranch("nallagandla")?.googleReviewsMapsUrl).not.toBe(Kukatpally);
  });

  it("assigns the supplied Nallagandla listing only to Nallagandla", () => {
    expect(getBranch("nallagandla")?.googleReviewsMapsUrl).toBe(Nallagandla);
    expect(getBranch("kukatpally")?.googleReviewsMapsUrl).not.toBe(Nallagandla);
  });

  it("drops the previously configured place_id listings", () => {
    const stale = [
      "https://www.google.com/maps/place/?q=place_id:ChIJdxc2FBeRyjsR-1iPjV6tKBI",
      "https://www.google.com/maps/place/?q=place_id:ChIJd_YMnjmTyzsRoKJqvKpe5EA",
    ];
    const urls = ["kukatpally", "nallagandla"].map((id) => getBranch(id)?.googleReviewsMapsUrl);
    for (const url of stale) expect(urls).not.toContain(url);
  });
});
