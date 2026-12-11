import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Code2, Mail, Phone } from "lucide-react";
import { profile } from "../data";
import { SectionHead } from "./TerminalSection";

const channels = [
  { label: "email", value: profile.links.email, href: `mailto:${profile.links.email}`, icon: Mail },
  { label: "phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, icon: Phone },
  { label: "github", value: "github.com/pri-2025", href: profile.links.github, icon: Github },
  {
    label: "linkedin",
    value: "linkedin.com/in/prisha-b-parikh",
    href: profile.links.linkedin,
    icon: Linkedin,
  },
  { label: "leetcode", value: "leetcode.com/pbp_404", href: profile.links.leetcode, icon: Code2 },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 6000);
  };

  const field =
    "w-full bg-transparent font-mono text-sm text-body placeholder:text-dim/50 focus:outline-none";

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="08"
          label="contact"
          title="Let's build something."
          subtitle="Open to SWE and AI/ML internships, hackathon teams, and products that need a backend that holds. Email is the fastest route."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="panel corner-frame rounded"
          >
            <div className="flex items-center gap-2 border-b border-line bg-ink-soft px-4 py-2.5">
              <span className="term-dot bg-[#ff5f57]" />
              <span className="term-dot bg-[#febc2e]" />
              <span className="term-dot bg-[#28c840]" />
              <span className="ml-2 font-mono text-[11px] text-dim">mail --compose</span>
            </div>

            <form onSubmit={onSubmit} className="space-y-5 p-5 sm:p-6">
              <label className="block">
                <span className="font-mono text-[11px] text-dim">
                  <span className="text-neon">guest@prisha:~$</span> set name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="your name"
                  className={`${field} mt-1.5 border-b border-line pb-2 focus:border-neon/70`}
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] text-dim">
                  <span className="text-neon">guest@prisha:~$</span> set email
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@domain.com"
                  className={`${field} mt-1.5 border-b border-line pb-2 focus:border-neon/70`}
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] text-dim">
                  <span className="text-neon">guest@prisha:~$</span> write message
                </span>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="what do you want to build?"
                  className={`${field} mt-1.5 resize-y border-b border-line pb-2 focus:border-neon/70`}
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="btn-neon rounded px-5 py-2.5 font-mono text-xs uppercase tracking-wider"
                >
                  transmit --send
                </button>
                {sent && (
                  <span role="status" className="font-mono text-[11px] text-neon">
                    → opening mail client...
                  </span>
                )}
              </div>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-3"
          >
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="panel group flex items-center justify-between rounded p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded border border-line bg-ink text-neon transition-colors group-hover:border-neon/50">
                    <channel.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                      {channel.label}
                    </p>
                    <p className="text-sm text-body transition-colors group-hover:text-neon">
                      {channel.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-dim transition-colors group-hover:text-neon" aria-hidden="true" />
              </a>
            ))}

            <div className="rounded border border-dashed border-line p-4 font-mono text-[11px] leading-relaxed text-dim">
              <p className="text-neon">$ resume --download</p>
              <p className="mt-1">PDF is served from /resume.pdf on this site.</p>
              <a
                href={profile.resumeUrl}
                download
                className="mt-2 inline-block text-electric underline decoration-electric/40 underline-offset-4 hover:text-white"
              >
                grab resume.pdf ↗
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
