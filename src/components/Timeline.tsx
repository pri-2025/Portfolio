import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, FolderGit2, GraduationCap, Trophy, Users } from "lucide-react";
import { categoryLabel, timeline, type MilestoneCategory } from "../data";
import { SectionHead } from "./TerminalSection";
import { useReducedMotion } from "../lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const categoryStyle: Record<MilestoneCategory, string> = {
  education: "text-electric border-electric/30",
  project: "text-neon border-neon/30",
  hackathon: "text-plasma border-plasma/30",
  leadership: "text-neon border-neon/30",
  scholarship: "text-plasma border-plasma/30",
  achievement: "text-electric border-electric/30",
};

const categoryIcon: Record<MilestoneCategory, typeof Award> = {
  education: GraduationCap,
  project: FolderGit2,
  hackathon: Trophy,
  leadership: Users,
  scholarship: Award,
  achievement: Award,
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
            end: "bottom 65%",
            scrub: 0.4,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 24,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 90%", once: true },
        });
      });
    }, root);

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [reduced]);

  let lastYear = "";

  return (
    <section id="journey" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="04"
          label="journey"
          title="How I got here."
          subtitle="Education, projects, hackathons, leadership and scholarships, in order. Dates are the ones I can verify."
        />

        <div ref={root} className="relative">
          <div className="absolute bottom-1 left-[5px] top-2 w-px bg-line" aria-hidden="true">
            <div className="tl-progress h-full w-px origin-top bg-gradient-to-b from-electric via-neon to-plasma" />
          </div>

          <ol>
            {timeline.map((item) => {
              const Icon = categoryIcon[item.category];
              const showYear = item.year !== lastYear;
              lastYear = item.year;

              return (
                <li key={`${item.period}-${item.title}`} className="tl-item relative pl-8 sm:pl-12">
                  <span
                    className="absolute left-0 top-3 flex h-3 w-3 items-center justify-center rounded-full border border-line-bright bg-ink"
                    aria-hidden="true"
                  >
                    <span className="h-1 w-1 rounded-full bg-neon shadow-[0_0_8px_1px_rgba(57,255,136,0.55)]" />
                  </span>

                  <div className="grid gap-2 pb-8 sm:grid-cols-[88px_1fr] sm:gap-6">
                    <div className="sm:pt-1.5">
                      {showYear && (
                        <span className="font-mono text-lg font-semibold text-white/90">
                          {item.year}
                        </span>
                      )}
                    </div>

                    <div className="border-b border-line pb-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                          {item.period}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded border bg-ink-soft/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${categoryStyle[item.category]}`}
                        >
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          {categoryLabel[item.category]}
                        </span>
                      </div>

                      <h3 className="mt-2 font-sans text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-dim">{item.org}</p>

                      <ul className="mt-2.5 space-y-1.5">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2 text-sm leading-relaxed text-body/80"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line-bright"
                              aria-hidden="true"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
