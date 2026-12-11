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
      className="py-20 sm:py-24 bg-[#05122B]/65 border-b border-[#123B66]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Repositories"
          title="All projects & experiments."
          subtitle="Filterable archive of web platforms, ML experiments, hackathon builds, and core Java software."
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-9"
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
                className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1D6FF2] text-white"
                    : "bg-[#071A35] border border-[#123B66] text-[#9CC3E8] hover:border-[#1D6FF2]/50 hover:text-[#EAF6FF]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-lg bg-[#071A35] border border-dashed border-[#123B66] p-10 text-center">
            <p className="text-lg font-semibold text-[#EAF6FF] mb-1">
              No projects in &ldquo;{activeCategory}&rdquo; yet
            </p>
            <p className="text-sm text-[#9CC3E8]">
              Add entries under this category in{" "}
              <code className="font-mono text-[#7DD3FC]">src/data/projects.js</code>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group flex flex-col rounded-lg bg-[#071A35] border border-[#123B66] p-5 hover:border-[#1D6FF2]/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#7DD3FC]">
                    <FolderGit2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#EAF6FF] group-hover:text-[#7DD3FC] transition-colors mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-[#9CC3E8] leading-relaxed mb-5 flex-1">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#030B1C] border border-[#123B66] text-[#9CC3E8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3.5 border-t border-[#123B66] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7DD3FC] hover:text-white cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-1.5 rounded bg-[#030B1C] border border-[#123B66] text-[#9CC3E8] hover:text-[#EAF6FF] hover:border-[#1D6FF2] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-1.5 rounded bg-[#030B1C] border border-[#123B66] text-[#9CC3E8] hover:text-[#EAF6FF] hover:border-[#1D6FF2] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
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
