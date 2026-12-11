// Journey milestones, oldest first. Only verified dates and facts.

export type MilestoneCategory =
  | "education"
  | "project"
  | "hackathon"
  | "leadership"
  | "scholarship"
  | "achievement";

export type TimelineItem = {
  year: string;
  period: string;
  title: string;
  org: string;
  category: MilestoneCategory;
  points: string[];
};

export const timeline: TimelineItem[] = [
  {
    year: "2024",
    period: "Sep 2024",
    title: "Started B.Tech Computer Engineering",
    org: "Cummins College of Engineering for Women, Pune",
    category: "education",
    points: ["CGPA 8.4/10. Coursework in AI/ML, databases, networks and software engineering."],
  },
  {
    year: "2024",
    period: "Nov 2024",
    title: "Microsoft Azure Fundamentals",
    org: "Certification",
    category: "achievement",
    points: ["Certified in cloud basics: services, pricing and governance."],
  },
  {
    year: "2024",
    period: "Nov 2024 – Oct 2025",
    title: "Event Management Team Member",
    org: "E-Cell, CCOEW",
    category: "leadership",
    points: ["Helped run flagship entrepreneurship events and anchored the FY 2025–26 orientation."],
  },
  {
    year: "2024",
    period: "2024 & 2025",
    title: "Qualys Scholarship",
    org: "Qualys",
    category: "scholarship",
    points: ["Selected in two consecutive years."],
  },
  {
    year: "2025",
    period: "May 2025",
    title: "Core Java",
    org: "Internshala",
    category: "achievement",
    points: ["Completed a Core Java certification."],
  },
  {
    year: "2025",
    period: "Aug 2025 – Present",
    title: "Co-Head",
    org: "Mozilla Campus Club, CCOEW",
    category: "leadership",
    points: [
      "Co-ran a frontend workshop at Hacktoberfest 2025 for 50+ students.",
      "Run coding sessions and help members make their first open-source contributions.",
    ],
  },
  {
    year: "2025",
    period: "Nov 2025 – Present",
    title: "Web Dev Architect",
    org: "Microsoft Learn Student Chapter, CCOEW",
    category: "leadership",
    points: ["Build the chapter's web platforms and internal tools, including the Anvay event site."],
  },
  {
    year: "2026",
    period: "2026",
    title: "Anvay: BlockCity",
    org: "MLSC flagship Web3 event",
    category: "project",
    points: ["Scored a 120+ participant event and survived 51K Firebase reads in under five minutes."],
  },
  {
    year: "2026",
    period: "2026",
    title: "TrustLens AI & GhostWire",
    org: "Independent builds",
    category: "project",
    points: ["Shipped a privacy-first scam checker, then started a fraud platform built for attackers."],
  },
  {
    year: "2026",
    period: "2026",
    title: "Meta PyTorch OpenEnv Hackathon",
    org: "Top 800 of ~31,000",
    category: "hackathon",
    points: ["Built an adversarial resume-screening RL environment."],
  },
  {
    year: "2026",
    period: "2026",
    title: "Dhairya '26 Parliamentary Debate",
    org: "Finalist",
    category: "achievement",
    points: ["Reached the final round."],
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
