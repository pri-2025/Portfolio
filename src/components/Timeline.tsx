import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline, categoryLabel, type MilestoneCategory, type TimelineItem } from "../data";
import { SectionHead } from "./TerminalSection";
import { useReducedMotion } from "../lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const categoryDot: Record<MilestoneCategory, string> = {
  education: "bg-electric",
  project: "bg-neon",
  hackathon: "bg-plasma",
  leadership: "bg-neon",
  scholarship: "bg-plasma",
  achievement: "bg-electric",
};

function groupByYear(items: TimelineItem[]) {
  const groups: { year: string; items: TimelineItem[] }[] = [];

  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.year === item.year) {
      last.items.push(item);
    } else {
      groups.push({ year: item.year, items: [item] });
    }
  }

  return groups;
}

export default function Timeline() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const groups = groupByYear(timeline);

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
          y: 18,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 92%", once: true },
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
          subtitle="Newest first. Projects, roles and awards, with only the dates I can check."
        />

        <div ref={root} className="relative">
          <div className="absolute bottom-0 left-[3px] top-2 w-px bg-line" aria-hidden="true">
            <div className="tl-progress h-full w-px origin-top bg-gradient-to-b from-electric via-neon to-plasma" />
          </div>

          <ol className="space-y-10 sm:space-y-12">
            {groups.map((group) => (
              <li key={group.year} className="relative pl-7 sm:pl-9">
                <span
                  className="absolute left-0 top-2.5 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-neon shadow-[0_0_8px_1px_rgba(57,255,136,0.5)]"
                  aria-hidden="true"
                />

                <h3 className="font-mono text-sm font-semibold tracking-[0.16em] text-white/90">
                  {group.year}
                </h3>

                <ul className="mt-4 space-y-6">
                  {group.items.map((item) => (
                    <li key={item.title} className="tl-item">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {item.period && (
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
                            {item.period}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-dim">
                          <span
                            className={`h-1 w-1 rounded-full ${categoryDot[item.category]}`}
                            aria-hidden="true"
                          />
                          {categoryLabel[item.category]}
                        </span>
                      </div>

                      <h4 className="mt-1 font-sans text-base font-semibold text-white sm:text-lg">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 max-w-2xl text-sm leading-relaxed text-dim">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
