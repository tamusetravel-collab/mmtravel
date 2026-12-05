import { describe, expect, it } from "vitest";
import { meridianTeamSize, meridianSlots, meridianPackingItems } from "@/data/meridian";

describe("Meridian brief rules", () => {
  it("uses teams of 5-10 children", () => {
    expect(meridianTeamSize).toEqual({ min: 5, max: 10 });
  });
  it("runs the afternoon demo session from 13:00 to 17:00", () => {
    const afternoon = meridianSlots.find((slot) => slot.id === "pm");
    expect(afternoon?.start).toBe("13:00");
    expect(afternoon?.end).toBe("17:00");
  });
  it("packs exactly the six requested essentials", () => {
    expect(meridianPackingItems.map((item) => item.id)).toEqual(["shoes", "clothes", "raincoat", "water", "snack", "cap"]);
  });
});