import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, FolderGit2, Github, ExternalLink } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ProjectModal from "./ProjectModal";
import { allProjects, projectCategories } from "../data/projects";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="all-projects"
      className="py-20 sm:py-28 bg-[#F3EFEA]/45 border-b border-[#E7E2DA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Project Archive"
          title="All projects & experiments."
          subtitle="A filterable index of additional builds, prototypes, and coursework. Easily configurable from src/data/projects.js."
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#6D28D9] text-white shadow-xs"
                    : "bg-white border border-[#E7E2DA] text-[#57534E] hover:border-[#DDD6FE] hover:text-[#1C1917]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-[#D6CFC7] p-10 text-center">
            <p className="font-serif text-xl text-[#1C1917] mb-1">
              No projects in “{activeCategory}” yet
            </p>
            <p className="text-sm text-[#57534E]">
              Add entries under this category in{" "}
              <code className="font-mono text-[#6D28D9]">src/data/projects.js</code>{" "}
              when ready.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col rounded-2xl bg-white border border-[#E7E2DA] p-6 shadow-[0_2px_12px_rgba(28,25,23,0.03)] hover:border-[#DDD6FE] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6D28D9] bg-[#EDE9FE]/70 px-2.5 py-0.5 rounded-full">
                    <FolderGit2 className="w-3 h-3" aria-hidden="true" />
                    {project.category}
                  </span>

                  {project.isPlaceholder && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#78716C] border border-dashed border-[#D6CFC7] px-2 py-0.5 rounded">
                      Sample
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-medium text-[#1C1917] mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-[#57534E] leading-relaxed mb-5 flex-1">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E7E2DA] text-[#57534E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#F3EFEA] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6D28D9] hover:text-[#5B21B6] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-1.5 rounded-md text-[#57534E] hover:text-[#6D28D9] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-1.5 rounded-md text-[#57534E] hover:text-[#6D28D9] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
