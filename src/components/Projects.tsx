import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { featuredProjects, type Project } from "../data";
import { SectionHead } from "./TerminalSection";

function Status({ status }: { status: string }) {
  const good = /live|shipped|completed/i.test(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
        good ? "text-neon" : "text-plasma"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${good ? "bg-neon" : "bg-plasma"}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-line px-2.5 py-1 font-mono text-[10px] text-body transition-colors hover:border-neon/60 hover:text-neon"
        >
          <Github className="h-3 w-3" aria-hidden="true" /> Code
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded border border-electric/40 px-2.5 py-1 font-mono text-[10px] text-electric transition-colors hover:border-electric/80 hover:text-white"
        >
          Live <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="h-full"
    >
      <div className="panel corner-frame group relative flex h-full flex-col overflow-hidden rounded p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(57,255,136,0.06),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
            {project.year} · {project.category}
          </span>
          <Status status={project.status} />
        </div>

        <h3 className="relative mt-3 min-h-[3.5rem] font-sans text-xl font-semibold leading-tight tracking-tight text-white transition-colors group-hover:text-neon sm:min-h-[4rem] sm:text-2xl">
          {project.name}
        </h3>
        <p className="relative mt-1 min-h-[2.875rem] text-sm font-medium leading-relaxed text-body">
          {project.subtitle}
        </p>

        <div className="relative mt-2 flex min-h-[1.5rem] items-center">
          {project.badge && (
            <span className="inline-flex w-fit items-center gap-1 rounded border border-plasma/30 bg-plasma/10 px-2 py-0.5 font-mono text-[10px] text-plasma">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {project.badge}
            </span>
          )}
        </div>

        <p className="relative mt-1 min-h-[7.125rem] text-sm leading-relaxed text-dim">
          {project.description}
        </p>

        <div className="relative mt-3 flex min-h-[2.5rem] items-stretch border-l border-line-bright pl-2.5">
          {project.note && (
            <p className="font-mono text-[11px] leading-relaxed text-dim">{project.note}</p>
          )}
        </div>

        <div className="relative mt-auto pt-4">
          <div className="flex min-h-[2.75rem] flex-wrap content-start gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5">
            <Actions project={project} />
            <span className="font-mono text-[10px] text-dim">0{index + 1}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="03"
          label="projects"
          title="Work, with the details."
          subtitle="Five builds that show how I work: intelligent systems, financial security and the engineering behind them."
        />

        <div className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-dim">
          More projects, including earlier software and community work, are in the{" "}
          <a
            href="#journey"
            className="text-electric underline decoration-electric/40 underline-offset-4 hover:text-white"
          >
            journey below
          </a>
          .
        </p>
      </div>
    </section>
  );
}
