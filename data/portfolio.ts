import type { ProjectCategory, ProjectItem } from "@/data/types";

export const projectFilters: ProjectCategory[] = [
  "All",
  "Landing Page",
  "Dashboard",
  "E-commerce",
  "Web App",
];

export const portfolioProjects: ProjectItem[] = [
  {
    title: "FinPeak SaaS Landing",
    summary:
      "A high-conversion landing platform for a fintech startup with dynamic pricing blocks and A/B-ready sections.",
    category: "Landing Page",
    image: "/projects/project-1.svg",
    imageAlt: "FinPeak SaaS landing page interface preview",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "OpsBoard Analytics",
    summary:
      "A KPI-focused operations dashboard with modular widgets, filter persistence, and performance-tuned charts.",
    category: "Dashboard",
    image: "/projects/project-2.svg",
    imageAlt: "Operations analytics dashboard interface preview",
    stack: ["React", "TypeScript", "Zustand", "Recharts"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Nexa Commerce Storefront",
    summary:
      "A modern storefront with SEO-rich product pages, faceted search, and accessible checkout interactions.",
    category: "E-commerce",
    image: "/projects/project-3.svg",
    imageAlt: "E-commerce storefront product listing preview",
    stack: ["Next.js", "React Query", "Stripe", "Tailwind CSS"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Pulse HR Platform",
    summary:
      "An internal web app for HR workflows with role-based UX and reusable, validated form systems.",
    category: "Web App",
    image: "/projects/project-4.svg",
    imageAlt: "Human resources web application interface preview",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Atlas Product Dashboard",
    summary:
      "A product insights dashboard with granular event funnels and collaboration-ready reporting screens.",
    category: "Dashboard",
    image: "/projects/project-5.svg",
    imageAlt: "Product analytics dashboard with event funnel cards",
    stack: ["React", "Redux Toolkit", "D3", "SCSS"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Orbit Agency Microsite",
    summary:
      "A premium agency microsite with refined motion, editorial layout rhythm, and high accessibility coverage.",
    category: "Landing Page",
    image: "/projects/project-6.svg",
    imageAlt: "Agency landing microsite with modern hero and feature grid",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];
