import { Download } from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionReveal } from "@/components/ui/section-reveal";
import { educationItems, experienceItems } from "@/data/experience";
import type { TimelineItem } from "@/data/types";

function TimelineColumn({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div className="surface-card rounded-3xl p-6">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <ol className="mt-6 space-y-6 border-l border-white/15 pl-5">
        {items.map((item) => (
          <li key={`${item.organization}-${item.period}`} className="relative">
            <span className="absolute -left-[1.65rem] top-1 h-3.5 w-3.5 rounded-full border-2 border-brand-300 bg-slate-950" />
            <p className="text-xs font-medium tracking-wide text-brand-300 uppercase">{item.period}</p>
            <h4 className="mt-1 text-base font-semibold text-white">{item.role}</h4>
            <p className="mt-1 text-sm text-slate-300">{item.organization}</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-400">
              {item.achievements.map((achievement) => (
                <li key={achievement} className="leading-6">
                  - {achievement}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ResumeSection() {
  return (
    <SectionShell
      id="resume"
      eyebrow="Resume"
      title="Experience that blends engineering depth with product execution"
      description="A focused career path in building performant, accessible, and business-focused frontend systems."
    >
      <div className="mb-8 flex justify-start">
        <a
          href="/cv-nguyen-an.txt"
          download
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-brand-400"
        >
          Download Full CV
          <Download size={16} />
        </a>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionReveal>
          <TimelineColumn title="Experience" items={experienceItems} />
        </SectionReveal>
        <SectionReveal delay={0.08}>
          <TimelineColumn title="Education and Certifications" items={educationItems} />
        </SectionReveal>
      </div>
    </SectionShell>
  );
}
