import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitCommit } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { timelineGroups } from "../data/timeline";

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
      className="py-20 sm:py-24 bg-[#0E0E13]/65 border-b border-[#262635]"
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
                    ? "bg-[#7C3AED] text-white"
                    : "bg-[#13131A] border border-[#262635] text-[#A1A1AA] hover:border-[#7C3AED]/50 hover:text-[#F4F4F5]"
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
                <span className="font-mono text-2xl sm:text-3xl font-bold text-[#C4B5FD]">
                  {group.year}
                </span>
                <span className="font-mono text-xs sm:text-sm text-[#71717A]">
                  // {group.theme}
                </span>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l border-[#262635] space-y-5">
                {group.milestones.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="relative rounded-lg bg-[#13131A] border border-[#262635] p-5 sm:p-6 hover:border-[#7C3AED]/60 transition-colors"
                  >
                    {/* Purple Commit Node */}
                    <span
                      className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full bg-[#0E0E13] border-2 border-[#8B5CF6]"
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C4B5FD]">
                        <GitCommit className="w-3.5 h-3.5 text-[#7C3AED]" aria-hidden="true" />
                        {item.date}
                      </span>

                      {item.isPlaceholder && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] border border-[#262635] px-2 py-0.5 rounded">
                          Upcoming
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-[#F4F4F5]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0B0B0F] border border-[#262635] text-[#A1A1AA]"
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
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#C4B5FD] hover:text-white transition-colors"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
