import { Accessibility, Blocks, SearchCheck, Smartphone, Zap } from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionReveal } from "@/components/ui/section-reveal";
import { skillCategories, strengths } from "@/data/skills";

const strengthIcons = [SearchCheck, Smartphone, Zap, Blocks, Accessibility];

export function SkillsSection() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills and Stack"
      title="Frontend systems built for speed, quality, and scale"
      description="A practical stack that balances user experience quality with maintainable engineering workflows."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, categoryIndex) => (
          <SectionReveal key={category.title} delay={categoryIndex * 0.06}>
            <article className="surface-card rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{category.description}</p>
              <ul className="mt-5 space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-slate-400">{skill.level}%</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={skill.level}
                      className="h-2 rounded-full bg-white/10"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-400"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </SectionReveal>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {strengths.map((strength, index) => {
          const Icon = strengthIcons[index % strengthIcons.length];

          return (
            <SectionReveal key={strength.title} delay={index * 0.05}>
              <article className="surface-card rounded-2xl p-5">
                <div className="mb-3 inline-flex rounded-xl border border-white/15 bg-white/5 p-2 text-brand-300">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-white">{strength.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{strength.description}</p>
              </article>
            </SectionReveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
