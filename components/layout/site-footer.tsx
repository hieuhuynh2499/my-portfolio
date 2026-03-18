import { footerMessage, navItems, socialLinks } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-slate-400">{footerMessage}</p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          {navItems.map((item) => (
            <a key={item.sectionId} href={item.href} className="focus-ring transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="focus-ring transition hover:text-white"
              aria-label={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          Copyright {new Date().getFullYear()} An Nguyen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
