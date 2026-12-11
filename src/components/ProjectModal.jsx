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
            className="relative z-10 w-full max-w-xl rounded-lg bg-[#071A35] border border-[#123B66] shadow-2xl max-h-[88vh] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#061528] border-b border-[#123B66]">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#7DD3FC] bg-[#1D6FF2]/15 border border-[#1D6FF2]/30 px-2.5 py-0.5 rounded mb-2">
                  <Terminal className="w-3 h-3" aria-hidden="true" />
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#EAF6FF]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-sm text-[#9CC3E8] mt-0.5">{project.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-1.5 rounded-md text-[#9CC3E8] hover:bg-[#0C2647] hover:text-[#EAF6FF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm sm:text-base text-[#D6E9FB] leading-relaxed">
                {project.shortDescription}
              </p>

              {project.details && project.details.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#6B93BE] mb-2.5">
                    Implementation Notes
                  </h4>
                  <ul className="space-y-2">
                    {project.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#9CC3E8] leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#6B93BE] mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-[#030B1C] border border-[#123B66] text-[#7DD3FC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#061528] border-t border-[#123B66] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0C2647] border border-[#123B66] text-[#EAF6FF] text-xs sm:text-sm font-medium hover:border-[#1D6FF2] transition-colors"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1D6FF2] text-white text-xs sm:text-sm font-medium hover:bg-[#38BDF8] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-[#9CC3E8] hover:text-[#EAF6FF] cursor-pointer"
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
