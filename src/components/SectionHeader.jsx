import { motion } from "framer-motion";

export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-16"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs tracking-widest uppercase text-[#6D28D9] bg-[#EDE9FE] border border-[#DDD6FE] px-2.5 py-1 rounded-full">
          {index} · {eyebrow}
        </span>
        <div className="h-px flex-1 bg-[#E7E2DA] max-w-[120px]" aria-hidden="true" />
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.15] tracking-tight text-[#1C1917] font-medium">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-[#57534E] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
