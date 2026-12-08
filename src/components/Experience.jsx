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
      className="py-20 sm:py-24 bg-[#0E0E13]/65 border-b border-[#262635]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Experience"
          title="Leadership, community & recognition."
          subtitle="Technical clubs, workshops, hackathons, scholarships, and certifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experiences.map((item, idx) => {
            const Icon = typeIcons[item.type] || Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col rounded-lg bg-[#13131A] border border-[#262635] p-6 hover:border-[#7C3AED]/60 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-[#C4B5FD] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                        {item.type}
                      </span>
                      <h3 className="text-lg font-semibold text-[#F4F4F5] leading-snug">
                        {item.role}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-[#71717A] shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="font-mono text-xs text-[#C4B5FD] mb-2.5">
                  {item.organization}
                </p>

                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-auto pt-4 border-t border-[#262635] space-y-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#A1A1AA]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-1.5 shrink-0"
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
