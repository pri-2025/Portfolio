import { ArrowUp, Code2, Download, Github, Linkedin, Mail } from "lucide-react";
import { navSections, profile } from "../data";
import { scrollToId } from "../lib/scroll";

const elsewhere = [
  { label: "GitHub", href: profile.links.github, icon: Github },
  { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  { label: "LeetCode", href: profile.links.leetcode, icon: Code2 },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pb-8 pt-14 sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-14">
          <div>
            <p className="font-mono text-sm text-body">
              prisha<span className="text-neon">@ccew</span>
              <span className="text-dim">:~$</span>
              <span className="caret" aria-hidden="true" />
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-dim">
              Computer Engineering student at Cummins College, Pune, working on AI/ML and FinTech
              systems.
            </p>
            <a
              href={`mailto:${profile.links.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-neon"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.links.email}
            </a>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1 lg:grid-cols-2">
              {navSections.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(section.id)}
                    className="text-sm text-body/80 transition-colors hover:text-neon"
                  >
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-body/80 transition-colors hover:text-neon"
                  >
                    <item.icon className="h-3.5 w-3.5 text-dim" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 text-sm text-body/80 transition-colors hover:text-neon"
                >
                  <Download className="h-3.5 w-3.5 text-dim" aria-hidden="true" />
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-dim">
            © {year} {profile.name} · Pune, India
          </p>

          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-dim transition-colors hover:text-neon"
          >
            back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
