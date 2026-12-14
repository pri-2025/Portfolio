import { useEffect, useRef, type ComponentType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BrainCircuit, Code2, Landmark, Users } from "lucide-react";
import {
  timelineYears,
  phaseMeta,
  phaseOrder,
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

function Legend() {
  return (
    <aside className="order-2 lg:order-1 lg:col-start-2 lg:row-start-1">
      <div className="panel rounded p-4 lg:sticky lg:top-24">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
          project categories
        </p>
        <ul className="mt-3 space-y-2.5">
          {phaseOrder.map((kind) => {
            const Icon = phaseIcons[kind];
            const accent = tone[kind];
            return (
              <li key={kind} className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border ${accent.border} ${accent.bg} ${accent.text}`}
                  aria-hidden="true"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden={true} />
                </span>
                <span className="text-xs leading-snug text-dim">{phaseMeta[kind].title}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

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
          label="timeline"
          title="How I got here."
          subtitle="One line of work after another, year by year. Periods come from repository history and the resume."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_250px] lg:gap-14">
          <div ref={root} className="relative order-1 lg:col-start-1">
            <div className="absolute bottom-0 left-[11px] top-3 w-px bg-line" aria-hidden="true">
              <div className="tl-progress h-full w-px origin-top bg-gradient-to-b from-electric via-plasma to-neon" />
            </div>

            <ol className="space-y-12">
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

                  <ul className="mt-5 space-y-5">
                    {group.items.map((item) => {
                      const Icon = phaseIcons[item.kind];
                      const accent = tone[item.kind];

                      return (
                        <li key={item.title} className="tl-item flex gap-3">
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border ${accent.border} ${accent.bg} ${accent.text}`}
                            title={phaseMeta[item.kind].title}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden={true} />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-wider">
                              <span className={accent.text}>{categoryLabel[item.category]}</span>
                              {item.period && <span className="text-dim">{item.period}</span>}
                              {item.status && <span className="text-dim">· {item.status}</span>}
                            </div>

                            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <h4 className="font-sans text-sm font-semibold text-white sm:text-base">
                                {item.title}
                              </h4>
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

                            <p className="mt-0.5 text-sm leading-relaxed text-dim">{item.detail}</p>

                            {item.stack && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {item.stack.map((tech) => (
                                  <span key={tech} className="chip text-[10px]">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <Legend />
        </div>
      </div>
    </section>
  );
}
