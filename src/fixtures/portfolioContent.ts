import type { YarbaPortfolioContent } from "../types/yarbaPortfolio";

export const mockYarbaPortfolioContent: YarbaPortfolioContent = {
  personal: {
    full_name: "Muja Kayadan",
    email: "mujakayadan@outlook.com",
    phone: "(641) 233-9607",
    linkedin: "https://www.linkedin.com/in/muja-kayadan/",
    github: "https://github.com/mujakayadan",
    website: "https://mujakayadan.com",
    profile_picture_url: null,
  },
  life_story: null,
  sections: [
    {
      id: "summary-1",
      title: "Career Summary",
      layout: "summary",
      order: 0,
      enabled: true,
      text: "I'm a Software Engineer with experience in software development, machine learning, and computer vision.",
    },
    {
      id: "exp-1",
      title: "Work Experience",
      layout: "timeline",
      order: 1,
      enabled: true,
      entries: [
        {
          title: "AI/ML Engineer",
          subtitle: "Tesla Inc.",
          location: "Palo Alto, CA",
          period: "Aug 2025 - Present",
          bullets: ["Building perception systems for in-cabin driver monitoring."],
        },
      ],
    },
    {
      id: "edu-1",
      title: "Education",
      layout: "timeline",
      order: 2,
      enabled: true,
      entries: [
        {
          title: "Master's Degree in Computer Science",
          subtitle: "Maharishi International University",
          period: "2023 - 2025",
          location: "Iowa, USA",
          meta: "GPA: 3.83",
          bullets: ["Machine Learning", "Cloud Computing"],
        },
      ],
    },
    {
      id: "skills-1",
      title: "Skills",
      layout: "grouped_tags",
      order: 3,
      enabled: true,
      groups: [
        {
          label: "programming_languages",
          tags: ["Python", "Java", "C++"],
        },
      ],
    },
    {
      id: "proj-1",
      title: "Projects",
      layout: "bullets",
      order: 4,
      enabled: true,
      entries: [
        {
          title: "Yet Another Resume Builder App (YARBA)",
          bullets: ["FastAPI backend with MongoDB and React frontend."],
          period: "2024",
          url: "https://www.yarba.app/",
        },
      ],
    },
    {
      id: "award-1",
      title: "Awards",
      layout: "bullets",
      order: 5,
      enabled: true,
      entries: [
        {
          title: "Chess Championship",
          description: "Regional chess championship winner.",
        },
      ],
    },
  ],
};
