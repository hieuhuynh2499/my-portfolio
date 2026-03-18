import type { Metadata } from "next";
import { portfolioProjects } from "@/data/portfolio";
import { developerProfile, socialLinks } from "@/data/profile";

export const siteConfig = {
  title: "An Nguyen | Senior Frontend Developer",
  description:
    "Frontend Developer portfolio focused on modern Next.js interfaces, performance optimization, accessibility, and technical SEO.",
  keywords: [
    "Frontend Developer",
    "Next.js Developer",
    "TypeScript",
    "Tailwind CSS",
    "UI Engineer",
    "SEO-friendly web development",
    "Portfolio Website",
    "Web Performance",
    "Accessibility",
  ],
  url: "https://annguyen.dev",
  ogImage: "/og-cover.svg",
  locale: "en_US",
  twitterHandle: "@annguyenui",
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | An Nguyen",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "An Nguyen Portfolio",
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "An Nguyen frontend developer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: developerProfile.name,
    jobTitle: developerProfile.role,
    description: developerProfile.summary,
    url: siteConfig.url,
    image: `${siteConfig.url}/profile-avatar.svg`,
    email: `mailto:${developerProfile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: developerProfile.location,
    },
    sameAs: socialLinks.map((link) => link.href),
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Web Performance",
      "Technical SEO",
      "Accessibility",
    ],
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "An Nguyen Portfolio",
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: developerProfile.name,
    },
  };
}

export function getProjectListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: portfolioProjects.map((project, index) => ({
      "@type": "CreativeWork",
      position: index + 1,
      name: project.title,
      description: project.summary,
      url: project.demoUrl,
      keywords: project.stack.join(", "),
    })),
  };
}
