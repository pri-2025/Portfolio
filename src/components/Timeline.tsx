import { useEffect, useRef, type ComponentType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BrainCircuit, Code2, Landmark, Users } from "lucide-react";
import {
  timelineYears,
  phaseMeta,
  categoryLabel,
  type PhaseKind,
} from "../data";
import { SectionHead } from "./TerminalSection";
import { useReducedMotion } from "../lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const phaseIcons: Record<PhaseKind, ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  foundations: Code2,
  community: Users,
  ml: BrainCircuit,
  fintech: Landmark,
};

const tone: Record<PhaseKind, { text: string; border: string; bg: string }> = {
  foundations: { text: "text-body/80", border: "border-line-bright", bg: "bg-white/[0.04]" },
  community: { text: "text-electric", border: "border-electric/40", bg: "bg-electric/10" },
  ml: { text: "text-plasma", border: "border-plasma/40", bg: "bg-plasma/10" },
  fintech: { text: "text-neon", border: "border-neon/40", bg: "bg-neon/10" },
};

export default function Timeline() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !root.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tl-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.4,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 14,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 95%", once: true },
        });
      });
    }, root);

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section id="journey" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="04"
          label="journey"
          title="How I got here."
          subtitle="Year by year, then by chapter. The periods come from repository history and the resume."
        />

        <div ref={root} className="relative">
          <div className="absolute bottom-0 left-[11px] top-3 w-px bg-line" aria-hidden="true">
            <div className="tl-progress h-full w-px origin-top bg-gradient-to-b from-electric via-plasma to-neon" />
          </div>

          <ol className="space-y-14">
            {timelineYears.map((group) => (
              <li key={group.year} className="relative pl-9 sm:pl-11">
                <span
                  className="absolute left-0 top-1 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-neon/50 bg-ink shadow-[0_0_10px_1px_rgba(57,255,136,0.25)]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                </span>

                <h3 className="font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {group.year}
                </h3>

                <div className="mt-6 space-y-8">
                  {group.phases.map((phase) => {
                    const meta = phaseMeta[phase.kind];
                    const accent = tone[phase.kind];
                    const Icon = phaseIcons[phase.kind];

                    return (
                      <div key={phase.kind}>
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded border ${accent.border} ${accent.bg} ${accent.text}`}
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4" aria-hidden={true} />
                          </span>
                          <div>
                            <h4 className="font-sans text-base font-semibold text-white sm:text-lg">
                              {meta.title}
                            </h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-dim sm:text-sm">
                              {meta.intro}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-4 space-y-4 border-l border-line pl-4 sm:pl-5">
                          {phase.items.map((item) => (
                            <li key={item.title} className="tl-item">
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                                <span
                                  className={`font-mono text-[10px] uppercase tracking-wider ${accent.text}`}
                                >
                                  {categoryLabel[item.category]}
                                </span>
                                {item.period && (
                                  <span className="font-mono text-[10px] uppercase tracking-wider text-dim">
                                    {item.period}
                                  </span>
                                )}
                                {item.status && (
                                  <span className="font-mono text-[10px] uppercase tracking-wider text-dim">
                                    · {item.status}
                                  </span>
                                )}
                              </div>

                              <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                <h5 className="font-sans text-sm font-semibold text-white sm:text-base">
                                  {item.title}
                                </h5>
                                {item.code && (
                                  <a
                                    href={item.code}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[24px] items-center gap-0.5 rounded px-1.5 font-mono text-[10px] text-electric transition-colors hover:text-white"
                                  >
                                    repo <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                  </a>
                                )}
                                {item.featured && (
                                  <a
                                    href="#projects"
                                    className="inline-flex min-h-[24px] items-center gap-0.5 rounded px-1.5 font-mono text-[10px] text-neon transition-colors hover:text-white"
                                  >
                                    view card <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                  </a>
                                )}
                              </div>

                              <p className="mt-0.5 max-w-2xl text-sm leading-relaxed text-dim">
                                {item.detail}
                              </p>

                              {item.stack && (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  {item.stack.map((tech) => (
                                    <span key={tech} className="chip text-[10px]">
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
