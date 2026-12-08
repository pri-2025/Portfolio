import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Github, ShieldCheck, Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ProjectModal from "./ProjectModal";
import { featuredProjects } from "../data/projects";

function ProjectDashboardPreview({ project }) {
  const isTrustLens = project.id === "trustlens-ai";

  return (
    <div className="relative w-full h-full bg-[#0B0B0F] bg-dev-dots p-5 sm:p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between pb-3 border-b border-[#262635]">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
          {isTrustLens ? (
            <ShieldCheck className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
          ) : (
            <Cpu className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
          )}
          <span>{isTrustLens ? "hybrid-inference-pipeline" : "adversarial-fraud-engine"}</span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#7C3AED]/15 text-[#C4B5FD] border border-[#7C3AED]/30">
          {project.accentTag}
        </span>
      </div>

      {/* Architecture Preview Visual */}
      {isTrustLens ? (
        <div className="my-auto py-3 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#13131A] border border-[#262635]">
            <span className="text-[#A1A1AA]">Tier 1 · Deterministic Rules</span>
            <span className="text-[#C4B5FD]">100% precision</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#13131A] border border-[#262635]">
            <span className="text-[#A1A1AA]">Tier 2 · On-Device Gemini Nano</span>
            <span className="text-[#8B5CF6]">PII Redacted</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#13131A] border border-[#262635]">
            <span className="text-[#A1A1AA]">Tier 3 · Consent-Gated Cloud</span>
            <span className="text-[#71717A]">Firebase AI Logic</span>
          </div>
        </div>
      ) : (
        <div className="my-auto py-3 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#13131A] border border-[#262635]">
            <span className="text-[#A1A1AA]">Model · Anomaly & Fraud Detection</span>
            <span className="text-[#C4B5FD]">PyTorch + XGBoost</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#13131A] border border-[#262635]">
            <span className="text-[#A1A1AA]">Defense · Adversarial Testing & XAI</span>
            <span className="text-[#8B5CF6]">Robustness</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#13131A] border border-[#262635]">
            <span className="text-[#A1A1AA]">Audit · Tamper-Evident Ledger</span>
            <span className="text-[#71717A]">FastAPI · Spring Boot</span>
          </div>
        </div>
      )}

      {/* Bottom Repo Slug */}
      <div className="pt-2 flex items-center justify-between font-mono text-[11px] text-[#71717A]">
        <span>pri-2025/{project.id}</span>
        <span className="text-[#C4B5FD]">active</span>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="featured-projects"
      className="py-20 sm:py-24 border-b border-[#262635]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Selected engineering builds."
          subtitle="Flagship systems combining applied AI, privacy-first architecture, and security."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col rounded-lg bg-[#13131A] border border-[#262635] overflow-hidden hover:border-[#7C3AED]/70 transition-colors"
            >
              {/* Large Project Preview */}
              <div className="relative h-56 sm:h-64 border-b border-[#262635] overflow-hidden">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <ProjectDashboardPreview project={project} />
                )}
              </div>

              {/* Card Content */}
              <div className="flex-1 flex flex-col p-6">
                <div className="mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F4F4F5] group-hover:text-[#C4B5FD] transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="font-mono text-xs text-[#8B5CF6] mt-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">
                  {project.shortDescription}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#0B0B0F] border border-[#262635] text-[#C4B5FD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#262635] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-[#C4B5FD] text-xs font-medium hover:bg-[#7C3AED] hover:text-white transition-colors cursor-pointer"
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
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B0B0F] border border-[#262635] text-xs font-mono text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[#7C3AED] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#7C3AED] text-white text-xs font-mono hover:bg-[#8B5CF6] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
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
