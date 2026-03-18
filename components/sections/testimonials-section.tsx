"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SectionShell } from "@/components/layout/section-shell";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const total = testimonials.length;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [total]);

  const activeItem = useMemo(() => testimonials[activeIndex], [activeIndex]);

  function goNext() {
    setActiveIndex((current) => (current + 1) % total);
  }

  function goPrev() {
    setActiveIndex((current) => (current - 1 + total) % total);
  }

  return (
    <SectionShell
      id="testimonials"
      eyebrow="Highlights"
      title="Trusted by product teams that value quality execution"
      description="Feedback from collaborators across SaaS, agency, and startup environments."
    >
      <div className="surface-card rounded-3xl p-6 sm:p-8">
        <motion.blockquote
          key={activeItem.name}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="text-pretty text-lg leading-8 text-slate-100"
        >
          <span aria-hidden>“</span>
          {activeItem.quote}
          <span aria-hidden>”</span>
        </motion.blockquote>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-300">
            <span className="font-semibold text-white">{activeItem.name}</span>
            <span className="mx-1 text-slate-500">-</span>
            {activeItem.role}, {activeItem.company}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 transition hover:border-white/40 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 transition hover:border-white/40 hover:text-white"
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2" aria-label="Testimonial indicators">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`focus-ring h-2.5 rounded-full transition ${
                index === activeIndex ? "w-8 bg-brand-400" : "w-2.5 bg-white/25"
              }`}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
