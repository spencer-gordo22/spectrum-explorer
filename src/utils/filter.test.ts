import { describe, it, expect } from "vitest";
import type { Band } from "../types/band";
import { filterByService, findBandAt } from "./filter";

const bands: Band[] = [
  { id: "fm", startMHz: 88, endMHz: 108, services: ["broadcasting"], allocation: "non-federal" },
  { id: "2m", startMHz: 144, endMHz: 148, services: ["amateur", "satellite"], allocation: "non-federal" },
  { id: "70cm", startMHz: 420, endMHz: 450, services: ["radiolocation", "amateur"], allocation: "shared" },
];

describe("filterByService", () => {
  it("returns every band when no service is selected", () => {
    expect(filterByService(bands, null)).toHaveLength(3);
  });

  it("keeps only bands that include the service", () => {
    const ids = filterByService(bands, "amateur").map((b) => b.id);
    expect(ids).toEqual(["2m", "70cm"]);
  });

  it("returns an empty list when no band matches", () => {
    expect(filterByService(bands, "maritime")).toEqual([]);
  });
});

describe("findBandAt", () => {
  it("finds the band containing a frequency", () => {
    expect(findBandAt(bands, 100)?.id).toBe("fm");
  });

  it("includes the band edges", () => {
    expect(findBandAt(bands, 88)?.id).toBe("fm");
    expect(findBandAt(bands, 108)?.id).toBe("fm");
  });

  it("returns undefined in a gap", () => {
    expect(findBandAt(bands, 120)).toBeUndefined();
  });
});