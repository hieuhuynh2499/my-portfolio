import Image from "next/image";
import { ArrowRight, Download, Dribbble, Github, Linkedin, Twitter } from "lucide-react";
import { developerProfile, roleRotatorItems, socialLinks } from "@/data/profile";
import { RoleRotator } from "@/components/ui/role-rotator";
import { SectionReveal } from "@/components/ui/section-reveal";

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Dribbble,
};

export function HeroSection() {
  return (
    <section id="home" className="section-anchor pb-16 pt-20 sm:pt-24 md:pb-20 md:pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <SectionReveal>
          <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-[0.14em] text-brand-300 uppercase">
            Senior Frontend Engineer
          </p>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            I build modern interfaces that drive product growth.
          </h1>

          <p className="mt-4 text-lg text-slate-300 sm:text-xl">
            <RoleRotator roles={roleRotatorItems} />
          </p>

          <p className="mt-6 max-w-2xl text-pretty text-sm leading-7 text-slate-300 sm:text-base">
            {developerProfile.tagline} I specialize in fast, accessible, SEO-friendly web applications using
            Next.js, TypeScript, and scalable UI architecture.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400"
            >
              View Projects
              <ArrowRight size={16} />
            </a>
            <a
              href="/cv-nguyen-an.txt"
              download
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              Download CV
              <Download size={16} />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = socialIconMap[link.label as keyof typeof socialIconMap];

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-brand-300/70 hover:text-brand-200"
                >
                  {Icon ? <Icon size={16} /> : <span className="text-xs">{link.label}</span>}
                </a>
              );
            })}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="relative mx-auto max-w-sm">
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-500/20 via-brand-400/15 to-cyan-300/10 blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-2 shadow-2xl shadow-black/30">
              <Image
                src="/profile-avatar.svg"
                alt="Portrait illustration of An Nguyen, Senior Frontend Developer"
                width={520}
                height={620}
                priority
                className="h-auto w-full rounded-[1.5rem]"
              />
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
