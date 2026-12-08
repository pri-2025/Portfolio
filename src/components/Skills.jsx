import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  BrainCircuit,
  Database,
  Wrench,
  Cpu,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillCategories } from "../data/skills";

const categoryIcons = {
  languages: Code2,
  frontend: Layout,
  aiml: BrainCircuit,
  databases: Database,
  tools: Wrench,
  "core-cs": Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-[#E7E2DA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Technical Skills"
          title="Tools, languages & foundations."
          subtitle="Organized by domain — no arbitrary percentages, just the technologies and computer science fundamentals I work with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl bg-white border border-[#E7E2DA] p-6 shadow-[0_2px_12px_rgba(28,25,23,0.03)] hover:border-[#DDD6FE] transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] border border-[#DDD6FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#1C1917]">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#57534E] mb-4 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E7E2DA] text-[#1C1917] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
