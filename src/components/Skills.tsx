import { motion } from "framer-motion";
import { skills } from "../data";
import { SectionHead } from "./TerminalSection";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="06"
          label="skills"
          title="The stack I work with."
          subtitle="Tools and concepts I use to explore, build and evaluate intelligent systems."
        />

        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, gi) => {
            const primary = gi < 2;
            return (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: gi * 0.04 }}
              className={`border-t pt-4 ${primary ? "border-plasma/50" : "border-line"}`}
            >
              <div>
                <h3 className="font-sans text-base font-semibold text-white">{group.group}</h3>
                {primary && (
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-plasma">
                    focus
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-dim">{group.note}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li key={skill}>
                    <span className="chip transition-colors hover:border-neon/60 hover:text-neon">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
