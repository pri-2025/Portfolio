export type Certification = {
  name: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  { name: "Machine Learning & Data Science", issuer: "Zero to Mastery Academy", date: "Completed" },
  { name: "Core Java", issuer: "Internshala", date: "May 2025" },
  { name: "Microsoft Azure Fundamentals", issuer: "Microsoft", date: "Nov 2024" },
];
