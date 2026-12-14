// Roles and community work. Titles, dates and numbers from the resume.
// Two or three short points per role keeps this section readable.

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
    role: "Web Dev Architect",
    org: "Microsoft Learn Student Chapter, CCOEW",
    period: "Nov 2025 – Present",
    summary: "Build the chapter's websites and internal tools.",
    points: [
      "Built the Anvay: BlockCity scoring site for the flagship Web3 event, used by 150+ participants.",
      "Kept it online through 51K Firebase reads in five minutes by moving the database to MongoDB mid-event.",
    ],
    tags: ["React", "Firebase", "MongoDB"],
  },
  {
    role: "Co-Head",
    org: "Mozilla Campus Club, CCOEW",
    period: "Aug 2025 – Present",
    summary: "Run the club with the core team and teach web basics to new members.",
    points: [
      "Ran a two-day Hacktoberfest workshop for 250+ participants.",
      "Ran a month-long online Mini Hacktoberfest for college students.",
    ],
    tags: ["Community", "Frontend", "Open source"],
  },
  {
    role: "Event Management Team Member",
    org: "E-Cell, CCOEW",
    period: "Nov 2024 – Oct 2025",
    summary: "Helped organise entrepreneurship events on campus.",
    points: [
      "Ran flagship events from planning to the event day.",
      "Anchored the FY 2025–26 orientation for 250+ attendees.",
    ],
    tags: ["Events", "Public speaking"],
  },
];
