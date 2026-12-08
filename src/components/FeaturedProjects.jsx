import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Github, ExternalLink, ShieldCheck } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ProjectModal from "./ProjectModal";
import { featuredProjects } from "../data/projects";

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="featured-projects"
      className="py-20 sm:py-28 border-b border-[#E7E2DA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          title="Selected projects & explorations."
          subtitle="Focused builds combining applied AI, privacy-conscious architecture, and security."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col rounded-2xl bg-white border border-[#E7E2DA] overflow-hidden shadow-[0_4px_20px_rgba(28,25,23,0.04)] hover:border-[#DDD6FE] hover:shadow-[0_12px_32px_rgba(109,40,217,0.08)] transition-all duration-300"
            >
              {/* Thumbnail / Editorial Preview Placeholder */}
              <div className="relative h-52 sm:h-60 bg-[#FAF8F5] border-b border-[#E7E2DA] overflow-hidden flex items-center justify-center">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <div className="relative w-full h-full bg-editorial-grid flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center text-[#6D28D9] mb-3 group-hover:scale-105 transition-transform">
                      <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-xl font-medium text-[#1C1917]">
                      {project.title}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#78716C] mt-1">
                      Screenshot / Preview Placeholder
                    </span>
                  </div>
                )}

                {project.accentTag && (
                  <span className="absolute top-4 left-4 font-mono text-[11px] px-3 py-1 rounded-full bg-white/95 border border-[#E7E2DA] text-[#5B21B6] shadow-xs">
                    {project.accentTag}
                  </span>
                )}
              </div>

              {/* Card Content */}
              <div className="flex-1 flex flex-col p-6 sm:p-8">
                <div className="mb-3">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1C1917] group-hover:text-[#6D28D9] transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-sm font-medium text-[#6D28D9] mt-0.5">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed mb-6">
                  {project.shortDescription}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-7 mt-auto">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E7E2DA] text-[#57534E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-5 border-t border-[#F3EFEA] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDE9FE] text-[#5B21B6] text-xs sm:text-sm font-medium hover:bg-[#6D28D9] hover:text-white transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-2 rounded-full border border-[#E7E2DA] text-[#57534E] hover:text-[#6D28D9] hover:border-[#DDD6FE] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    ) : (
                      <span
                        title="GitHub link configurable in src/data/projects.js"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E2DA] text-[#78716C] text-xs"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Repo</span>
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E7E2DA] text-xs font-medium text-[#1C1917] hover:border-[#6D28D9] hover:text-[#6D28D9] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        title="Live demo link configurable in src/data/projects.js"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E2DA] text-[#78716C] text-xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
