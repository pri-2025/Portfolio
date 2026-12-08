import { motion } from "framer-motion";
import { GraduationCap, TerminalSquare, GitCommitHorizontal } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

// Deterministic subtle GitHub-style activity matrix pattern
const activityLevels = [
  1, 2, 0, 3, 2, 1, 4, 2, 3, 1, 0, 2, 3, 4, 2, 1,
  0, 1, 3, 2, 4, 2, 1, 3, 2, 2, 1, 4, 3, 2, 1, 3,
  2, 3, 1, 0, 2, 3, 4, 1, 2, 3, 4, 2, 1, 0, 2, 3,
];

const levelColors = [
  "bg-[#1A1A24]",
  "bg-[#4C1D95]/45",
  "bg-[#6D28D9]/65",
  "bg-[#7C3AED]/85",
  "bg-[#A78BFA]",
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[#262635]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering background & focus."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Bio & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-base sm:text-lg text-[#F4F4F5] leading-relaxed">
              {profile.about.summary}
            </p>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {profile.about.secondary}
            </p>

            {/* Areas of Interest */}
            <div className="pt-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4B5FD] mb-3">
                <TerminalSquare className="w-3.5 h-3.5 text-[#7C3AED]" aria-hidden="true" />
                <span>Core Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 rounded-md bg-[#13131A] border border-[#262635] font-mono text-xs text-[#E4E4E7] hover:border-[#7C3AED] transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* GitHub-inspired Activity Strip */}
            <div className="pt-4">
              <div className="rounded-lg bg-[#13131A] border border-[#262635] p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                    <GitCommitHorizontal className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Consistent building · 2024 – 2026</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    @{profile.handle}
                  </span>
                </div>
                <div
                  className="grid grid-cols-16 gap-1.5"
                  aria-hidden="true"
                >
                  {activityLevels.map((lvl, idx) => (
                    <span
                      key={idx}
                      className={`h-3 rounded-[2px] ${levelColors[lvl]}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Education & Specs Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-lg bg-[#13131A] border border-[#262635] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#0F0F15] border-b border-[#262635]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#F4F4F5]">
                    Education & Profile
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#71717A]">sys.info</span>
              </div>

              <dl className="divide-y divide-[#262635] px-5">
                {profile.about.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-3.5 flex flex-col gap-1"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#F4F4F5]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
