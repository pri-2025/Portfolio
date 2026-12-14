import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Code2, Mail } from "lucide-react";
import { profile } from "../data";
import { SectionHead } from "./TerminalSection";

const channels = [
  { label: "email", value: profile.links.email, href: `mailto:${profile.links.email}`, icon: Mail },
  { label: "github", value: "github.com/pri-2025", href: profile.links.github, icon: Github },
  {
    label: "linkedin",
    value: "linkedin.com/in/prisha-b-parikh",
    href: profile.links.linkedin,
    icon: Linkedin,
  },
  { label: "leetcode", value: "leetcode.com/pbp_404", href: profile.links.leetcode, icon: Code2 },
];

type Status = "idle" | "sent" | "invalid";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (status !== "idle") setStatus("idle");
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim());
    if (!form.name.trim() || !form.message.trim() || !emailOk) {
      setStatus("invalid");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  const field =
    "w-full bg-transparent font-mono text-sm text-body placeholder:text-dim/60 focus:outline-none";

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="08"
          label="contact"
          title="Let's build something meaningful."
          subtitle="Interested in AI/ML, FinTech, intelligent systems or solving an interesting problem? I'd love to connect."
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

            <form onSubmit={onSubmit} noValidate className="space-y-5 p-5 sm:p-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-body">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="your name"
                  aria-describedby="contact-hint"
                  className={`${field} mt-1.5 border-b border-line pb-2 focus:border-neon/70`}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-body">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@domain.com"
                  className={`${field} mt-1.5 border-b border-line pb-2 focus:border-neon/70`}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-body">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="what do you want to build?"
                  className={`${field} mt-1.5 resize-y border-b border-line pb-2 focus:border-neon/70`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="btn-neon rounded px-5 py-2.5 font-mono text-xs uppercase tracking-wider"
                >
                  transmit --send
                </button>
                <span id="contact-hint" className="font-mono text-[10px] text-dim">
                  opens your mail app
                </span>
              </div>

              {status === "invalid" && (
                <p role="alert" className="font-mono text-[11px] leading-relaxed text-red-400">
                  → add your name, a valid email address and a message.
                </p>
              )}
              {status === "sent" && (
                <p role="status" className="font-mono text-[11px] leading-relaxed text-neon">
                  → your mail app should open with the message ready. If it does not, write to{" "}
                  {profile.links.email}.
                </p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-3"
          >
            {channels.map((channel, index) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`panel group flex items-center justify-between rounded p-4 ${
                  index === 0 ? "border-neon/40" : ""
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded border border-line bg-ink transition-colors group-hover:border-neon/50 ${
                      index === 0 ? "text-neon" : "text-electric"
                    }`}
                  >
                    <channel.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        index === 0 ? "text-neon" : "text-dim"
                      }`}
                    >
                      {channel.label}
                      {index === 0 && " · fastest"}
                    </p>
                    <p
                      className={`truncate transition-colors group-hover:text-neon ${
                        index === 0 ? "text-sm font-medium text-body sm:text-base" : "text-sm text-body"
                      }`}
                    >
                      {channel.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-dim transition-colors group-hover:text-neon"
                  aria-hidden="true"
                />
              </a>
            ))}

            <a
              href={profile.resumeUrl}
              download
              className="panel group flex items-center justify-between rounded p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded border border-line bg-ink text-plasma">
                  <Download className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-dim">resume</p>
                  <p className="text-sm text-body transition-colors group-hover:text-neon">
                    resume.pdf
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-dim transition-colors group-hover:text-neon"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
