import { describe, expect, it } from "vitest";
import { anatomyParts, anatomyState } from "@/lib/anatomy";

describe("Anatomie ORTO au défilement", () => {
  it("sépare puis réassemble les composants", () => {
    expect(anatomyState(0).separation).toBe(0);
    expect(anatomyState(0.65).separation).toBe(1);
    expect(anatomyState(1).separation).toBe(0);
  });
  it("met en avant les quatre composants dans l’ordre", () => {
    expect(anatomyParts).toHaveLength(4);
    expect([0.1, 0.3, 0.5, 0.75].map(p => anatomyState(p).active)).toEqual([0, 1, 2, 3]);
    expect(anatomyState(1).active).toBe(-1);
  });
  it("pivote entre plusieurs angles pendant le scroll", () => {
    expect(anatomyState(1).rotation).toBe(Math.PI * 1.25);
    expect(anatomyState(0.5).rotation).toBeGreaterThan(anatomyState(0).rotation);
  });
});
