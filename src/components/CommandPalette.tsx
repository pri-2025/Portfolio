import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { paletteActions, profile } from "../data";
import { getLenis, scrollToId } from "../lib/scroll";

type Props = { open: boolean; onClose: () => void };

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return paletteActions;
    return paletteActions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      getLenis()?.stop();
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      getLenis()?.start();
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const run = (id: string) => {
    onClose();
    if (id === "resume") {
      const link = document.createElement("a");
      link.href = profile.resumeUrl;
      link.download = "Prisha_Parikh_Resume.pdf";
      link.click();
      return;
    }
    if (id === "github-profile") {
      window.open(profile.links.github, "_blank", "noopener");
      return;
    }
    if (id === "linkedin-profile") {
      window.open(profile.links.linkedin, "_blank", "noopener");
      return;
    }
    if (id === "leetcode-profile") {
      window.open(profile.links.leetcode, "_blank", "noopener");
      return;
    }
    window.setTimeout(() => scrollToId(id), 80);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      run(filtered[active].id);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[130] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg overflow-hidden rounded border border-line-bright bg-ink-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 text-dim" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="jump to a section or open a link..."
                aria-label="Search commands"
                className="w-full bg-transparent font-mono text-sm text-body placeholder:text-dim/60 focus:outline-none"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-dim">
                esc
              </kbd>
            </div>

            <ul className="max-h-72 overflow-y-auto p-2">
              {filtered.map((action, i) => (
                <li key={action.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => run(action.id)}
                    className={`flex w-full items-center justify-between rounded px-3 py-2.5 text-left font-mono text-xs transition-colors ${
                      i === active ? "bg-neon/10 text-neon" : "text-body hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{action.label}</span>
                    <span className="flex items-center gap-2 text-[10px] text-dim">
                      {action.hint}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}

              {!filtered.length && (
                <li className="px-3 py-6 text-center font-mono text-xs text-dim">
                  no match for &quot;{query}&quot;
                </li>
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10px] text-dim">
              <span>↑ ↓ navigate · ↵ open</span>
              <span>⌘K / ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
