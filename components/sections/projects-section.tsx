"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionShell } from "@/components/layout/section-shell";
import { portfolioProjects, projectFilters } from "@/data/portfolio";
import type { ProjectCategory } from "@/data/types";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return portfolioProjects;
    }

    return portfolioProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <SectionShell
      id="projects"
      eyebrow="Portfolio"
      title="Selected work across landing pages, dashboards, and product web apps"
      description="Each project highlights frontend architecture quality, UI polish, and practical product impact."
    >
      <div className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "focus-ring rounded-full border px-4 py-2 text-sm font-medium transition",
              activeFilter === filter
                ? "border-brand-400 bg-brand-500/20 text-brand-200"
                : "border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white",
            )}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={`${activeFilter}-${project.title}`}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
              className="surface-card group overflow-hidden rounded-2xl"
            >
              <div className="relative overflow-hidden border-b border-white/10">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={700}
                  height={460}
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c17] via-transparent to-transparent opacity-70" />
              </div>

              <div className="p-5">
                <p className="text-xs tracking-wide text-brand-300 uppercase">{project.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-1 text-sm font-semibold text-brand-200 transition hover:text-brand-100"
                  >
                    Live Demo
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-1 text-sm font-semibold text-slate-300 transition hover:text-white"
                  >
                    GitHub
                    <Github size={15} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionShell>
  );
}
