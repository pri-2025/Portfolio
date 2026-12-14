import { profile, stats } from "./profile";
import { featuredProjects, projects } from "./projects";
import { timelineYears, phaseMeta, phaseOrder, categoryLabel } from "./timeline";
import { skills } from "./skills";
import { experience } from "./experience";
import { achievements } from "./achievements";
import { certifications } from "./certifications";

export type { Project, ProjectCategory } from "./projects";
export type {
  TimelineItem,
  TimelineYear,
  PhaseKind,
  MilestoneCategory,
} from "./timeline";
export type { SkillGroup } from "./skills";
export type { Experience } from "./experience";
export type { Achievement } from "./achievements";
export type { Certification } from "./certifications";

export const navSections = [
  { id: "about", label: "about", hint: "whoami", inNav: true },
  { id: "terminal", label: "terminal", hint: "try help", inNav: false },
  { id: "projects", label: "projects", hint: "ls ./work", inNav: true },
  { id: "journey", label: "journey", hint: "git log", inNav: false },
  { id: "experience", label: "experience", hint: "roles & clubs", inNav: true },
  { id: "skills", label: "skills", hint: "stack --list", inNav: true },
  { id: "achievements", label: "achievements", hint: "awards", inNav: true },
  { id: "contact", label: "contact", hint: "mail", inNav: true },
];

export const paletteActions = [
  { id: "resume", label: "Download resume", hint: "resume.pdf" },
  ...navSections.map((s) => ({ id: s.id, label: `Go to ${s.label}`, hint: s.hint })),
  { id: "github-profile", label: "Open GitHub profile", hint: "github.com/pri-2025" },
  { id: "linkedin-profile", label: "Open LinkedIn profile", hint: "linkedin.com/in/prisha-b-parikh" },
  { id: "leetcode-profile", label: "Open LeetCode profile", hint: "leetcode.com/pbp_404" },
];

export {
  profile,
  stats,
  projects,
  featuredProjects,
  timelineYears,
  phaseMeta,
  phaseOrder,
  categoryLabel,
  skills,
  experience,
  achievements,
  certifications,
};
