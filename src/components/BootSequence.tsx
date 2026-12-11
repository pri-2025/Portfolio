import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../lib/useMediaQuery";

const bootLines = [
  { text: "pri-shell v2.4.0 — initializing", tone: "dim" as const },
  { text: "[ ok ] mount /dev/portfolio", tone: "ok" as const },
  { text: "[ ok ] load kernel 6.9.0-cyber", tone: "ok" as const },
  { text: "[ ok ] start display server :0", tone: "ok" as const },
  { text: "[ ok ] link github.com/pri-2025", tone: "ok" as const },
  { text: "$ whoami", tone: "cmd" as const },
  { text: "prisha_parikh :: b.tech ce '28", tone: "out" as const },
  { text: "$ cat roles.log", tone: "cmd" as const },
  { text: "co-head @ mozilla campus club ccew", tone: "out" as const },
  { text: "web dev architect @ mlsc ccew", tone: "out" as const },
  { text: "girlscript summer of code", tone: "out" as const },
  { text: "[ ok ] compile interface ............ done", tone: "ok" as const },
  { text: "session ready. welcome.", tone: "green" as const },
];

type Props = { onDone: () => void };

export default function BootSequence({ onDone }: Props) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [closing, setClosing] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setCount(bootLines.length);
    setClosing(true);
    window.setTimeout(onDone, reduced ? 100 : 520);
  };

  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(finish, 350);
      return () => window.clearTimeout(t);
    }

    const timer = window.setInterval(() => {
      setCount((c) => {
        if (c >= bootLines.length) return c;
        return c + 1;
      });
    }, 135);

    const hardStop = window.setTimeout(finish, 3200);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(hardStop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    if (count >= bootLines.length) {
      const t = window.setTimeout(finish, 480);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, reduced]);

  useEffect(() => {
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = Math.min(100, Math.round((count / bootLines.length) * 100));

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex flex-col bg-ink px-5 py-6 sm:px-10 sm:py-10"
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-dim">
        <span>boot sequence</span>
        <span className="text-neon">{progress}%</span>
      </div>

      <div className="relative mt-6 flex-1 overflow-hidden font-mono text-[12px] leading-relaxed sm:text-sm">
        {bootLines.slice(0, count).map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18 }}
            className={
              line.tone === "ok"
                ? "text-dim"
                : line.tone === "cmd"
                  ? "text-electric"
                  : line.tone === "green"
                    ? "text-neon text-glow-green"
                    : line.tone === "dim"
                      ? "text-dim/70"
                      : "text-body/90"
            }
          >
            {line.text}
          </motion.p>
        ))}
        {count < bootLines.length && <span className="caret" />}
      </div>

      <div className="relative mt-6">
        <div className="h-px w-full bg-line">
          <div
            className="h-px bg-neon shadow-[0_0_12px_2px_rgba(57,255,136,0.5)] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button
          type="button"
          onClick={finish}
          className="mt-4 font-mono text-[11px] uppercase tracking-widest text-dim transition-colors hover:text-neon"
        >
          press any key to skip
        </button>
      </div>
    </motion.div>
  );
}
