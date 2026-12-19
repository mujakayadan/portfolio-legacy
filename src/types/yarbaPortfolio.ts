export interface YarbaPersonalInfo {
  fullName?: string | null;
  full_name?: string | null;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  github: string | null;
  website: string | null;
  profilePictureUrl?: string | null;
  profile_picture_url?: string | null;
}

export interface YarbaCareerSummary {
  jobTitles?: string[];
  job_titles?: string[];
  defaultJobTitle?: string;
  default_job_title?: string;
  defaultSummary?: string;
  default_summary?: string;
  yearsOfExperience?: string;
  years_of_experience?: string;
}

export interface YarbaWorkExperience {
  jobTitle?: string;
  job_title?: string;
  company: string;
  location: string;
  time: string;
  responsibilities: string[];
}

export interface YarbaEducation {
  degreeType?: string;
  degree_type?: string;
  degree: string;
  universityName?: string;
  university_name?: string;
  time: string;
  location: string;
  gpa: string;
  transcript: string[];
}

export interface YarbaSkillCategory {
  category: string;
  skills: string[];
}

export interface YarbaProject {
  name: string;
  bulletPoints?: string[];
  bullet_points?: string[];
  date: string;
  link: string | null;
}

export interface YarbaAward {
  name: string;
  explanation: string;
}

export interface YarbaPublication {
  name: string;
  publisher: string;
  link: string;
  time: string;
}

export interface YarbaPortfolioContent {
  personal?: YarbaPersonalInfo;
  careerSummary?: YarbaCareerSummary;
  career_summary?: YarbaCareerSummary;
  lifeStory?: string | null;
  life_story?: string | null;
  workExperience?: YarbaWorkExperience[];
  work_experience?: YarbaWorkExperience[];
  education?: YarbaEducation[];
  skills?: YarbaSkillCategory[];
  projects?: YarbaProject[];
  awards?: YarbaAward[];
  publications?: YarbaPublication[];
}
