import { motion } from "framer-motion";
import { experience } from "../data";
import { SectionHead } from "./TerminalSection";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="05"
          label="experience"
          title="Where I contribute."
          subtitle="Technical communities, leadership and initiatives beyond the classroom."
        />

        <div>
          {experience.map((role, index) => (
            <motion.article
              key={role.role}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-electric">
                  {role.period}
                </p>
                <h3 className="mt-2 font-sans text-xl font-semibold text-white sm:text-2xl">
                  {role.role}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-dim">{role.org}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {role.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm leading-relaxed text-body/90 sm:text-base">{role.summary}</p>
                <ul className="mt-3 space-y-2">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-dim">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon/70" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
