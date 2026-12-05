import { describe, expect, it } from "vitest";
import { FOOTER_SOCIAL_LINKS } from "@/components/Footer";

describe("footer social links", () => {
  it("points at the exact Instagram and Facebook profiles with the supplied labels", () => {
    expect(FOOTER_SOCIAL_LINKS).toEqual([
      {
        href: "https://www.instagram.com/mmtravelgeorgia/",
        label: "Instagram - @mmtravelgeorgia",
      },
      {
        href: "https://www.facebook.com/mtanimaghalni",
        label: "Facebook - Mtani Maghalni",
      },
    ]);
  });

  it("uses short hyphens only, never long dashes", () => {
    const text = JSON.stringify(FOOTER_SOCIAL_LINKS);
    expect(text).not.toMatch(/[–—]/);
  });
});
