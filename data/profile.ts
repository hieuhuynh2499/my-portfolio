import type { AboutInfoItem, NavItem, SocialLink, StatItem } from "@/data/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Skills", href: "#skills", sectionId: "skills" },
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "Resume", href: "#resume", sectionId: "resume" },
  { label: "Projects", href: "#projects", sectionId: "projects" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

export const roleRotatorItems = [
  "Frontend Developer",
  "Next.js Specialist",
  "UI Engineer",
  "Performance-Driven Builder",
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export const developerProfile = {
  name: "An Nguyen",
  role: "Senior Frontend Developer",
  tagline: "Building premium web experiences with speed, precision, and measurable SEO impact.",
  summary:
    "I design and ship user interfaces that feel polished, load fast, and convert. My work combines modern frontend architecture with product thinking, accessibility, and long-term maintainability.",
  location: "Ho Chi Minh City, Vietnam",
  email: "hello@annguyen.dev",
  experienceYears: "6+ Years",
  projectsCompleted: "48 Projects",
  technologiesUsed: "24+ Tools",
  clientSatisfaction: "97% Satisfaction",
};

export const aboutInfo: AboutInfoItem[] = [
  { label: "Name", value: developerProfile.name },
  { label: "Role", value: developerProfile.role },
  { label: "Experience", value: developerProfile.experienceYears },
  { label: "Location", value: developerProfile.location },
  { label: "Email", value: developerProfile.email },
];

export const aboutStats: StatItem[] = [
  { label: "Years Experience", value: "6+" },
  { label: "Projects Delivered", value: "48" },
  { label: "Tech Stack Depth", value: "24+" },
  { label: "Long-Term Clients", value: "15" },
];

export const contactHighlights = [
  { label: "Email", value: developerProfile.email },
  { label: "Location", value: developerProfile.location },
  { label: "Availability", value: "Open to remote freelance and full-time roles" },
];

export const footerMessage =
  "Designing reliable frontend systems that scale with product growth.";
