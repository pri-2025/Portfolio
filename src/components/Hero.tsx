import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Code2, Mail } from "lucide-react";
import { profile, stats } from "../data";
import Magnetic from "./Magnetic";
import { useMediaQuery, useReducedMotion } from "../lib/useMediaQuery";
import { scrollToId } from "../lib/scroll";

const ParticleField = lazy(() => import("./ParticleField"));

function useTyping(words: string[], enabled: boolean) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const word = words[index % words.length];
    let timer: number;

    if (!deleting && text === word) {
      timer = window.setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    } else {
      timer = window.setTimeout(
        () =>
          setText((prev) =>
            deleting ? word.slice(0, Math.max(0, prev.length - 1)) : word.slice(0, prev.length + 1)
          ),
        deleting ? 26 : 52
      );
    }

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, words, enabled]);

  return enabled ? text : words[0];
}

const nameChars = profile.name.split("");

export default function Hero() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const show3d = isDesktop && !reduced;
  const typed = useTyping(profile.roles, !reduced);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-24 sm:pt-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded border border-line bg-ink-card/80 px-3 py-1.5 font-mono text-[11px] text-dim"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
              </span>
              <span className="text-neon">available</span>
              <span className="text-line-bright">|</span>
              <span>b.tech ce &apos;28 · pune</span>
            </motion.div>

            <h1 className="whitespace-nowrap text-[clamp(2rem,4.7vw,4.15rem)] font-bold leading-[1.06] tracking-tight text-white">
              <span className="sr-only">{profile.name}</span>
              <span className="glitch" data-text={profile.name} aria-hidden="true">
                {nameChars.map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={{ opacity: 0, y: 32, rotateX: -40 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + i * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-electric sm:text-sm"
            >
              {profile.title}
              <span className="text-dim"> — {profile.tagline}</span>
            </motion.p>

            <div className="mt-5 flex h-6 items-center gap-2 font-mono text-sm text-body/90">
              <span className="text-neon">$</span>
              <span className="text-dim">role --current</span>
              <span>{typed}</span>
              <span className="caret" aria-hidden="true" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-dim sm:text-lg"
            >
              {profile.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToId("projects")}
                  className="btn-neon rounded px-5 py-2.5 font-mono text-xs tracking-wider"
                >
                  View Projects
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToId("contact")}
                  className="btn-ghost rounded px-5 py-2.5 font-mono text-xs tracking-wider"
                >
                  Contact Me
                </button>
              </Magnetic>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded px-3 py-2.5 font-mono text-xs tracking-wider text-dim transition-colors hover:text-body"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-dim">
                links
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1.5 font-mono text-[11px] text-dim transition-colors hover:border-neon/60 hover:text-neon"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" /> github
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1.5 font-mono text-[11px] text-dim transition-colors hover:border-electric/60 hover:text-electric"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> linkedin
                </a>
                <a
                  href={profile.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1.5 font-mono text-[11px] text-dim transition-colors hover:border-plasma/60 hover:text-plasma"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" /> leetcode
                </a>
                <a
                  href={`mailto:${profile.links.email}`}
                  aria-label="Email"
                  className="rounded border border-line p-1.5 text-dim transition-colors hover:border-neon/60 hover:text-neon"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Revolving 3D object on the right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="hidden lg:block"
          >
            <div className="panel corner-frame overflow-hidden rounded">
              <div className="relative aspect-square w-full bg-[radial-gradient(circle_at_50%_45%,rgba(29,111,242,0.10),transparent_62%)]">
                {show3d ? (
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center">
                        <div className="h-40 w-40 rotate-45 rounded-full border border-electric/25" />
                      </div>
                    }
                  >
                    <ParticleField />
                  </Suspense>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="h-40 w-40 rotate-45 rounded-full border border-electric/25" />
                  </div>
                )}
                <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neon/80">
                  render --live
                </span>
              </div>
              <p className="border-t border-line px-4 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                orbit --node · online
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ink-card/90 px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                {stat.label}
              </p>
              <p className="mt-1 font-mono text-sm text-body">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToId("about")}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-dim transition-colors hover:text-neon sm:flex"
      >
        scroll
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
