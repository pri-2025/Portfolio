import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const sequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function Konami() {
  const [open, setOpen] = useState(false);

  const columns = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: (i * 3.6 + Math.random() * 2) % 100,
        delay: Math.random() * 2.4,
        duration: 3.2 + Math.random() * 3.4,
        char: ["0", "1", "$", "#", "λ", "{", "}"][i % 7],
      })),
    []
  );

  useEffect(() => {
    let index = 0;

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === sequence[index]) {
        index += 1;
        if (index === sequence.length) {
          index = 0;
          setOpen(true);
          window.setTimeout(() => setOpen(false), 8000);
        }
      } else {
        index = key === sequence[0] ? 1 : 0;
      }

      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[135] flex items-center justify-center overflow-hidden bg-ink/95 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Easter egg"
        >
          <div className="pointer-events-none absolute inset-0 opacity-40">
            {columns.map((col, i) => (
              <span
                key={i}
                className="absolute top-[-10%] font-mono text-xs text-neon/70"
                style={{
                  left: `${col.left}%`,
                  animation: `fall ${col.duration}s linear ${col.delay}s infinite`,
                }}
              >
                {col.char}
              </span>
            ))}
          </div>

          <style>{`
            @keyframes fall {
              from { transform: translateY(-10vh); opacity: 0; }
              10% { opacity: 1; }
              to { transform: translateY(115vh); opacity: 0; }
            }
          `}</style>

          <motion.div
            initial={{ scale: 0.9, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative mx-5 max-w-md rounded border border-neon/50 bg-ink-card p-6 text-center shadow-[0_0_60px_-10px_rgba(57,255,136,0.5)]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-dim">
              konami code accepted
            </p>
            <h3 className="glitch mt-3 text-2xl font-bold text-neon text-glow-green" data-text="CHEAT MODE">
              CHEAT MODE
            </h3>
            <p className="mt-3 font-mono text-xs leading-relaxed text-body/80">
              +30 lives, +100 aura, unlimited side quests.
              <br />
              Now go read the terminal instead of poking around.
            </p>
            <p className="mt-5 font-mono text-[10px] text-dim">press esc or click to close</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
