import { describe, expect, it } from "vitest";

import { mockYarbaPortfolioContent } from "../fixtures/portfolioContent";
import { mapYarbaPortfolio } from "../utils/mapYarbaPortfolio";

describe("mapYarbaPortfolio", () => {
  it("maps dynamic yarba sections into portfolio section data", () => {
    const mapped = mapYarbaPortfolio(mockYarbaPortfolioContent);

    expect(mapped.fullName).toBe("Muja Kayadan");
    expect(mapped.displayName).toBe("Muja");
    expect(mapped.typedItems).toContain("AI/ML Engineer");
    expect(mapped.education).toHaveLength(1);
    expect(mapped.education[0].gpa).toBe("3.83");
    expect(mapped.experiences).toHaveLength(1);
    expect(mapped.projects).toHaveLength(1);
    expect(mapped.awards).toHaveLength(1);
    expect(mapped.aboutBullets.length).toBeGreaterThan(0);
  });

  it("handles empty sections without throwing", () => {
    const mapped = mapYarbaPortfolio({
      ...mockYarbaPortfolioContent,
      sections: [],
    });

    expect(mapped.fullName).toBe("Muja Kayadan");
    expect(mapped.typedItems).toEqual(["Professional"]);
    expect(mapped.experiences).toEqual([]);
    expect(mapped.education).toEqual([]);
  });

  it("skips disabled sections", () => {
    const mapped = mapYarbaPortfolio({
      ...mockYarbaPortfolioContent,
      sections: mockYarbaPortfolioContent.sections.map((section) =>
        section.id === "award-1" ? { ...section, enabled: false } : section,
      ),
    });

    expect(mapped.awards).toEqual([]);
  });
});
