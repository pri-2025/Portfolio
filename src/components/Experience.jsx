import { motion } from "framer-motion";
import { Award, Users, Trophy, Sparkles, BadgeCheck } from "lucide-react";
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
      className="py-20 sm:py-24 bg-[#0D2750]/65 border-b border-[#235C9E]"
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
                className="flex flex-col rounded-lg bg-[#102F5E] border border-[#235C9E] p-6 hover:border-[#2079F0]/60 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-[#2079F0]/15 border border-[#2079F0]/30 text-[#8ADFFF] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#4CC9FF]">
                        {item.type}
                      </span>
                      <h3 className="text-lg font-semibold text-[#F7FBFF] leading-snug">
                        {item.role}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-[#8DB6DD] shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="font-mono text-xs text-[#8ADFFF] mb-2.5">
                  {item.organization}
                </p>

                <p className="text-sm text-[#C0DDF8] leading-relaxed mb-4">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-auto pt-4 border-t border-[#235C9E] space-y-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#C0DDF8]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#4CC9FF] mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.credentials && item.credentials.length > 0 && (
                  <ul className="pt-3 space-y-1.5">
                    {item.credentials.map((credential) => (
                      <li key={credential.name}>
                        <a
                          href={credential.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1.5 font-mono text-[11px] text-[#8ADFFF] hover:text-[#F7FBFF] transition-colors"
                        >
                          <BadgeCheck
                            className="w-3.5 h-3.5 shrink-0 mt-px"
                            aria-hidden="true"
                          />
                          <span>
                            {credential.name} · {credential.issuer} · {credential.date}
                            {credential.credentialId
                              ? ` · ID ${credential.credentialId}`
                              : ""}
                          </span>
                        </a>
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
