import {
  DEFAULT_PROFILE_PICTURE,
  getAwardIcon,
  getCompanyIcon,
  getProjectImage,
  getProjectTags,
} from "../config/assetMap";
import type { AboutBullet, PortfolioData } from "../types/portfolio";
import type {
  YarbaPortfolioContent,
  YarbaPortfolioSection,
  YarbaSectionEntry,
} from "../types/yarbaPortfolio";

const ABOUT_EMOJIS = ["👨‍💻", "🎓", "🛠", "🔧", "💡", "📚", "🚀", "🌍"];
const GPA_PREFIX_RE = /^gpa\s*:\s*/i;

const splitSummary = (summary: string): string[] =>
  summary
    .split(/\n+|(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

const normalizeCompany = (company: string): boolean => {
  const key = company.toLowerCase();
  return key.includes("virac") || key.includes("radio-astronomy");
};

const firstName = (fullName: string | null | undefined): string => {
  if (!fullName?.trim()) {
    return "there";
  }
  return fullName.trim().split(/\s+/)[0] ?? fullName;
};

interface GroupedSections {
  summaryTexts: string[];
  experiences: YarbaSectionEntry[];
  education: YarbaSectionEntry[];
  projects: YarbaSectionEntry[];
  awards: YarbaSectionEntry[];
  publications: YarbaSectionEntry[];
}

const groupSections = (sections: YarbaPortfolioSection[]): GroupedSections => {
  const grouped: GroupedSections = {
    summaryTexts: [],
    experiences: [],
    education: [],
    projects: [],
    awards: [],
    publications: [],
  };

  const ordered = [...sections]
    .filter((section) => section.enabled !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  for (const section of ordered) {
    const title = section.title.trim().toLowerCase();
    const entries = section.entries ?? [];

    if (section.layout === "summary") {
      const text = section.text?.trim();
      if (text) {
        grouped.summaryTexts.push(text);
      }
      continue;
    }

    if (section.layout === "grouped_tags") {
      continue;
    }

    if (title.includes("education") || title.includes("academic") || title.includes("degree")) {
      grouped.education.push(...entries);
      continue;
    }

    if (title.includes("publication") || title.includes("paper") || title.includes("research")) {
      grouped.publications.push(...entries);
      continue;
    }

    if (
      title.includes("award") ||
      title.includes("honor") ||
      title.includes("honour") ||
      title.includes("recognition")
    ) {
      grouped.awards.push(...entries);
      continue;
    }

    if (title.includes("project")) {
      grouped.projects.push(...entries);
      continue;
    }

    if (
      section.layout === "timeline" ||
      title.includes("experience") ||
      title.includes("employment") ||
      title.includes("work") ||
      title.includes("career")
    ) {
      grouped.experiences.push(...entries);
    }
  }

  return grouped;
};

const buildAboutBullets = (
  summaryTexts: string[],
  lifeStory: string | null,
  publications: YarbaSectionEntry[],
): AboutBullet[] => {
  const bullets: AboutBullet[] = [];
  const summaryParts = summaryTexts.flatMap(splitSummary);
  const lifeStoryParts = lifeStory ? splitSummary(lifeStory) : [];

  [...summaryParts, ...lifeStoryParts].forEach((text, index) => {
    bullets.push({
      emoji: ABOUT_EMOJIS[index % ABOUT_EMOJIS.length],
      text,
    });
  });

  publications.forEach((publication, index) => {
    const period = publication.period?.trim();
    const publisher = publication.subtitle?.trim();
    const link = publication.url?.trim();
    bullets.push({
      emoji: ABOUT_EMOJIS[(bullets.length + index) % ABOUT_EMOJIS.length],
      text: `Published research on "${publication.title}"${period ? ` (${period})` : ""}.`,
      link: link ? { href: link, label: publisher || "View publication" } : undefined,
    });
  });

  return bullets;
};

export const mapYarbaPortfolio = (content: YarbaPortfolioContent): PortfolioData => {
  const fullName = content.personal.full_name?.trim() || "Portfolio";
  const grouped = groupSections(content.sections ?? []);

  const jobTitles: string[] = [];
  const seenTitles = new Set<string>();
  for (const exp of grouped.experiences) {
    const title = exp.title?.trim();
    if (title && !seenTitles.has(title.toLowerCase())) {
      seenTitles.add(title.toLowerCase());
      jobTitles.push(title);
    }
  }
  const typedItems = jobTitles.length > 0 ? jobTitles : ["Professional"];

  return {
    displayName: firstName(content.personal.full_name),
    fullName,
    typedItems,
    profilePictureUrl: content.personal.profile_picture_url || DEFAULT_PROFILE_PICTURE,
    email: content.personal.email,
    linkedin: content.personal.linkedin,
    github: content.personal.github,
    phone: content.personal.phone,
    aboutBullets: buildAboutBullets(grouped.summaryTexts, content.life_story, grouped.publications),
    education: grouped.education.map((edu) => {
      const title = edu.title?.trim() || "Education";
      const school = edu.subtitle?.trim() || "";
      const gpa = (edu.meta ?? "").trim().replace(GPA_PREFIX_RE, "").trim();
      return {
        title,
        company_name: school,
        icon: getCompanyIcon(school),
        iconBg: "#fff",
        date: edu.period?.trim() ?? "",
        location: edu.location?.trim() ?? "",
        description: title,
        gpa,
        points: edu.bullets ?? [],
      };
    }),
    experiences: grouped.experiences.map((exp) => {
      const company = exp.subtitle?.trim() ?? "";
      const points =
        exp.bullets && exp.bullets.length > 0
          ? exp.bullets
          : exp.description?.trim()
            ? [exp.description.trim()]
            : [];
      return {
        title: exp.title?.trim() ?? "",
        company_name: company,
        icon: getCompanyIcon(company),
        iconBg: "#fff",
        iconInset: normalizeCompany(company),
        date: exp.period?.trim() ?? "",
        location: exp.location?.trim() ?? "",
        description: points[0] ?? "",
        points,
      };
    }),
    projects: grouped.projects.map((project) => {
      const bullets =
        project.bullets && project.bullets.length > 0
          ? project.bullets
          : project.description?.trim()
            ? [project.description.trim()]
            : [];
      const link = project.url?.trim() || undefined;
      return {
        name: project.title?.trim() ?? "",
        description: bullets.join(" "),
        tags: getProjectTags(project.title ?? "", bullets),
        image: getProjectImage(project.title ?? ""),
        live_project_link: link,
        source_code_link: link,
      };
    }),
    awards: grouped.awards.map((award) => ({
      title: award.title?.trim() ?? "",
      type: "Award",
      icon: getAwardIcon(award.title ?? ""),
      iconBg: "#fff",
      date: award.period?.trim() ?? "",
      description:
        award.description?.trim() ||
        (award.bullets ?? []).join(" ") ||
        award.subtitle?.trim() ||
        "",
    })),
  };
};
