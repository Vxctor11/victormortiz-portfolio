export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Low-code';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  /** Short context line, e.g. "Team project · Ironhack" or "Internal tool · Claro Puerto Rico". */
  context?: string;
  /** Optional recognition, e.g. an award. */
  award?: string;
  repoUrl?: string;
  demoUrl?: string;
  /** Shown instead of links when the code can't be public (internal company tools). */
  privateNote?: string;
}

export interface Skill {
  name: string;
  /** Brand color of the skill's logo (hex), used for the hover highlight. */
  color?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  team?: string;
  company: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  detail?: string;
}

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn';
  url: string;
  handle: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  tagline: string;
  summary: string[];
  email: string;
  cvUrl: string;
  socials: SocialLink[];
}
