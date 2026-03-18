import type { SkillCategory, StrengthItem } from "@/data/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Shipping production-grade interfaces with modern JavaScript tooling.",
    skills: [
      { name: "HTML5", level: 96 },
      { name: "CSS3", level: 94 },
      { name: "JavaScript", level: 93 },
      { name: "TypeScript", level: 92 },
      { name: "React", level: 95 },
      { name: "Next.js", level: 94 },
    ],
  },
  {
    title: "Styling",
    description: "Building scalable design systems and highly consistent UI layers.",
    skills: [
      { name: "Tailwind CSS", level: 95 },
      { name: "SCSS", level: 88 },
      { name: "Framer Motion", level: 86 },
      { name: "Design Tokens", level: 84 },
    ],
  },
  {
    title: "State and Data",
    description: "Managing async data and state logic with clean architecture patterns.",
    skills: [
      { name: "React Query", level: 90 },
      { name: "Zustand", level: 87 },
      { name: "Redux Toolkit", level: 85 },
      { name: "REST and GraphQL", level: 88 },
    ],
  },
  {
    title: "Tooling",
    description: "Maintaining team velocity with robust workflows and CI/CD.",
    skills: [
      { name: "Git and GitHub", level: 93 },
      { name: "Vercel", level: 90 },
      { name: "Figma", level: 82 },
      { name: "Lighthouse", level: 86 },
    ],
  },
];

export const strengths: StrengthItem[] = [
  {
    title: "SEO-Ready Development",
    description: "Semantic structure, metadata architecture, and crawl-friendly rendering by default.",
  },
  {
    title: "Responsive UI Craft",
    description: "Pixel-accurate layouts for mobile, tablet, and desktop with fluid interactions.",
  },
  {
    title: "Performance Optimization",
    description: "Core Web Vitals-focused delivery through code splitting, media optimization, and smart hydration.",
  },
  {
    title: "Reusable Component Systems",
    description: "Composable components with typed props, clear API contracts, and maintainable styling layers.",
  },
  {
    title: "Accessibility Standards",
    description: "Keyboard-first interaction models, robust focus flows, and WCAG-aware implementation patterns.",
  },
];
