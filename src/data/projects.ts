// Project copy. `featured: true` gets a large card; the rest go to the archive.
// Add a project by copying one entry and filling every field.
// Keep `problem` and `built` to two sentences each, and `features` to three short points.

export type Project = {
  id: string;
  name: string;
  tag: string;
  year: string;
  status: string;
  featured?: boolean;
  badge?: string;
  problem: string;
  built: string;
  features: string[];
  stack: string[];
  code?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "trustlens",
    name: "TrustLens AI",
    tag: "Scam message checker",
    year: "2026",
    status: "Live",
    featured: true,
    badge: "#BuildHybridAI",
    problem: "Most scam checkers send the private message to a server.",
    built:
      "A Chrome extension that checks messages on your device. Rules run first, Gemini Nano runs locally, and the cloud is used only after you approve a redacted preview.",
    features: [
      "Rules scored 100% precision with no false positives on a held-out set.",
      "Nano false positives cut from 20 of 22 messages to 1 of 22.",
      "Local-only mode, plus consent before any data leaves the browser.",
    ],
    stack: ["TypeScript", "React", "Chrome MV3", "Gemini Nano"],
    code: "https://github.com/pri-2025/TrustLens-AI",
    live: "https://trustlens-ai-2325f.web.app",
  },
  {
    id: "ghostwire",
    name: "GhostWire",
    tag: "Fraud detection",
    year: "2026",
    status: "In development",
    featured: true,
    badge: "Citi Hackathon",
    problem: "Fraud models learn from past attacks, so an attacker can move just enough to pass.",
    built:
      "A fraud platform that scores transactions and then attacks its own models to find the gaps. A FastAPI service and a Spring Boot backend run side by side.",
    features: [
      "Adversarial test cases that probe the model.",
      "A plain reason behind each score.",
      "A transaction log that shows any edits.",
    ],
    stack: ["Python", "PyTorch", "XGBoost", "FastAPI", "Spring Boot"],
    code: "https://github.com/pri-2025/GhostWire",
    live: "https://pri-2025.github.io/GhostWire/",
  },
  {
    id: "anvay",
    name: "Anvay: BlockCity",
    tag: "Event scoring platform",
    year: "2026",
    status: "Shipped",
    featured: true,
    problem:
      "A 150-person Web3 event needed live scoring that would not fall over while everyone used it at once.",
    built:
      "The scoring site for MLSC's flagship event. When 51,000 Firebase reads landed in under five minutes, I moved the database to MongoDB during the event and kept it online.",
    features: [
      "Used by 150+ participants on the day.",
      "Database moved mid-event with no downtime.",
      "Separate access for organisers and participants.",
    ],
    stack: ["React", "Firebase", "MongoDB", "JWT"],
    code: "https://github.com/pri-2025/Anvay_MLSC_Webiste",
    live: "https://anvay-mlsc-website-psi.vercel.app",
  },
  {
    id: "openenv",
    name: "Adversarial Resume Screening",
    tag: "Reinforcement learning",
    year: "2026",
    status: "Hackathon entry",
    badge: "Meta PyTorch OpenEnv",
    problem: "Resume filters can be gamed. A hiring agent should stay fair while applicants adapt to it.",
    built:
      "A two-sided training environment where a screening agent and a set of resumes compete. A reward built from seven checks and penalties for out-of-role moves keeps the agent honest.",
    features: [
      "Fine-tuned Qwen2.5-1.5B and raised its training reward.",
      "A demo UI deployed on Hugging Face Spaces.",
      "Top 800 of roughly 31,000 participants.",
    ],
    stack: ["Python", "PyTorch", "OpenEnv", "Qwen2.5"],
    code: "https://github.com/pri-2025/OpenEnv-Meta-Hackathon---Adversarial-Resume-Screening-Environment",
  },
  {
    id: "ml-projects",
    name: "End-to-End ML Projects",
    tag: "Bootcamp builds",
    year: "2026",
    status: "Complete",
    problem: "A course explains the model, but not the whole path from raw data to a result you can trust.",
    built:
      "Three builds from a Zero to Mastery bootcamp: heart disease classification, bulldozer price prediction and dog breed classification.",
    features: [
      "Heart disease model at about 88% accuracy, compared across three algorithms.",
      "Bulldozer prices from 400K+ records, tuned to about 0.24 RMSLE.",
      "120 dog breeds from 10K+ images, using transfer learning.",
    ],
    stack: ["Python", "scikit-learn", "TensorFlow", "Pandas"],
  },
  {
    id: "grievance",
    name: "GrievanceRoute",
    tag: "Complaint routing",
    year: "2025",
    status: "Mini-project",
    problem: "Complaints sent to one inbox wait, get forwarded, and lose their owner.",
    built:
      "A small tool that reads a complaint, sorts it by category and sends it to the right desk. A Streamlit page keeps the demo simple.",
    features: [
      "Text classification with scikit-learn.",
      "Routing by category instead of one queue.",
      "Streamlit page to enter and check a complaint.",
    ],
    stack: ["Python", "Streamlit", "scikit-learn"],
    code: "https://github.com/pri-2025/GrievanceRoute",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);
