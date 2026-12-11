import { motion } from "framer-motion";

export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 md:mb-14"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs tracking-wider uppercase text-[#7DD3FC]">
          <span className="text-[#1D6FF2]">{index}</span> // {eyebrow}
        </span>
        <div className="h-px flex-1 bg-[#123B66] max-w-[140px]" aria-hidden="true" />
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#EAF6FF] leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[#9CC3E8] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
