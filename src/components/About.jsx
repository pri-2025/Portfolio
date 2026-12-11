import { motion } from "framer-motion";
import { GraduationCap, Github, Code2, ArrowDown, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[#235C9E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering background & focus."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Summary & Coding Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-base sm:text-lg text-[#F7FBFF] leading-relaxed">
              {profile.about.summary}
            </p>

            {/* Coding profile cards */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg bg-[#102F5E]/90 border border-[#235C9E] p-4 hover:border-[#2079F0]/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8ADFFF]">
                    <Github className="w-4 h-4" aria-hidden="true" />
                    GitHub
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#8DB6DD] group-hover:text-[#8ADFFF] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono text-xs text-[#C0DDF8]">
                  @{profile.handle}
                </p>
                <div className="mt-3 rounded-md border border-[#235C9E] bg-[#0A1F45]/70 p-2">
                  <img
                    src={`https://ghchart.rshah.org/38BDF8/${profile.handle}`}
                    alt={`GitHub contribution graph for ${profile.name}`}
                    loading="lazy"
                    className="w-full h-auto opacity-90"
                  />
                </div>
              </a>

              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-lg bg-[#102F5E]/90 border border-[#235C9E] p-4 hover:border-[#2079F0]/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8ADFFF]">
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                    LeetCode
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#8DB6DD] group-hover:text-[#8ADFFF] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono text-xs text-[#C0DDF8]">
                  pbp_404
                </p>
                <p className="mt-3 text-sm text-[#C0DDF8] leading-relaxed">
                  Practice in data structures and algorithms, mostly in Java.
                </p>
                <span className="mt-auto pt-4 font-mono text-xs text-[#8ADFFF]">
                  View profile →
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Education vertical timeline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-lg bg-[#102F5E]/90 border border-[#235C9E] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#0B254C] border-b border-[#235C9E]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#4CC9FF]" aria-hidden="true" />
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#F7FBFF]">
                    Education
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#8DB6DD]">sys.info</span>
              </div>

              <div className="p-5">
                {profile.about.education.map((entry, idx) => (
                  <div key={entry.institution}>
                    <div className="relative rounded-md bg-[#0A1F45]/55 border border-[#235C9E] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#8DB6DD] mb-1">
                        Institution
                      </p>
                      <p className="text-sm font-semibold text-[#F7FBFF] leading-snug">
                        {entry.institution}
                      </p>
                      <p className="mt-2 text-xs text-[#C0DDF8] leading-relaxed">
                        {entry.degree}
                      </p>
                    </div>

                    {idx < profile.about.education.length - 1 && (
                      <div className="flex justify-center py-1.5" aria-hidden="true">
                        <ArrowDown className="w-3.5 h-3.5 text-[#4CC9FF]" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
