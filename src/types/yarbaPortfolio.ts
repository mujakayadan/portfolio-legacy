export interface YarbaPersonalInfo {
  full_name: string | null;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  github: string | null;
  website: string | null;
  profile_picture_url: string | null;
}

export type YarbaSectionLayout = "summary" | "grouped_tags" | "timeline" | "bullets";

export interface YarbaTagGroup {
  label: string;
  tags: string[];
}

export interface YarbaSectionEntry {
  title: string;
  subtitle?: string;
  location?: string;
  period?: string;
  start_date?: string | null;
  end_date?: string | null;
  current?: boolean;
  url?: string | null;
  meta?: string;
  description?: string;
  bullets?: string[];
}

export interface YarbaPortfolioSection {
  id: string;
  title: string;
  layout: YarbaSectionLayout;
  order?: number;
  enabled?: boolean;
  text?: string;
  groups?: YarbaTagGroup[];
  entries?: YarbaSectionEntry[];
}

export interface YarbaPortfolioContent {
  personal: YarbaPersonalInfo;
  life_story: string | null;
  sections: YarbaPortfolioSection[];
}
