import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Code2,
  GitBranch,
  CheckCircle2,
} from "lucide-react";
import { profile } from "../data/profile";

const codeLines = [
  { num: 1, content: <><span className="text-[#8ADFFF]">const</span> <span className="text-[#F7FBFF]">developer</span> <span className="text-[#8DB6DD]">=</span> <span className="text-[#C0DDF8]">{"{"}</span></> },
  { num: 2, content: <>{"  "}<span className="text-[#C0DDF8]">name:</span> <span className="text-[#74B8FF]">"Prisha Parikh"</span>,</> },
  { num: 3, content: <>{"  "}<span className="text-[#C0DDF8]">institution:</span> <span className="text-[#74B8FF]">"Cummins College, Pune"</span>,</> },
  { num: 4, content: <>{"  "}<span className="text-[#C0DDF8]">focus:</span> [<span className="text-[#8ADFFF]">"AIML"</span>, <span className="text-[#8ADFFF]">"Fintech"</span>, <span className="text-[#8ADFFF]">"Cybersecurity"</span>],</> },
  { num: 5, content: <>{"  "}<span className="text-[#C0DDF8]">stack:</span> [<span className="text-[#8ADFFF]">"Java"</span>],</> },
  { num: 6, content: <><span className="text-[#C0DDF8]">{"}"}</span>;</> },
];

export default function Hero() {
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleResumeClick = (e) => {
    if (!profile.resume.available) {
      e.preventDefault();
      setResumeNotice(true);
      setTimeout(() => setResumeNotice(false), 4500);
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32 overflow-hidden border-b border-[#235C9E]"
    >
      {/* Subtle top-right radial ambient glow (restrained) */}
      <div
        className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#2079F0]/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Developer Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#102F5E] border border-[#235C9E] text-xs font-mono text-[#C0DDF8] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#4CC9FF]" />
              <span>B.Tech CE &apos;28 · {profile.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F7FBFF] leading-[1.08]">
              {profile.headline}
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-[#8ADFFF]">
              {profile.supportingText}
            </p>

            <p className="mt-5 text-base sm:text-lg text-[#C0DDF8] leading-relaxed max-w-xl">
              {profile.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#featured-projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#2079F0] text-white text-sm font-medium hover:bg-[#4CC9FF] transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#102F5E] border border-[#235C9E] text-[#F7FBFF] text-sm font-medium hover:border-[#2079F0] hover:text-[#8ADFFF] transition-colors"
              >
                Contact Me
              </a>

              <a
                href={profile.resume.available ? profile.resume.url : "#resume-placeholder"}
                download={profile.resume.available ? profile.resume.filename : undefined}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#102F5E] border border-[#235C9E] text-[#C0DDF8] text-sm font-medium hover:text-[#F7FBFF] hover:border-[#2C6FB5] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {resumeNotice && (
              <div
                role="status"
                className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#102F5E] border border-[#2079F0]/40 text-xs sm:text-sm text-[#8ADFFF]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Add <code className="font-mono">public/{profile.resume.filename}</code> and set{" "}
                  <code className="font-mono">resume.available: true</code> in{" "}
                  <code className="font-mono">profile.js</code>.
                </span>
              </div>
            )}

            {/* Developer Links */}
            <div className="mt-8 pt-6 border-t border-[#235C9E] flex flex-wrap items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#8DB6DD]">
                Profiles
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#102F5E] border border-[#235C9E] text-xs font-mono text-[#C0DDF8] hover:text-[#F7FBFF] hover:border-[#2079F0] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#102F5E] border border-[#235C9E] text-xs font-mono text-[#C0DDF8] hover:text-[#F7FBFF] hover:border-[#2079F0] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#102F5E] border border-[#235C9E] text-xs font-mono text-[#C0DDF8] hover:text-[#F7FBFF] hover:border-[#2079F0] transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={`mailto:${profile.contact.email}`}
                  aria-label="Send email"
                  className="p-1.5 rounded-md bg-[#102F5E] border border-[#235C9E] text-[#C0DDF8] hover:text-[#F7FBFF] hover:border-[#2079F0] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Code Editor Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-lg bg-[#102F5E]/90 backdrop-blur-sm border border-[#235C9E] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              {/* Editor Top Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B254C] border-b border-[#235C9E]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2C6FB5]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2C6FB5]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2C6FB5]" />
                  <span className="ml-2 font-mono text-xs text-[#C0DDF8]">
                    developer.config.ts
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#8ADFFF]">
                  <GitBranch className="w-3 h-3" aria-hidden="true" />
                  <span>main</span>
                </div>
              </div>

              {/* Code Body */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                {codeLines.map((line) => (
                  <div key={line.num} className="flex">
                    <span className="w-7 shrink-0 select-none text-[#3E82C7] text-right pr-3">
                      {line.num}
                    </span>
                    <pre className="whitespace-pre text-[#F7FBFF]">{line.content}</pre>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
