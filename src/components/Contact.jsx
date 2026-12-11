import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Phone,
  Code2,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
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
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title={profile.contact.headline}
          subtitle={profile.contact.subtext}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-3"
          >
            <a
              href={`mailto:${profile.contact.email}`}
              className="group flex items-center justify-between p-4 rounded-lg bg-[#071A35] border border-[#123B66] hover:border-[#1D6FF2] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-[#1D6FF2]/15 border border-[#1D6FF2]/30 text-[#7DD3FC] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6B93BE]">
                    Email
                  </span>
                  <span className="text-sm font-medium text-[#EAF6FF] group-hover:text-[#7DD3FC] transition-colors">
                    {profile.contact.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-lg bg-[#071A35] border border-[#123B66] hover:border-[#1D6FF2] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-[#1D6FF2]/15 border border-[#1D6FF2]/30 text-[#7DD3FC] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6B93BE]">
                    GitHub
                  </span>
                  <span className="text-sm font-medium text-[#EAF6FF] group-hover:text-[#7DD3FC] transition-colors">
                    {profile.contact.githubHandle}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-lg bg-[#071A35] border border-[#123B66] hover:border-[#1D6FF2] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-[#1D6FF2]/15 border border-[#1D6FF2]/30 text-[#7DD3FC] flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6B93BE]">
                    LinkedIn
                  </span>
                  <span className="text-sm font-medium text-[#EAF6FF] group-hover:text-[#7DD3FC] transition-colors">
                    {profile.contact.linkedinHandle}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                aria-hidden="true"
              />
            </a>

            {profile.contact.leetcode && (
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-lg bg-[#071A35] border border-[#123B66] hover:border-[#1D6FF2] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-[#1D6FF2]/15 border border-[#1D6FF2]/30 text-[#7DD3FC] flex items-center justify-center shrink-0">
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6B93BE]">
                      LeetCode
                    </span>
                    <span className="text-sm font-medium text-[#EAF6FF] group-hover:text-[#7DD3FC] transition-colors">
                      {profile.contact.leetcodeHandle}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                  aria-hidden="true"
                />
              </a>
            )}

            {profile.contact.phone && (
              <a
                href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                className="group flex items-center justify-between p-4 rounded-lg bg-[#071A35] border border-[#123B66] hover:border-[#1D6FF2] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-[#1D6FF2]/15 border border-[#1D6FF2]/30 text-[#7DD3FC] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6B93BE]">
                      Phone
                    </span>
                    <span className="text-sm font-medium text-[#EAF6FF] group-hover:text-[#7DD3FC] transition-colors">
                      {profile.contact.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#6B93BE] group-hover:text-[#7DD3FC] transition-colors"
                  aria-hidden="true"
                />
              </a>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-lg bg-[#071A35] border border-[#123B66] p-6 sm:p-7 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9CC3E8] mb-2"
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
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#030B1C] border border-[#123B66] text-sm text-[#EAF6FF] placeholder:text-[#6B93BE] focus:border-[#1D6FF2] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9CC3E8] mb-2"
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
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#030B1C] border border-[#123B66] text-sm text-[#EAF6FF] placeholder:text-[#6B93BE] focus:border-[#1D6FF2] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9CC3E8] mb-2"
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
                  placeholder="Tell me about your idea, project, or internship opportunity..."
                  className="w-full px-3.5 py-3 rounded-md bg-[#030B1C] border border-[#123B66] text-sm text-[#EAF6FF] placeholder:text-[#6B93BE] focus:border-[#1D6FF2] transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1D6FF2] text-white text-sm font-medium hover:bg-[#38BDF8] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7DD3FC]"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Opening email client...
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
