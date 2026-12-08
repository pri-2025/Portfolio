import { motion } from "framer-motion";
import { Award, Users, Trophy, Sparkles } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { experiences } from "../data/experience";

const typeIcons = {
  Leadership: Users,
  Community: Sparkles,
  Hackathons: Trophy,
  Achievement: Award,
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#F3EFEA]/55 border-b border-[#E7E2DA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Experience & Achievements"
          title="Leadership, community & recognition."
          subtitle="Campus involvement, technical communities, hackathons, and milestones outside the classroom."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((item, idx) => {
            const Icon = typeIcons[item.type] || Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col rounded-2xl bg-white border border-[#E7E2DA] p-6 sm:p-7 shadow-[0_2px_12px_rgba(28,25,23,0.03)] hover:border-[#DDD6FE] transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] border border-[#DDD6FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#6D28D9]">
                        {item.type}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-[#1C1917] leading-snug">
                        {item.role}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-[#78716C] shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm font-medium text-[#1C1917] mb-2">
                  {item.organization}
                </p>

                <p className="text-sm text-[#57534E] leading-relaxed mb-4">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-auto pt-4 border-t border-[#F3EFEA] space-y-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#57534E]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
