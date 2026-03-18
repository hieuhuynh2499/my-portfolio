export type NavItem = {
  label: string;
  href: `#${string}`;
  sectionId: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type AboutInfoItem = {
  label: string;
  value: string;
};

export type StatItem = {
  label: string;
  value: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  title: string;
  description: string;
  skills: Skill[];
};

export type StrengthItem = {
  title: string;
  description: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
};

export type TimelineItem = {
  role: string;
  organization: string;
  period: string;
  description: string;
  achievements: string[];
};

export type ProjectCategory =
  | "All"
  | "Landing Page"
  | "Dashboard"
  | "E-commerce"
  | "Web App";

export type ProjectItem = {
  title: string;
  summary: string;
  category: Exclude<ProjectCategory, "All">;
  image: string;
  imageAlt: string;
  stack: string[];
  demoUrl: string;
  githubUrl: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
};
