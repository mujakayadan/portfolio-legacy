import {
  DEFAULT_PROFILE_PICTURE,
  getAwardIcon,
  getCompanyIcon,
  getProjectImage,
  getProjectTags,
} from "../config/assetMap";
import type { AboutBullet, PortfolioData } from "../types/portfolio";
import type { YarbaPortfolioContent } from "../types/yarbaPortfolio";

const ABOUT_EMOJIS = ["👨‍💻", "🎓", "🛠", "🔧", "💡", "📚", "🚀", "🌍"];

const splitSummary = (summary: string): string[] =>
  summary
    .split(/\n+|(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

const buildAboutBullets = (content: YarbaPortfolioContent): AboutBullet[] => {
  const bullets: AboutBullet[] = [];
  const career = content.career_summary ?? content.careerSummary;
  const defaultSummary = career?.default_summary ?? career?.defaultSummary ?? "";
  const lifeStory = content.life_story ?? content.lifeStory;
  const summaryParts = splitSummary(defaultSummary);
  const lifeStoryParts = lifeStory ? splitSummary(lifeStory) : [];

  [...summaryParts, ...lifeStoryParts].forEach((text, index) => {
    bullets.push({
      emoji: ABOUT_EMOJIS[index % ABOUT_EMOJIS.length],
      text,
    });
  });

  (content.publications ?? []).forEach((publication, index) => {
    bullets.push({
      emoji: ABOUT_EMOJIS[(bullets.length + index) % ABOUT_EMOJIS.length],
      text: `Published research on "${publication.name}"${publication.time ? ` (${publication.time})` : ""}.`,
      link: publication.link
        ? { href: publication.link, label: publication.publisher || "View publication" }
        : undefined,
    });
  });

  return bullets;
};

const firstName = (fullName: string | null | undefined): string => {
  if (!fullName?.trim()) {
    return "there";
  }
  return fullName.trim().split(/\s+/)[0] ?? fullName;
};

export const mapYarbaPortfolio = (content: YarbaPortfolioContent): PortfolioData => {
  const rawFullName = content.personal?.full_name ?? content.personal?.fullName;
  const fullName = rawFullName?.trim() || "Portfolio";
  const career = content.career_summary ?? content.careerSummary;
  const jobTitles = career?.job_titles ?? career?.jobTitles ?? [];
  const defaultJobTitle = career?.default_job_title ?? career?.defaultJobTitle;
  const typedItems =
    jobTitles.length > 0 ? jobTitles : defaultJobTitle ? [defaultJobTitle] : ["Professional"];
  const profilePic = content.personal?.profile_picture_url ?? content.personal?.profilePictureUrl;
  const workExperience = content.work_experience ?? content.workExperience ?? [];

  return {
    displayName: firstName(rawFullName),
    fullName,
    typedItems,
    profilePictureUrl: profilePic || DEFAULT_PROFILE_PICTURE,
    email: content.personal?.email ?? null,
    linkedin: content.personal?.linkedin ?? null,
    github: content.personal?.github ?? null,
    phone: content.personal?.phone ?? null,
    aboutBullets: buildAboutBullets(content),
    education: (content.education ?? []).map((edu) => {
      const degreeType = edu.degree_type ?? edu.degreeType ?? "";
      const universityName = edu.university_name ?? edu.universityName ?? "";
      const title = [degreeType, edu.degree].filter(Boolean).join(" ").trim() || "Education";
      return {
        title,
        company_name: universityName,
        icon: getCompanyIcon(universityName),
        iconBg: "#fff",
        date: edu.time,
        location: edu.location,
        description: title,
        gpa: edu.gpa,
        points: edu.transcript ?? [],
      };
    }),
    experiences: workExperience.map((exp) => ({
      title: exp.job_title ?? exp.jobTitle ?? "",
      company_name: exp.company,
      icon: getCompanyIcon(exp.company),
      iconBg: "#fff",
      iconInset: normalizeCompany(exp.company),
      date: exp.time,
      location: exp.location,
      description: exp.responsibilities?.[0] ?? "",
      points: exp.responsibilities ?? [],
    })),
    projects: (content.projects ?? []).map((project) => {
      const bulletPoints = project.bullet_points ?? project.bulletPoints ?? [];
      return {
        name: project.name,
        description: bulletPoints.join(" "),
        tags: getProjectTags(project.name, bulletPoints),
        image: getProjectImage(project.name),
        live_project_link: project.link ?? undefined,
        source_code_link: project.link ?? undefined,
      };
    }),
    awards: (content.awards ?? []).map((award) => ({
      title: award.name,
      type: "Award",
      icon: getAwardIcon(award.name),
      iconBg: "#fff",
      date: "",
      description: award.explanation,
    })),
  };
};

const normalizeCompany = (company: string): boolean => {
  const key = company.toLowerCase();
  return key.includes("virac") || key.includes("radio-astronomy");
};
