import { describe, expect, it } from "vitest";
import { calculateStandings } from "@/services/league";

describe("calculateStandings", () => {
  it("orders basketball teams by table points and differential", () => {
    const table = calculateStandings("femenina", "superior");
    expect(table[0].tablePoints).toBeGreaterThanOrEqual(table[1].tablePoints);
    expect(table.find((row) => row.team.id === "alem-femenina-superior")).toMatchObject({ wins: 1, losses: 0, differential: 12 });
  });

  it("never produces a tied played match", () => {
    const table = calculateStandings("masculina", "superior");
    expect(table.reduce((total, row) => total + row.played, 0) % 2).toBe(0);
  });
});
