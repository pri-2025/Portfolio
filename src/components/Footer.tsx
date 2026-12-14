import { ArrowUp, Github, Linkedin } from "lucide-react";
import { profile } from "../data";
import { scrollToId } from "../lib/scroll";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-sm text-body">
              prisha<span className="text-neon">@ccew</span>
              <span className="text-dim">:~$ exit</span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-dim">
              © {year} {profile.name} · Pune, India
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded border border-line p-2 text-dim transition-colors hover:border-neon/50 hover:text-neon"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded border border-line p-2 text-dim transition-colors hover:border-electric/50 hover:text-electric"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => scrollToId("hero")}
              className="rounded border border-line p-2 text-dim transition-colors hover:border-plasma/50 hover:text-plasma"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 font-mono text-[10px] text-dim">
          <span>built with react · three · gsap · tailwind</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-neon" aria-hidden="true" />
            status: online · pune, in
          </span>
        </div>
      </div>
    </footer>
  );
}
