import { describe, expect, it } from "vitest";
import { createContactEmail } from "@/lib/contact";

describe("Contact ORTO", () => {
  it("addresses requests to Houda's confirmed inbox", () => {
    expect(createContactEmail("Camille", "camille@example.com", "Bonjour").split("?")[0])
      .toBe("mailto:bonjour@orto-posture.fr");
  });
  it("preserves the visitor's message and reply address in the draft", () => {
    const url = new URL(createContactEmail(" Camille ", "camille@example.com", " Une collaboration ? "));
    expect(url.searchParams.get("body")).toBe("Une collaboration ?\n\nCamille\ncamille@example.com");
  });
});
