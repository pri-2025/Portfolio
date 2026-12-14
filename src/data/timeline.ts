// Journey milestones, newest first. Dates and facts from the resume.
// Each entry is one short line. Add the newest milestone at the top.

export type MilestoneCategory =
  | "education"
  | "project"
  | "hackathon"
  | "leadership"
  | "scholarship"
  | "achievement";

export type TimelineItem = {
  year: string;
  period?: string;
  title: string;
  category: MilestoneCategory;
  detail: string;
};

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    period: "Dec 2026 – now",
    title: "GhostWire",
    category: "project",
    detail:
      "Citi Hackathon. A fraud platform with anomaly detection, adversarial tests and scores it can explain.",
  },
  {
    year: "2026",
    period: "Nov 2026 – Dec 2026",
    title: "TrustLens AI",
    category: "project",
    detail:
      "A Chrome extension that checks scam messages on the device, and asks before anything leaves the browser.",
  },
  {
    year: "2026",
    period: "May 2026 – Jun 2026",
    title: "End-to-End ML Projects",
    category: "project",
    detail:
      "Three bootcamp builds: heart disease classification, bulldozer prices and dog breeds.",
  },
  {
    year: "2026",
    period: "Feb 2026 – Apr 2026",
    title: "Meta PyTorch OpenEnv Hackathon",
    category: "hackathon",
    detail:
      "Top 800 of roughly 31,000. An adversarial resume-screening environment, fine-tuned on Qwen2.5.",
  },
  {
    year: "2026",
    period: "Feb 2026 – Mar 2026",
    title: "Anvay: BlockCity",
    category: "project",
    detail:
      "MLSC's Web3 event site. Scored for 150+ participants, and moved to MongoDB mid-event when 51K reads hit in five minutes.",
  },
  {
    year: "2026",
    title: "Dhairya '26 Parliamentary Debate",
    category: "achievement",
    detail: "Semi-finalist, with the highest-scoring team going into the semis.",
  },
  {
    year: "2025",
    period: "Nov 2025 – now",
    title: "Web Dev Architect, MLSC CCOEW",
    category: "leadership",
    detail: "Build the chapter's event sites and internal tools.",
  },
  {
    year: "2025",
    period: "Aug 2025 – now",
    title: "Co-Head, Mozilla Campus Club CCOEW",
    category: "leadership",
    detail:
      "Ran a two-day Hacktoberfest workshop for 250+ participants, and a month-long online Mini Hacktoberfest.",
  },
  {
    year: "2024",
    period: "Nov 2024 – Oct 2025",
    title: "Event Management Team, E-Cell CCOEW",
    category: "leadership",
    detail: "Helped run flagship events and anchored the FY 2025–26 orientation for 250+ attendees.",
  },
  {
    year: "2024",
    period: "2024 & 2025",
    title: "Qualys Scholarship",
    category: "scholarship",
    detail: "Selected in two consecutive years.",
  },
  {
    year: "2024",
    period: "Sep 2024",
    title: "B.Tech Computer Engineering, Cummins College",
    category: "education",
    detail: "CGPA 8.4 / 10. Coursework in AI/ML, databases and software engineering.",
  },
];

export const categoryLabel: Record<MilestoneCategory, string> = {
  education: "Education",
  project: "Project",
  hackathon: "Hackathon",
  leadership: "Leadership",
  scholarship: "Scholarship",
  achievement: "Achievement",
};
