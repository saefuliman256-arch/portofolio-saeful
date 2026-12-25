import type { ComponentType } from "react";
import {
  Award,
  Briefcase,
  Code2,
  Database,
  Github,
  GraduationCap,
  Instagram,
  Layout,
  Linkedin,
  Mail,
  Server,
  Sparkles,
  Users,
  Wrench,
  type LucideProps,
} from "lucide-react";
import type { ExperienceType, SkillIconName, SocialPlatform } from "@/types";

export const SKILL_ICON_MAP: Record<SkillIconName, ComponentType<LucideProps>> = {
  layout: Layout,
  server: Server,
  code: Code2,
  database: Database,
  wrench: Wrench,
  users: Users,
};

export const SOCIAL_ICON_MAP: Record<SocialPlatform, ComponentType<LucideProps>> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

export const EXPERIENCE_META_MAP: Record<
  ExperienceType,
  {
    label: string;
    Icon: ComponentType<LucideProps>;
  }
> = {
  education: { label: "Pendidikan", Icon: GraduationCap },
  organization: { label: "Organisasi", Icon: Award },
  work: { label: "Pengalaman Kerja", Icon: Briefcase },
  development: { label: "Pengembangan Diri", Icon: Sparkles },
};