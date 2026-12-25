export type SocialPlatform = "github" | "linkedin" | "instagram" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
  handle: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SiteConfig {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  siteUrl: string;
  keywords: string[];
  locale: string;
  formspreeEndpoint: string;
}

export interface EducationHighlight {
  institution: string;
  faculty: string;
  major: string;
  degree: string;
  location: string;
  period: string;
  status: string;
}

export interface AboutContent {
  intro: string[];
  techInterests: string[];
  careerGoals: string[];
  currentFocus: string[];
}

export interface ProfileData {
  fullName: string;
  initials: string;
  role: string;
  tagline: string;
  headline: string;
  heroDescription: string;
  location: string;
  email: string;
  availabilityText: string;
  avatarUrl: string;
  avatarAlt: string;
  cvUrl: string;
  cvLabel: string;
  cvHint: string;
  education: EducationHighlight;
  about: AboutContent;
  socials: SocialLink[];
}

export type SkillIconName =
  | "layout"
  | "server"
  | "code"
  | "database"
  | "wrench"
  | "users";

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillIconName;
  items: SkillItem[];
}

export type ProjectCategory = "All" | "Frontend" | "Full-Stack" | "Tools";

export type ProjectAccent = "blue" | "cyan" | "indigo" | "slate";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  isDemo: boolean;
  yearLabel: string;
  summary: string;
  description: string;
  features: string[];
  techStack: string[];
  thumbnailUrl: string;
  thumbnailAlt: string;
  repoUrl: string;
  demoUrl: string;
  accent: ProjectAccent;
}

export type ExperienceType =
  | "education"
  | "organization"
  | "work"
  | "development";

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  isTemplate: boolean;
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tags?: string[];
}