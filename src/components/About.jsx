import { motion } from "framer-motion";
import { GraduationCap, Compass } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#E7E2DA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Curiosity-driven engineering & thoughtful design."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Biography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-lg sm:text-xl text-[#1C1917] leading-relaxed font-normal">
              {profile.about.summary}
            </p>
            <p className="text-base text-[#57534E] leading-relaxed">
              {profile.about.secondary}
            </p>

            {/* Areas of Interest */}
            <div className="pt-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6D28D9] mb-3.5">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Areas of Interest</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {profile.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#E7E2DA] text-sm text-[#1C1917] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]/40 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Personal Details / Quick Facts Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-white border border-[#E7E2DA] p-6 sm:p-7 shadow-[0_2px_16px_rgba(28,25,23,0.03)]">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[#E7E2DA]">
                <div className="w-8 h-8 rounded-lg bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#1C1917]">
                    Academic & Personal Snapshot
                  </h3>
                </div>
              </div>

              <dl className="space-y-4">
                {profile.about.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-3 border-b border-[#F3EFEA] last:border-none last:pb-0"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-[#78716C] shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#1C1917] sm:text-right">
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
