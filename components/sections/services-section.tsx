import {
  Boxes,
  Code2,
  Gauge,
  LayoutTemplate,
  MonitorSmartphone,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionReveal } from "@/components/ui/section-reveal";
import { services } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  Boxes,
  Code2,
  Gauge,
  LayoutTemplate,
  MonitorSmartphone,
  SearchCheck,
};

export function ServicesSection() {
  return (
    <SectionShell
      id="services"
      eyebrow="What I Do"
      title="High-impact frontend services for digital products"
      description="From landing pages to scalable app interfaces, each engagement is built around reliability, speed, and measurable outcomes."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] ?? Code2;

          return (
            <SectionReveal key={service.title} delay={index * 0.05}>
              <article className="surface-card group h-full rounded-2xl p-6">
                <div className="mb-4 inline-flex rounded-xl border border-white/15 bg-white/5 p-2 text-brand-300 transition group-hover:border-brand-300/60 group-hover:text-brand-200">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
              </article>
            </SectionReveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
