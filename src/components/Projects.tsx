import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { archiveProjects, featuredProjects, type Project } from "../data";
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

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-line px-3 py-1.5 font-mono text-[11px] text-body transition-colors hover:border-neon/60 hover:text-neon"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" /> Code
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded border border-electric/40 px-3 py-1.5 font-mono text-[11px] text-electric transition-colors hover:border-electric/80 hover:text-white"
        >
          Live <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              {project.year} · {project.tag}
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

        <div className={wide ? "mt-5 grid gap-6 md:grid-cols-[1fr_1fr]" : "mt-4"}>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              the problem
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-body/85">{project.problem}</p>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              what i built
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-dim">{project.built}</p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              what stands out
            </p>
            <ul className="mt-2 space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm leading-relaxed text-body/85">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon/80" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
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
  return (
    <section id="projects" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="03"
          label="projects"
          title="Work, with the details."
          subtitle="Three builds I care about most, then the archive. Each card says what the problem was, what I built and where it stands."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-dim">
                archive
              </p>
              <h3 className="mt-1.5 font-sans text-xl font-semibold text-white">
                Other things I built
              </h3>
            </div>
            <span className="font-mono text-[10px] text-dim">
              {archiveProjects.length} projects
            </span>
          </div>

          <ul className="mt-5 border-t border-line">
            {archiveProjects.map((project, index) => (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group border-b border-line py-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-sans text-lg font-semibold text-white transition-colors group-hover:text-neon">
                        {project.name}
                      </h4>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-dim">
                        {project.year}
                      </span>
                      <Status status={project.status} />
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-dim">{project.built}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 sm:pt-1">
                    <Actions project={project} />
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
