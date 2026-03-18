import { Download, Mail } from "lucide-react";
import { aboutInfo, aboutStats, developerProfile } from "@/data/profile";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionReveal } from "@/components/ui/section-reveal";

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      eyebrow="About Me"
      title="Frontend engineering with product-level accountability"
      description="I work at the intersection of design, engineering, and growth. My focus is to deliver interfaces that look premium, perform under pressure, and stay scalable as products evolve."
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <SectionReveal>
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-white">Who I am</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              {developerProfile.summary}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              I care about robust component architecture, clear UX communication, and measurable outcomes across
              performance, accessibility, and conversion.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/cv-nguyen-an.txt"
                download
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-brand-400"
              >
                Download CV
                <Download size={16} />
              </a>
              <a
                href={`mailto:${developerProfile.email}`}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
              >
                Email Me
                <Mail size={16} />
              </a>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="grid gap-4">
            <div className="surface-card rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white">Profile Snapshot</h3>
              <dl className="mt-4 space-y-3 text-sm">
                {aboutInfo.map((item) => (
                  <div key={item.label} className="flex items-start justify-between gap-4 border-b border-white/10 pb-2 last:border-none last:pb-0">
                    <dt className="text-slate-400">{item.label}</dt>
                    <dd className="text-right text-slate-100">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="surface-card rounded-2xl p-4">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </SectionShell>
  );
}
