import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { profile } from "../data";
import { SectionHead } from "./TerminalSection";
import GeoObject from "./GeoObject";

const now = [
  "Exploring AI/ML applications in financial technology",
  "Developing GhostWire, an AI-driven financial security project",
  "Built TrustLens AI, a privacy-first scam detection extension",
  "Web Development Architect, Microsoft Learn Student Chapter CCOEW",
  "Co-Head, Mozilla Campus Club CCOEW",
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="01"
          label="about"
          title="A student developer who likes to ship."
          subtitle="Curious about intelligent systems, financial technology and the problems worth solving."
        />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="border-l border-line-bright pl-5 sm:pl-6">
              <p className="text-lg leading-relaxed text-body sm:text-xl">
                {profile.about[0]}
              </p>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-dim sm:text-base">
              {profile.about.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                interests
              </span>
              {profile.focus.map((item) => (
                <span key={item} className="chip border-plasma/30 text-plasma">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                right now
              </p>
              <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {now.map((item, i) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-body/85">
                    <span
                      className={i % 2 === 0 ? "text-neon" : "text-electric"}
                      aria-hidden="true"
                    >
                      /
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-5"
          >
            <div className="panel rounded p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-electric" aria-hidden="true" />
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                  education
                </p>
              </div>

              <p className="mt-3 font-sans text-base font-semibold text-white">
                {profile.degree}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-dim">{profile.college}</p>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-dim">
                    cgpa
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm text-body">{profile.cgpa}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-dim">
                    dates
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm text-body">2024 – 2028</dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-dim">
                    relevant focus
                  </dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-body">
                    AI/ML, data science and software engineering
                  </dd>
                </div>
              </dl>
            </div>

            <div className="panel overflow-hidden rounded">
              <GeoObject shape="icosa" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
