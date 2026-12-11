import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Github, ShieldCheck, Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ProjectModal from "./ProjectModal";
import { featuredProjects } from "../data/projects";

function ProjectDashboardPreview({ project }) {
  const isTrustLens = project.id === "trustlens-ai";

  return (
    <div className="relative w-full h-full bg-[#0A1F45] bg-dev-dots p-5 sm:p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between pb-3 border-b border-[#235C9E]">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#C0DDF8]">
          {isTrustLens ? (
            <ShieldCheck className="w-3.5 h-3.5 text-[#4CC9FF]" aria-hidden="true" />
          ) : (
            <Cpu className="w-3.5 h-3.5 text-[#4CC9FF]" aria-hidden="true" />
          )}
          <span>{isTrustLens ? "hybrid-inference-pipeline" : "adversarial-fraud-engine"}</span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#2079F0]/15 text-[#8ADFFF] border border-[#2079F0]/30">
          {project.accentTag}
        </span>
      </div>

      {/* Architecture Preview Visual */}
      {isTrustLens ? (
        <div className="my-auto py-3 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#102F5E] border border-[#235C9E]">
            <span className="text-[#C0DDF8]">Tier 1 · Deterministic Rules</span>
            <span className="text-[#8ADFFF]">100% precision</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#102F5E] border border-[#235C9E]">
            <span className="text-[#C0DDF8]">Tier 2 · On-Device Gemini Nano</span>
            <span className="text-[#4CC9FF]">PII Redacted</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#102F5E] border border-[#235C9E]">
            <span className="text-[#C0DDF8]">Tier 3 · Consent-Gated Cloud</span>
            <span className="text-[#8DB6DD]">Firebase AI Logic</span>
          </div>
        </div>
      ) : (
        <div className="my-auto py-3 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#102F5E] border border-[#235C9E]">
            <span className="text-[#C0DDF8]">Model · Anomaly & Fraud Detection</span>
            <span className="text-[#8ADFFF]">PyTorch + XGBoost</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#102F5E] border border-[#235C9E]">
            <span className="text-[#C0DDF8]">Defense · Adversarial Testing & XAI</span>
            <span className="text-[#4CC9FF]">Robustness</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#102F5E] border border-[#235C9E]">
            <span className="text-[#C0DDF8]">Audit · Tamper-Evident Ledger</span>
            <span className="text-[#8DB6DD]">FastAPI · Spring Boot</span>
          </div>
        </div>
      )}

      {/* Bottom Repo Slug */}
      <div className="pt-2 flex items-center justify-between font-mono text-[11px] text-[#8DB6DD]">
        <span>pri-2025/{project.id}</span>
        <span className="text-[#8ADFFF]">active</span>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="featured-projects"
      className="py-20 sm:py-24 border-b border-[#235C9E]"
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
              className="group flex flex-col rounded-lg bg-[#102F5E] border border-[#235C9E] overflow-hidden hover:border-[#2079F0]/70 transition-colors"
            >
              {/* Large Project Preview */}
              <div className="relative h-56 sm:h-64 border-b border-[#235C9E] overflow-hidden">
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
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F7FBFF] group-hover:text-[#8ADFFF] transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="font-mono text-xs text-[#4CC9FF] mt-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm text-[#C0DDF8] leading-relaxed mb-5">
                  {project.shortDescription}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#0A1F45] border border-[#235C9E] text-[#8ADFFF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#235C9E] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#2079F0]/15 border border-[#2079F0]/30 text-[#8ADFFF] text-xs font-medium hover:bg-[#2079F0] hover:text-white transition-colors cursor-pointer"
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A1F45] border border-[#235C9E] text-xs font-mono text-[#C0DDF8] hover:text-[#F7FBFF] hover:border-[#2079F0] transition-colors"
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
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#2079F0] text-white text-xs font-mono hover:bg-[#4CC9FF] transition-colors"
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
