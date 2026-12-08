import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Layers } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1917]/40 backdrop-blur-[2px]"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-6 sm:p-8 shadow-xl max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E7E2DA]">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6D28D9] bg-[#EDE9FE] px-2.5 py-0.5 rounded-full mb-2">
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-sm text-[#57534E] mt-1">{project.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-lg text-[#57534E] hover:bg-[#F3EFEA] hover:text-[#1C1917] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <p className="text-base text-[#1C1917] leading-relaxed">
                {project.shortDescription}
              </p>

              {project.details && project.details.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#78716C] mb-2.5">
                    Key Notes
                  </h4>
                  <ul className="space-y-2">
                    {project.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#57534E] leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#6D28D9] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#78716C] mb-2.5">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white border border-[#E7E2DA] text-[#1C1917]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E2DA] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1917] text-white text-xs sm:text-sm font-medium hover:bg-[#6D28D9] transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EFEA] text-[#78716C] text-xs sm:text-sm font-medium">
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>Repo link pending</span>
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6D28D9] text-white text-xs sm:text-sm font-medium hover:bg-[#5B21B6] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EFEA] text-[#78716C] text-xs sm:text-sm font-medium">
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Demo link pending</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
