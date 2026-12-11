import { motion } from "framer-motion";
import { GraduationCap, Github, Code2, ArrowDown, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[#123B66]">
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
            <p className="text-base sm:text-lg text-[#EAF6FF] leading-relaxed">
              {profile.about.summary}
            </p>

            {/* Coding profile cards */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg bg-[#071A35]/90 border border-[#123B66] p-4 hover:border-[#1D6FF2]/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7DD3FC]">
                    <Github className="w-4 h-4" aria-hidden="true" />
                    GitHub
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono text-xs text-[#9CC3E8]">
                  @{profile.handle}
                </p>
                <div className="mt-3 rounded-md border border-[#123B66] bg-[#030B1C]/70 p-2">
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
                className="group flex flex-col rounded-lg bg-[#071A35]/90 border border-[#123B66] p-4 hover:border-[#1D6FF2]/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7DD3FC]">
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                    LeetCode
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono text-xs text-[#9CC3E8]">
                  pbp_404
                </p>
                <p className="mt-3 text-sm text-[#9CC3E8] leading-relaxed">
                  Practice in data structures and algorithms, mostly in Java.
                </p>
                <span className="mt-auto pt-4 font-mono text-xs text-[#7DD3FC]">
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
            <div className="rounded-lg bg-[#071A35]/90 border border-[#123B66] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#061528] border-b border-[#123B66]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#EAF6FF]">
                    Education
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#6B93BE]">sys.info</span>
              </div>

              <div className="p-5">
                {profile.about.education.map((entry, idx) => (
                  <div key={entry.institution}>
                    <div className="relative rounded-md bg-[#030B1C]/55 border border-[#123B66] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B93BE] mb-1">
                        Institution
                      </p>
                      <p className="text-sm font-semibold text-[#EAF6FF] leading-snug">
                        {entry.institution}
                      </p>
                      <p className="mt-2 text-xs text-[#9CC3E8] leading-relaxed">
                        {entry.degree}
                      </p>
                    </div>

                    {idx < profile.about.education.length - 1 && (
                      <div className="flex justify-center py-1.5" aria-hidden="true">
                        <ArrowDown className="w-3.5 h-3.5 text-[#38BDF8]" />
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
