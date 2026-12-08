import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Code2, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title={profile.contact.headline}
          subtitle={profile.contact.subtext}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`mailto:${profile.contact.email}`}
              className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-[#E7E2DA] hover:border-[#DDD6FE] hover:shadow-[0_6px_20px_rgba(109,40,217,0.06)] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                    Email
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#1C1917] group-hover:text-[#6D28D9] transition-colors">
                    {profile.contact.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#78716C] group-hover:text-[#6D28D9] transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-[#E7E2DA] hover:border-[#DDD6FE] hover:shadow-[0_6px_20px_rgba(109,40,217,0.06)] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                    LinkedIn
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#1C1917] group-hover:text-[#6D28D9] transition-colors">
                    Connect on LinkedIn
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#78716C] group-hover:text-[#6D28D9] transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-[#E7E2DA] hover:border-[#DDD6FE] hover:shadow-[0_6px_20px_rgba(109,40,217,0.06)] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                    GitHub
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#1C1917] group-hover:text-[#6D28D9] transition-colors">
                    github.com/pri-2025
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#78716C] group-hover:text-[#6D28D9] transition-colors"
                aria-hidden="true"
              />
            </a>

            {profile.contact.leetcode && (
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-[#E7E2DA] hover:border-[#DDD6FE] hover:shadow-[0_6px_20px_rgba(109,40,217,0.06)] transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                      LeetCode
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1C1917] group-hover:text-[#6D28D9] transition-colors">
                      leetcode.com/pbp_404
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#78716C] group-hover:text-[#6D28D9] transition-colors"
                  aria-hidden="true"
                />
              </a>
            )}

            {profile.contact.phone && (
              <a
                href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-[#E7E2DA] hover:border-[#DDD6FE] hover:shadow-[0_6px_20px_rgba(109,40,217,0.06)] transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                      Phone
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1C1917] group-hover:text-[#6D28D9] transition-colors">
                      {profile.contact.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#78716C] group-hover:text-[#6D28D9] transition-colors"
                  aria-hidden="true"
                />
              </a>
            )}

            {profile.contact.isPlaceholderContact && (
              <p className="text-xs text-[#78716C] font-mono pt-1">
                * Placeholder contact links — update in{" "}
                <span className="text-[#6D28D9]">src/data/profile.js</span>.
              </p>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-[#E7E2DA] p-6 sm:p-8 shadow-[0_4px_20px_rgba(28,25,23,0.03)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-sm text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#6D28D9] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-sm text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#6D28D9] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, project, or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-sm text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#6D28D9] focus:bg-white transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6D28D9] text-white text-sm font-medium hover:bg-[#5B21B6] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#5B21B6]"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Opening your email client...
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
