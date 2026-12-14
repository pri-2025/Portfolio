// The five featured projects. Compact copy: tagline, two or three lines,
// four tags, links. Keep every claim matched to its repository.

export type ProjectCategory = "AI / ML" | "FinTech" | "Software";

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  subtitle: string;
  description: string;
  note?: string;
  year: string;
  status: string;
  badge?: string;
  stack: string[];
  code?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "trustlens",
    name: "TrustLens AI",
    category: "FinTech",
    subtitle: "Privacy-first AI-powered scam message detection.",
    description:
      "A Chrome extension that checks suspicious messages with rules, on-device Gemini Nano and consent-based cloud inference. PII is redacted before anything leaves the browser.",
    note: "Rules-only held-out evaluation: 100% precision, 60% recall, 0 false positives across 30 messages.",
    year: "2026",
    status: "Live",
    badge: "#BuildHybridAI",
    stack: ["TypeScript", "React", "Chrome MV3", "Firebase AI Logic"],
    code: "https://github.com/pri-2025/TrustLens-AI",
    live: "https://trustlens-ai-2325f.web.app",
  },
  {
    id: "ghostwire",
    name: "GhostWire",
    category: "FinTech",
    subtitle: "AI-driven financial security and adversarial fraud detection.",
    description:
      "A fraud detection pipeline that scores transactions, then attacks its own frozen thresholds to measure what survives an adaptive attacker. Results are reproducible from code.",
    year: "2026",
    status: "In development",
    badge: "Citi Hackathon",
    stack: ["Python", "LightGBM", "PyTorch", "FastAPI"],
    code: "https://github.com/pri-2025/GhostWire",
    live: "https://pri-2025.github.io/GhostWire/",
  },
  {
    id: "anvay",
    name: "Anvay: BlockCity",
    category: "Software",
    subtitle: "Real-time Web3 event scoring platform.",
    description:
      "A live scoring platform for an MLSC flagship Web3 event, with participant, mentor and admin views and real-time leaderboards. Moved to MongoDB mid-event without downtime.",
    note: "150+ participants · 51,000 Firebase reads in under five minutes.",
    year: "2026",
    status: "Shipped",
    stack: ["React", "Firebase", "MongoDB", "JWT"],
    code: "https://github.com/pri-2025/Anvay_MLSC_Webiste",
    live: "https://anvay-mlsc-website-psi.vercel.app",
  },
  {
    id: "ml-projects",
    name: "End-to-End ML Projects",
    category: "AI / ML",
    subtitle: "Exploring classification, regression and deep learning.",
    description:
      "Three end-to-end machine learning projects covering heart disease classification, bulldozer price prediction and dog breed identification, each taken from raw data to a measured result.",
    year: "2026",
    status: "Completed",
    stack: ["Python", "Scikit-learn", "TensorFlow", "Pandas"],
    code: "https://github.com/pri-2025/AI-ML_DS-Bootcamp",
  },
  {
    id: "openenv",
    name: "Adversarial Resume Screening",
    category: "AI / ML",
    subtitle: "Multi-agent reinforcement learning for adversarial hiring.",
    description:
      "An OpenEnv environment that studies adversarial resume screening, reward design and agent behaviour, with a fine-tuned Qwen model and an overseer that judges specialist reports.",
    note: "Top 800 of roughly 31,000 participants in the Meta PyTorch OpenEnv Hackathon.",
    year: "2026",
    status: "Hackathon project",
    badge: "Meta PyTorch OpenEnv",
    stack: ["Python", "OpenEnv", "Reinforcement Learning", "Qwen"],
    code: "https://github.com/pri-2025/OpenEnv-Meta-Hackathon---Adversarial-Resume-Screening-Environment",
  },
];

export const featuredProjects = projects;
