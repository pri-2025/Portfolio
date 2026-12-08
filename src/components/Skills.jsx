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
    <section id="skills" className="py-20 sm:py-24 border-b border-[#262635]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Tech Stack"
          title="Languages, frameworks & foundations."
          subtitle="Technologies and computer science fundamentals I use to build and ship software."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-lg bg-[#13131A] border border-[#262635] p-5 sm:p-6 hover:border-[#7C3AED]/60 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-md bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-[#C4B5FD] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F4F4F5]">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#A1A1AA] mb-4 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-[#0B0B0F] border border-[#262635] text-[#E4E4E7] hover:border-[#7C3AED]/60 hover:text-[#C4B5FD] transition-colors"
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
