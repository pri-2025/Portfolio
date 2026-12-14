import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { achievements, experience, profile, projects, skills } from "../data";
import { scrollToId } from "../lib/scroll";

type Line = { id: number; kind: "input" | "output" | "ok" | "error" | "dim"; text: string };

const commands = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "achievements",
  "contact",
  "resume",
  "clear",
  "whoami",
  "socials",
];

let lineId = 0;
const nextId = () => ++lineId;

const welcome: Line[] = [
  { id: nextId(), kind: "dim", text: "guest@prisha:~$ session opened" },
  { id: nextId(), kind: "ok", text: "type 'help' for the command list. ↑ history, tab completes." },
];

function runCommand(raw: string): { lines: Line[]; clear?: boolean } {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return {
        lines: [
          { id: nextId(), kind: "output", text: "available commands:" },
          { id: nextId(), kind: "dim", text: "  help          this list" },
          { id: nextId(), kind: "dim", text: "  about         who i am" },
          { id: nextId(), kind: "dim", text: "  projects      featured work and the archive" },
          { id: nextId(), kind: "dim", text: "  skills        tools by area" },
          { id: nextId(), kind: "dim", text: "  experience    roles and communities" },
          { id: nextId(), kind: "dim", text: "  achievements  ranks, scholarship, certifications" },
          { id: nextId(), kind: "dim", text: "  contact       email and profiles" },
          { id: nextId(), kind: "dim", text: "  resume    download resume.pdf" },
          { id: nextId(), kind: "dim", text: "  whoami    short profile" },
          { id: nextId(), kind: "dim", text: "  socials   profile links" },
          { id: nextId(), kind: "dim", text: "  clear     wipe the screen" },
        ],
      };

    case "about":
      return {
        lines: [
          { id: nextId(), kind: "output", text: `${profile.name} — ${profile.degree}` },
          { id: nextId(), kind: "output", text: profile.college },
          ...profile.about.map((p) => ({ id: nextId(), kind: "dim" as const, text: p })),
          { id: nextId(), kind: "ok", text: `focus: ${profile.focus.join(" · ")}` },
        ],
      };

    case "whoami":
      return {
        lines: [
          { id: nextId(), kind: "ok", text: `prisha_parikh :: ${profile.degree.toLowerCase()}` },
          { id: nextId(), kind: "dim", text: `${profile.location} · ${profile.tagline}` },
          { id: nextId(), kind: "dim", text: profile.roles.join(" | ") },
        ],
      };

    case "projects":
      return {
        lines: projects.flatMap((p) => [
          { id: nextId(), kind: "ok" as const, text: `${p.name} — ${p.subtitle}` },
          { id: nextId(), kind: "dim" as const, text: `  ${p.stack.join(", ")}${p.code ? ` · ${p.code}` : ""}` },
        ]),
      };

    case "experience":
      return {
        lines: experience.flatMap((role) => [
          { id: nextId(), kind: "ok" as const, text: `${role.role} — ${role.org}` },
          { id: nextId(), kind: "dim" as const, text: `  ${role.period}` },
        ]),
      };

    case "achievements":
      return {
        lines: [
          ...achievements.map((item) => ({
            id: nextId(),
            kind: "ok" as const,
            text: `${item.title} (${item.year})`,
          })),
          { id: nextId(), kind: "dim", text: "  type 'resume' to see the full PDF" },
        ],
      };

    case "skills":
      return {
        lines: skills.map((group) => ({
          id: nextId(),
          kind: "output" as const,
          text: `${group.group.padEnd(20)} ${group.items.join(", ")}`,
        })),
      };

    case "contact":
      return {
        lines: [
          { id: nextId(), kind: "ok", text: `email    ${profile.links.email}` },
          { id: nextId(), kind: "output", text: `github   ${profile.links.github}` },
          { id: nextId(), kind: "output", text: `linkedin ${profile.links.linkedin}` },
          { id: nextId(), kind: "output", text: `leetcode ${profile.links.leetcode}` },
        ],
      };

    case "socials":
      return {
        lines: [
          { id: nextId(), kind: "output", text: `github   ${profile.links.github}` },
          { id: nextId(), kind: "output", text: `linkedin ${profile.links.linkedin}` },
          { id: nextId(), kind: "output", text: `leetcode ${profile.links.leetcode}` },
        ],
      };

    case "resume": {
      const link = document.createElement("a");
      link.href = profile.resumeUrl;
      link.download = "Prisha_Parikh_Resume.pdf";
      link.click();
      return {
        lines: [{ id: nextId(), kind: "ok", text: "downloading resume.pdf ..." }],
      };
    }

    case "clear":
      return { lines: [], clear: true };

    case "":
      return { lines: [] };

    default:
      return {
        lines: [
          { id: nextId(), kind: "error", text: `command not found: ${cmd}` },
          { id: nextId(), kind: "dim", text: "run 'help' for the list." },
        ],
      };
  }
}

const kindClass: Record<Line["kind"], string> = {
  input: "text-neon",
  output: "text-body",
  ok: "text-neon",
  error: "text-red-400",
  dim: "text-dim",
};

export default function TerminalSection() {
  const [lines, setLines] = useState<Line[]>(welcome);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const result = runCommand(cmd);
    setHistory((h) => [...h, cmd]);
    setHistoryIndex(-1);

    if (result.clear) {
      setLines([]);
      return;
    }

    setLines((prev) => [
      ...prev,
      { id: nextId(), kind: "input", text: cmd },
      ...result.lines,
    ]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit(value);
    setValue("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const idx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(idx);
      setValue(history[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const idx = historyIndex + 1;
      if (idx >= history.length) {
        setHistoryIndex(-1);
        setValue("");
      } else {
        setHistoryIndex(idx);
        setValue(history[idx]);
      }
    } else if (e.key === "Tab") {
      const match = commands.find((c) => c.startsWith(value.trim().toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    }
  };

  const suggestion = commands.find(
    (c) => value.trim() && c.startsWith(value.trim().toLowerCase()) && c !== value.trim().toLowerCase()
  );

  return (
    <section id="terminal" className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          index="02"
          label="terminal"
          title="Ask the shell instead of scrolling."
          subtitle="A small interactive way to explore my work, interests and projects. The sections below work without it."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="panel corner-frame overflow-hidden rounded"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center justify-between border-b border-line bg-ink-soft px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="term-dot bg-[#ff5f57]" />
              <span className="term-dot bg-[#febc2e]" />
              <span className="term-dot bg-[#28c840]" />
              <span className="ml-2 font-mono text-[11px] text-dim">
                guest@prisha: ~/portfolio
              </span>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-dim sm:block">
              bash
            </span>
          </div>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-label="Terminal output"
            className="term-scroll h-[340px] space-y-1 overflow-y-auto px-4 py-4 font-mono text-[12px] leading-relaxed sm:h-[380px] sm:text-[13px]"
          >
            {lines.map((line) => (
              <p key={line.id} className={`whitespace-pre-wrap break-words ${kindClass[line.kind]}`}>
                {line.kind === "input" ? `guest@prisha:~$ ${line.text}` : line.text}
              </p>
            ))}

            {lines.length === 0 && (
              <p className="text-dim">screen cleared. type &apos;help&apos;.</p>
            )}
          </div>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-line bg-ink-soft px-4 py-3"
          >
            <span className="font-mono text-xs text-neon">guest@prisha:~$</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Terminal command input"
              placeholder={suggestion ? `tab → ${suggestion}` : "type a command"}
              className="min-w-0 flex-1 bg-transparent font-mono text-xs text-body placeholder:text-dim/60 focus:outline-none sm:text-sm"
            />
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-dim sm:block">
              enter ↵
            </span>
          </form>
        </motion.div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["help", "projects", "skills", "experience", "achievements", "contact"].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => submit(cmd)}
              className="chip"
            >
              {cmd}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollToId("projects")}
            className="chip border-electric/40 text-electric"
          >
            or view cards ↓
          </button>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  index,
  label,
  title,
  subtitle,
}: {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-12 sm:mb-14"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-dim">
        <span className="text-neon">{index}</span> // {label}
      </p>
      <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-white sm:text-[2rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-dim sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
