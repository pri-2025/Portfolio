export type Certification = {
  name: string;
  issuer: string;
  date: string;
  status: "Completed" | "In progress";
};

export const certifications: Certification[] = [
  {
    name: "Machine Learning & Data Science",
    issuer: "Zero to Mastery Academy",
    date: "Ongoing",
    status: "In progress",
  },
  { name: "Core Java", issuer: "Internshala", date: "May 2025", status: "Completed" },
  {
    name: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    date: "Nov 2024",
    status: "Completed",
  },
];
