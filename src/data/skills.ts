// Skill groups. No proficiency numbers: grouped tags only.

export type SkillGroup = {
  group: string;
  note: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "Programming Languages",
    note: "What I write day to day",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL"],
  },
  {
    group: "AI / Machine Learning",
    note: "Models, evaluation and the parts around them",
    items: [
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Generative AI",
      "Agentic AI",
      "Reinforcement Learning",
      "Adversarial ML",
      "Explainable AI",
    ],
  },
  {
    group: "Web Development",
    note: "Interfaces and browser extensions",
    items: ["React", "Vite", "HTML", "CSS", "Bootstrap", "Chrome Extensions (Manifest V3)"],
  },
  {
    group: "Backend & Databases",
    note: "APIs and the data behind them",
    items: ["FastAPI", "Java Spring Boot", "Firebase", "MongoDB", "MySQL"],
  },
  {
    group: "Developer Tools",
    note: "How the work ships",
    items: ["Git", "GitHub", "Docker", "Firebase Hosting", "Vercel"],
  },
  {
    group: "Core Computer Science",
    note: "From coursework and practice",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];
