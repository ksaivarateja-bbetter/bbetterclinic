import { describe, expect, it } from "vitest";
import { getBranch } from "@/config/site";

describe("Google Reviews clinic destinations", () => {
  it("assigns the supplied Kukatpally listing only to Kukatpally", () => {
    const url = "https://www.google.com/maps/place/?q=place_id:ChIJdxc2FBeRyjsR-1iPjV6tKBI";
    expect(getBranch("kukatpally")?.googleReviewsMapsUrl).toBe(url);
    expect(getBranch("nallagandla")?.googleReviewsMapsUrl).not.toBe(url);
  });

  it("assigns the supplied Nallagandla listing only to Nallagandla", () => {
    const url = "https://www.google.com/maps/place/?q=place_id:ChIJd_YMnjmTyzsRoKJqvKpe5EA";
    expect(getBranch("nallagandla")?.googleReviewsMapsUrl).toBe(url);
    expect(getBranch("kukatpally")?.googleReviewsMapsUrl).not.toBe(url);
  });
});