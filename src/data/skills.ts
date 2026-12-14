// Skill groups. No proficiency numbers: grouped tags only.
// AI/ML and FinTech come first. Web work is supporting, not the identity.

export type SkillGroup = {
  group: string;
  note: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "AI / Machine Learning",
    note: "Models, training and the parts around them",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Generative AI",
      "Agentic AI",
      "Reinforcement Learning",
      "Adversarial Machine Learning",
      "Explainable AI",
    ],
  },
  {
    group: "FinTech & Intelligent Systems",
    note: "Concepts I use in fraud and risk work",
    items: [
      "Fraud Detection",
      "Anomaly Detection",
      "Financial Risk Analysis",
      "Adversarial Testing",
      "Transaction Monitoring",
      "Model Evaluation",
    ],
  },
  {
    group: "Programming Languages",
    note: "What I write from day to day",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL"],
  },
  {
    group: "Backend & Data",
    note: "APIs and the data behind them",
    items: ["FastAPI", "Java Spring Boot", "Firebase", "MongoDB", "MySQL"],
  },
  {
    group: "Development & Deployment",
    note: "How the work ships",
    items: ["Git", "GitHub", "Firebase Hosting", "Vercel", "Chrome Extension APIs (MV3)"],
  },
  {
    group: "Web Interfaces",
    note: "Enough frontend to deliver a product",
    items: ["React", "Vite", "HTML", "CSS", "Tailwind CSS"],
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
