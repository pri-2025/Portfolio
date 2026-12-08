import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Code2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { profile } from "../data/profile";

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
      className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32 overflow-hidden border-b border-[#E7E2DA]"
    >
      {/* Subtle architectural dot background */}
      <div
        className="absolute inset-0 bg-editorial-grid opacity-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Role ribbon */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] text-[#5B21B6] text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{profile.roles.join("  |  ")}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[3.85rem] leading-[1.08] tracking-tight text-[#1C1917] font-medium">
              {profile.headline}
            </h1>

            <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#6D28D9]">
              {profile.supportingText}
            </p>

            <p className="mt-5 text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
              {profile.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#featured-projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6D28D9] text-white text-sm font-medium hover:bg-[#5B21B6] transition-colors shadow-sm"
              >
                View Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E7E2DA] text-[#1C1917] text-sm font-medium hover:border-[#6D28D9] hover:text-[#6D28D9] transition-colors"
              >
                Contact Me
              </a>

              <a
                href={profile.resume.available ? profile.resume.url : "#resume-placeholder"}
                download={profile.resume.available ? profile.resume.filename : undefined}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#F3EFEA] text-[#1C1917] text-sm font-medium hover:bg-[#EDE9FE] hover:text-[#5B21B6] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {resumeNotice && (
              <div
                role="status"
                className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#EDE9FE] border border-[#DDD6FE] text-xs sm:text-sm text-[#5B21B6]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Resume PDF placeholder: add{" "}
                  <code className="font-mono font-medium">
                    public/{profile.resume.filename}
                  </code>{" "}
                  and enable it in <code className="font-mono">profile.js</code>.
                </span>
              </div>
            )}

            {/* Social Links */}
            <div className="mt-8 pt-6 border-t border-[#E7E2DA] flex flex-wrap items-center gap-5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
                Connect
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2.5 rounded-full bg-white border border-[#E7E2DA] text-[#57534E] hover:text-[#6D28D9] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]/50 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2.5 rounded-full bg-white border border-[#E7E2DA] text-[#57534E] hover:text-[#6D28D9] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]/50 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profile.contact.email}`}
                  aria-label="Send email"
                  className="p-2.5 rounded-full bg-white border border-[#E7E2DA] text-[#57534E] hover:text-[#6D28D9] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]/50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                {profile.contact.leetcode && (
                  <a
                    href={profile.contact.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode profile"
                    className="p-2.5 rounded-full bg-white border border-[#E7E2DA] text-[#57534E] hover:text-[#6D28D9] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]/50 transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Creative Editorial Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Offset lavender geometric frame */}
              <div
                className="absolute -top-3 -right-3 w-full h-full rounded-2xl border border-[#DDD6FE] bg-[#EDE9FE]/45"
                aria-hidden="true"
              />

              {/* Main Editorial Specimen Card */}
              <div className="relative rounded-2xl bg-white border border-[#E7E2DA] p-6 sm:p-8 shadow-[0_8px_30px_rgba(28,25,23,0.05)]">
                {/* Top metadata bar */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E2DA]">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#78716C]">
                    Portfolio · Ed. 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6D28D9]">
                    <span className="w-2 h-2 rounded-full bg-[#6D28D9]" />
                    {profile.location}
                  </span>
                </div>

                {/* Geometric editorial emblem */}
                <div className="my-7 flex items-center justify-center">
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
                    <svg
                      viewBox="0 0 180 180"
                      className="w-full h-full"
                      aria-hidden="true"
                    >
                      <circle
                        cx="90"
                        cy="90"
                        r="82"
                        fill="none"
                        stroke="#E7E2DA"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r="62"
                        fill="#FAF8F5"
                        stroke="#DDD6FE"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="48"
                        y="48"
                        width="84"
                        height="84"
                        rx="12"
                        fill="none"
                        stroke="#A78BFA"
                        strokeWidth="1"
                        transform="rotate(15 90 90)"
                      />
                      <circle cx="90" cy="8" r="3" fill="#6D28D9" />
                      <circle cx="172" cy="90" r="2.5" fill="#A78BFA" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] tracking-tight">
                        {profile.initials}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#6D28D9] mt-1">
                        CE · AI/ML
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial index list */}
                <div className="space-y-3 pt-4 border-t border-[#E7E2DA]">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#78716C]">Institution</span>
                    <span className="font-medium text-[#1C1917] text-right">
                      Cummins College, Pune
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#78716C]">Discipline</span>
                    <span className="font-medium text-[#1C1917]">
                      Computer Engineering
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#78716C]">Focus</span>
                    <span className="font-medium text-[#6D28D9]">
                      AI/ML & Software
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
