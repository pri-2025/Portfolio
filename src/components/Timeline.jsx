import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Trophy,
  Users,
  FolderGit2,
  GitCommit,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { timelineGroups } from "../data/timeline";

const kindMeta = {
  certificate: { label: "Certificate", Icon: BadgeCheck },
  achievement: { label: "Achievement", Icon: Trophy },
  club: { label: "Club", Icon: Users },
  project: { label: "Project", Icon: FolderGit2 },
  milestone: { label: "Milestone", Icon: GitCommit },
};

export default function Timeline() {
  const [selectedYear, setSelectedYear] = useState("All");

  const years = ["All", ...timelineGroups.map((g) => g.year)];
  const visibleGroups =
    selectedYear === "All"
      ? timelineGroups
      : timelineGroups.filter((g) => g.year === selectedYear);

  return (
    <section
      id="journey"
      className="py-20 sm:py-24 bg-[#0D2750]/65 border-b border-[#235C9E]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Journey"
          title="Engineering milestones & growth."
          subtitle="Chronological log of coursework, shipped projects, hackathons, and technical leadership."
        />

        {/* Year Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter timeline by year"
        >
          {years.map((year) => {
            const active = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedYear(year)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  active
                    ? "bg-[#2079F0] text-white"
                    : "bg-[#102F5E] border border-[#235C9E] text-[#C0DDF8] hover:border-[#2079F0]/50 hover:text-[#F7FBFF]"
                }`}
              >
                {year}
              </button>
            );
          })}
        </div>

        {/* Connected Developer Timeline */}
        <div className="space-y-12">
          {visibleGroups.map((group) => (
            <div key={group.year}>
              <div className="flex flex-wrap items-baseline gap-3 mb-5">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-[#8ADFFF]">
                  {group.year}
                </span>
                <span className="font-mono text-xs sm:text-sm text-[#8DB6DD]">
                  // {group.theme}
                </span>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l border-[#235C9E] space-y-5">
                {group.milestones.map((item, idx) => {
                  const meta = kindMeta[item.kind] || kindMeta.milestone;
                  const KindIcon = meta.Icon;

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="relative rounded-lg bg-[#102F5E]/90 border border-[#235C9E] p-5 sm:p-6 hover:border-[#2079F0]/60 transition-colors"
                    >
                      {/* Timeline Node */}
                      <span
                        className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full bg-[#0D2750] border-2 border-[#4CC9FF]"
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8ADFFF]">
                            <GitCommit className="w-3.5 h-3.5 text-[#2079F0]" aria-hidden="true" />
                            {item.date}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded bg-[#2079F0]/12 border border-[#2079F0]/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8ADFFF]">
                            <KindIcon className="w-3 h-3" aria-hidden="true" />
                            {meta.label}
                          </span>
                        </div>

                        {item.isPlaceholder && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8DB6DD] border border-[#235C9E] px-2 py-0.5 rounded">
                            Upcoming
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-semibold text-[#F7FBFF]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#C0DDF8] leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0A1F45] border border-[#235C9E] text-[#C0DDF8]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {item.link && (
                          <a
                            href={item.link}
                            target={item.link.startsWith("http") ? "_blank" : undefined}
                            rel={
                              item.link.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#8ADFFF] hover:text-white transition-colors"
                          >
                            <span>Inspect</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
