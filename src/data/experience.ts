// Roles and community work. Titles and dates from the resume.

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
    role: "Co-Head",
    org: "Mozilla Campus Club, CCOEW",
    period: "Aug 2025 – Present",
    summary: "Run the club with the core team and teach web basics to new members.",
    points: [
      "Co-ran a frontend workshop at Hacktoberfest 2025 for 50+ students.",
      "Plan coding sessions and help members make their first open-source contributions.",
      "Work with the team on event ideas, speakers and schedules.",
    ],
    tags: ["Community", "Frontend", "Open source"],
  },
  {
    role: "Web Dev Architect",
    org: "Microsoft Learn Student Chapter, CCOEW",
    period: "Nov 2025 – Present",
    summary: "Build and maintain the chapter's websites and internal tools.",
    points: [
      "Built the Anvay: BlockCity scoring platform for the MLSC Web3 event.",
      "Kept the platform online through 51K Firebase reads in under five minutes by moving the database to MongoDB mid-event.",
      "Maintain the chapter's public pages and event tooling.",
    ],
    tags: ["React", "Firebase", "MongoDB", "JWT"],
  },
  {
    role: "Event Management Team Member",
    org: "E-Cell, CCOEW",
    period: "Nov 2024 – Oct 2025",
    summary: "Helped organise entrepreneurship events on campus.",
    points: [
      "Supported flagship E-Cell events from planning to the event day.",
      "Anchored the FY 2025–26 orientation for 120+ attendees.",
    ],
    tags: ["Events", "Public speaking", "Teamwork"],
  },
];
