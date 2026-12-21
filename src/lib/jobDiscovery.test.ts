import { describe, expect, it } from "vitest";
import { filterJobListings, isJobCategory, jobPath, legacyJobDestination } from "./jobDiscovery";

describe("AI tools and jobs focus", () => {
  it("keeps old shared job links on the same listing and preserves query and fragment", () => {
    expect(legacyJobDestination("karnataka-clerk", "?ref=shared", "#eligibility")).toBe("/job/karnataka-clerk?ref=shared#eligibility");
    expect(legacyJobDestination("private-developer")).toBe("/job/private-developer");
  });
  it("uses the canonical job address with safely encoded slugs", () => {
    expect(jobPath("clerk recruitment")).toBe("/job/clerk%20recruitment");
  });
  it("allows exactly the two publicly readable job categories", () => {
    expect(["govt_jobs", "private_jobs", "scholarships", "housing", "employment", "", "GOVT_JOBS"].filter(isJobCategory)).toEqual(["govt_jobs", "private_jobs"]);
  });
  it("keeps government and private jobs but excludes schemes", () => {
    const listings = [
      { title: "Government clerk", category: "govt_jobs" },
      { title: "Private developer", category: "private_jobs" },
      { title: "Housing benefit", category: "housing" },
      { title: "Scholarship", category: "scholarships" },
      { title: "Farmer grant", category: "farmers" },
    ];
    expect(filterJobListings(listings).map((item) => item.title)).toEqual(["Government clerk", "Private developer"]);
    expect(isJobCategory("employment")).toBe(false);
  });
  it("searches jobs without returning similarly named schemes", () => {
    expect(filterJobListings([
      { title: "Karnataka clerk", category: "govt_jobs" },
      { title: "Karnataka benefit", category: "housing" },
      { title: "Designer", description: "Karnataka office", category: "private_jobs" },
    ], "Karnataka").map((item) => item.title)).toEqual(["Karnataka clerk", "Designer"]);
  });
});
