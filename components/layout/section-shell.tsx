import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = PropsWithChildren<{
  id: string;
  title: string;
  eyebrow: string;
  description?: string;
  className?: string;
}>;

export function SectionShell({
  id,
  title,
  eyebrow,
  description,
  className,
  children,
}: SectionShellProps) {
  return (
    <section id={id} className={cn("section-anchor py-20 md:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-14">
          <p className="mb-3 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-[0.14em] text-brand-300 uppercase">
            {eyebrow}
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-3xl text-pretty text-sm leading-7 text-slate-300 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
