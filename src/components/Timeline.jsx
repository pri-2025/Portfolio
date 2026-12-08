import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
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
      className="py-20 sm:py-28 bg-[#F3EFEA]/55 border-b border-[#E7E2DA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="My Journey"
          title="Growth, milestones & turning points."
          subtitle="A chronological look at my academic foundation, technical exploration, and community leadership from 2024 onward."
        />

        {/* Interactive Year Filter */}
        <div
          className="flex flex-wrap items-center gap-2 mb-12"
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
                className={`px-4 py-1.5 rounded-full text-sm font-mono transition-colors cursor-pointer ${
                  active
                    ? "bg-[#6D28D9] text-white shadow-sm"
                    : "bg-white border border-[#E7E2DA] text-[#57534E] hover:border-[#DDD6FE] hover:text-[#1C1917]"
                }`}
              >
                {year}
              </button>
            );
          })}
        </div>

        {/* Connected Vertical Timeline */}
        <div className="space-y-14">
          {visibleGroups.map((group) => (
            <div key={group.year} className="relative">
              {/* Year Heading Row */}
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-6">
                <span className="font-serif text-3xl sm:text-4xl font-medium text-[#6D28D9]">
                  {group.year}
                </span>
                <span className="text-sm sm:text-base text-[#57534E]">
                  — {group.theme}
                </span>
              </div>

              {/* Milestones Spine */}
              <div className="relative pl-6 sm:pl-8 border-l-2 border-[#DDD6FE] space-y-6">
                {group.milestones.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="relative rounded-2xl bg-white border border-[#E7E2DA] p-5 sm:p-6 shadow-[0_2px_12px_rgba(28,25,23,0.03)] hover:border-[#DDD6FE] transition-colors"
                  >
                    {/* Timeline Node */}
                    <span
                      className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-[#FAF8F5] border-[3px] border-[#6D28D9]"
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6D28D9] bg-[#EDE9FE]/70 px-2.5 py-0.5 rounded-md">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        {item.date}
                      </span>

                      {item.isPlaceholder && (
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] border border-dashed border-[#D6CFC7] px-2 py-0.5 rounded">
                          Editable Entry
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1C1917]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E7E2DA] text-[#57534E]"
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
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#6D28D9] hover:text-[#5B21B6]"
                        >
                          <span>Explore</span>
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
