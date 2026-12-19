import { describe, expect, it } from "vitest";

import { mockYarbaPortfolioContent } from "../fixtures/portfolioContent";
import { mapYarbaPortfolio } from "../utils/mapYarbaPortfolio";

describe("mapYarbaPortfolio", () => {
  it("maps yarba content into portfolio section data", () => {
    const mapped = mapYarbaPortfolio(mockYarbaPortfolioContent);

    expect(mapped.fullName).toBe("Muja Kayadan");
    expect(mapped.displayName).toBe("Muja");
    expect(mapped.typedItems).toContain("Software Engineer");
    expect(mapped.education).toHaveLength(1);
    expect(mapped.experiences).toHaveLength(1);
    expect(mapped.projects).toHaveLength(1);
    expect(mapped.awards).toHaveLength(1);
    expect(mapped.aboutBullets.length).toBeGreaterThan(0);
  });

  it("maps snake_case public YARBA payload into portfolio section data", () => {
    const mapped = mapYarbaPortfolio({
      personal: {
        full_name: "Muja Kayadan",
        email: "mujakayadan@outlook.com",
        phone: "641-233-9607",
        linkedin: null,
        github: null,
        website: null,
        profile_picture_url: "https://example.com/pic.jpg",
      },
      career_summary: {
        job_titles: ["AI/ML Engineer"],
        default_job_title: "Software Engineer",
        default_summary: "Building production ML systems.",
        years_of_experience: "4+",
      },
      life_story: null,
      work_experience: [
        {
          job_title: "AI/ML Engineer",
          company: "Tesla",
          location: "Palo Alto, CA",
          time: "2025 - Present",
          responsibilities: ["Perception models"],
        },
      ],
      education: [
        {
          degree_type: "M.S.",
          degree: "Computer Science",
          university_name: "MIU",
          time: "2023 - 2025",
          location: "IA",
          gpa: "3.83",
          transcript: ["ML"],
        },
      ],
      projects: [
        {
          name: "Genoformer",
          bullet_points: ["Genomic foundation model."],
          date: "2026",
          link: "https://github.com/mujakayadan/genoformer",
        },
      ],
      awards: [{ name: "TUBITAK", explanation: "Regional award" }],
      publications: [],
    });

    expect(mapped.fullName).toBe("Muja Kayadan");
    expect(mapped.displayName).toBe("Muja");
    expect(mapped.profilePictureUrl).toBe("https://example.com/pic.jpg");
    expect(mapped.typedItems).toEqual(["AI/ML Engineer"]);
    expect(mapped.education[0]?.company_name).toBe("MIU");
    expect(mapped.experiences[0]?.title).toBe("AI/ML Engineer");
    expect(mapped.projects[0]?.description).toBe("Genomic foundation model.");
    expect(mapped.awards).toHaveLength(1);
  });
});
