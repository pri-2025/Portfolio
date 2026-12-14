// Verified awards and recognitions only.

export type Achievement = {
  title: string;
  detail: string;
  year: string;
  kind: "rank" | "scholarship" | "finalist";
};

export const achievements: Achievement[] = [
  {
    title: "Meta PyTorch OpenEnv Hackathon",
    detail: "Top 800 of roughly 31,000 participants, with an adversarial resume-screening environment.",
    year: "2026",
    kind: "rank",
  },
  // QUALYS: hidden for now on request. Restore this entry when asked.
  // {
  //   title: "Qualys Scholarship",
  //   detail: "Selected as a scholarship recipient in two consecutive years.",
  //   year: "2024 & 2025",
  //   kind: "scholarship",
  // },
  {
    title: "Dhairya '26 Parliamentary Debate",
    detail: "Semi-finalist, with the highest-scoring team going into the semis.",
    year: "Mar 2026",
    kind: "finalist",
  },
];
