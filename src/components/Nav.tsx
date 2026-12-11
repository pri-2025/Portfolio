import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Menu, Terminal, X, Download } from "lucide-react";
import { navSections, profile } from "../data";
import { scrollToId } from "../lib/scroll";

type Props = { onOpenPalette: () => void };

export default function Nav({ onOpenPalette }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...navSections.map((s) => s.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <button
          type="button"
          onClick={() => go("hero")}
          className="group flex items-center gap-2.5 font-mono text-sm"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-line bg-ink-card text-neon transition-colors group-hover:border-neon/60">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="tracking-tight">
            <span className="text-body">prisha</span>
            <span className="text-neon">@ccew</span>
            <span className="text-dim">:~$</span>
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navSections.filter((item) => item.inNav).map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                className={`rounded px-2 py-1.5 font-mono text-[11px] transition-colors ${
                  active === item.id
                    ? "bg-neon/10 text-neon"
                    : "text-dim hover:bg-white/[0.03] hover:text-body"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded border border-line bg-ink-card px-2.5 py-1.5 font-mono text-[11px] text-dim transition-colors hover:border-electric/50 hover:text-body sm:flex"
            aria-label="Open command palette"
          >
            <span>⌘</span>
            <span>K</span>
          </button>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden rounded border border-line p-2 text-dim transition-colors hover:border-neon/50 hover:text-neon lg:block"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden rounded border border-line p-2 text-dim transition-colors hover:border-electric/50 hover:text-electric lg:block"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={profile.resumeUrl}
            download
            className="hidden items-center gap-1.5 rounded border border-neon/40 bg-neon/10 px-3 py-1.5 font-mono text-[11px] text-neon transition-colors hover:bg-neon/20 sm:flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            resume
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded border border-line p-2 text-body md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-line bg-ink/95 backdrop-blur md:hidden"
          >
            <ul className="space-y-1 px-5 py-4">
              {navSections.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className="flex w-full items-center justify-between rounded px-2 py-2.5 font-mono text-sm text-body hover:bg-white/[0.04]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-dim">{item.hint}</span>
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.resumeUrl}
                  download
                  className="flex items-center gap-2 rounded border border-neon/40 bg-neon/10 px-2 py-2.5 font-mono text-sm text-neon"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> resume.pdf
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
