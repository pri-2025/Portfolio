import { useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import {
  archiveCategories,
  archiveProjects,
  featuredProjects,
  type Project,
  type ProjectCategory,
} from "../data";
import { SectionHead } from "./TerminalSection";
import { useReducedMotion } from "../lib/useMediaQuery";

function Status({ status }: { status: string }) {
  const live = /live|shipped/i.test(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
        live ? "text-neon" : "text-plasma"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${live ? "bg-neon" : "bg-plasma"}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function Actions({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded border border-line transition-colors hover:border-neon/60 hover:text-neon ${
            compact ? "px-2.5 py-1 font-mono text-[10px]" : "px-3 py-1.5 font-mono text-[11px] text-body"
          }`}
        >
          <Github className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" /> Code
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 rounded border border-electric/40 text-electric transition-colors hover:border-electric/80 hover:text-white ${
            compact ? "px-2.5 py-1 font-mono text-[10px]" : "px-3 py-1.5 font-mono text-[11px]"
          }`}
        >
          Live <ArrowUpRight className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });
  const wide = index === 0;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current || wide) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 7);
    rx.set(py * -7);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={wide ? "md:col-span-2" : ""}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: srx, rotateY: sry }}
        className="panel corner-frame group relative flex h-full flex-col overflow-hidden rounded p-5 sm:p-7"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(57,255,136,0.07),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              {project.year} · {project.category}
            </span>
            {project.badge && (
              <span className="inline-flex items-center gap-1 rounded border border-plasma/30 bg-plasma/10 px-2 py-0.5 font-mono text-[10px] text-plasma">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {project.badge}
              </span>
            )}
          </div>
          <Status status={project.status} />
        </div>

        <h3 className="relative mt-4 font-sans text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-neon sm:text-3xl">
          {project.name}
        </h3>
        <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-body sm:text-base">
          {project.subtitle}
        </p>

        <div className={wide ? "mt-6 grid gap-6 md:grid-cols-[1fr_1fr]" : "mt-5"}>
          <div>
            <p className="text-sm leading-relaxed text-dim">{project.problem}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-dim">{project.built}</p>
          </div>

          <ul className="space-y-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-sm leading-relaxed text-body/85">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon/80" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <Actions project={project} />
          <span className="font-mono text-[10px] text-dim">0{index + 1}</span>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const visible = useMemo(
    () => (filter === "All" ? archiveProjects : archiveProjects.filter((p) => p.category === filter)),
    [filter]
  );

  const filters: (ProjectCategory | "All")[] = ["All", ...archiveCategories];

  return (
    <section id="projects" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="03"
          label="projects"
          title="Work, with the details."
          subtitle="Three builds I care about most, then the rest of the archive. Each entry says the problem and where it stands."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-sans text-xl font-semibold text-white">
              Other things I&apos;ve built
            </h3>
            <span className="font-mono text-[10px] text-dim">{visible.length} projects</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter archive by category">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                  filter === item
                    ? "border-neon/60 bg-neon/10 text-neon"
                    : "border-line text-dim hover:border-line-bright hover:text-body"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <ul className="mt-5 border-t border-line">
            {visible.map((project, index) => (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group border-b border-line py-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h4 className="font-sans text-lg font-semibold text-white transition-colors group-hover:text-neon">
                        {project.name}
                      </h4>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-electric/80">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-dim">
                        {project.year}
                      </span>
                      <Status status={project.status} />
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-body/90">{project.subtitle}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-dim">{project.built}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 sm:pt-1">
                    <Actions project={project} compact />
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
