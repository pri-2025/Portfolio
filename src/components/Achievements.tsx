import { motion } from "framer-motion";
import { BadgeCheck, Trophy } from "lucide-react";
import { achievements, certifications } from "../data";
import { SectionHead } from "./TerminalSection";

export default function Achievements() {
  return (
    <section id="achievements" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="07"
          label="achievements"
          title="Results worth mentioning."
          subtitle="Achievements, recognition and certifications along the way."
        />

        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 sm:gap-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neon/30 bg-neon/5 text-neon transition-colors group-hover:border-neon/70">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-sans text-base font-semibold text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-plasma">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-dim">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-dim">
              certifications
            </p>
            <div className="mt-3 divide-y divide-line border-y border-line">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4 }}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-body">{cert.name}</p>
                      <p className="mt-0.5 text-xs text-dim">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        cert.status === "Completed" ? "text-neon" : "text-plasma"
                      }`}
                    >
                      {cert.status}
                    </span>
                    {cert.date && (
                      <span className="mt-0.5 block font-mono text-[10px] text-dim">{cert.date}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
