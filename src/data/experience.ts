// Roles and community work. Titles, dates and numbers from the resume.
// Leadership stays secondary to the AI/ML and FinTech work.

export type Experience = {
  role: string;
  org: string;
  period: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Web Development Architect",
    org: "Microsoft Learn Student Chapter, CCOEW",
    period: "Nov 2025 – Present",
    summary: "Contribute to the chapter's technical initiatives and its digital platforms.",
    points: [
      "Build and maintain event websites and internal tools.",
      "Worked on Anvay: BlockCity, the scoring platform for the flagship Web3 event.",
    ],
    tags: ["React", "Firebase", "MongoDB"],
  },
  {
    role: "Co-Head",
    org: "Mozilla Campus Club, CCOEW",
    period: "Aug 2025 – Present",
    summary: "Co-lead club initiatives and community activities.",
    points: [
      "Help organise technical workshops and open-source activities.",
      "Ran a two-day Hacktoberfest workshop for 250+ participants, and a month-long Mini Hacktoberfest.",
    ],
    tags: ["Community", "Open source", "Workshops"],
  },
  {
    role: "Event Management Team Member",
    org: "E-Cell, CCOEW",
    period: "Nov 2024 – Oct 2025",
    summary: "Contributed to planning and execution of entrepreneurship events.",
    points: [
      "Helped organise campus initiatives and flagship events.",
      "Anchored the FY 2025–26 orientation for 250+ attendees.",
    ],
    tags: ["Events", "Public speaking"],
  },
];
