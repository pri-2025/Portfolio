import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Terminal } from "lucide-react";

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
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl rounded-lg bg-[#13131A] border border-[#262635] shadow-2xl max-h-[88vh] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#0F0F15] border-b border-[#262635]">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C4B5FD] bg-[#7C3AED]/15 border border-[#7C3AED]/30 px-2.5 py-0.5 rounded mb-2">
                  <Terminal className="w-3 h-3" aria-hidden="true" />
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#F4F4F5]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-sm text-[#A1A1AA] mt-0.5">{project.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-1.5 rounded-md text-[#A1A1AA] hover:bg-[#1A1A24] hover:text-[#F4F4F5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
                {project.shortDescription}
              </p>

              {project.details && project.details.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#71717A] mb-2.5">
                    Implementation Notes
                  </h4>
                  <ul className="space-y-2">
                    {project.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA] leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#71717A] mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-[#0B0B0F] border border-[#262635] text-[#C4B5FD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#0F0F15] border-t border-[#262635] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1A1A24] border border-[#262635] text-[#F4F4F5] text-xs sm:text-sm font-medium hover:border-[#7C3AED] transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>Source</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#7C3AED] text-white text-xs sm:text-sm font-medium hover:bg-[#8B5CF6] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
              >
                ESC to close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
