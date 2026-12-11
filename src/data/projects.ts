// Project copy. `featured: true` gets a large card; the rest go to the archive.
// Add a project by copying one entry and filling every field.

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
    tag: "Privacy-first scam message checker",
    year: "2026",
    status: "Live · evaluated",
    featured: true,
    badge: "#BuildHybridAI",
    problem:
      "People paste suspicious links, job offers and payment requests into tools that send the private text to a server.",
    built:
      "A Chrome extension (Manifest V3) in TypeScript and React. Rules run first, Gemini Nano runs on the device, and cloud Gemini only runs after the user sees a redacted preview and gives consent.",
    features: [
      "Rules tier scored 100% precision with 0 false positives on a held-out set.",
      "A diagnostic Nano evaluation found 20 false positives among 22 legitimate messages; model false positives were cut to 1 of 22.",
      "PII redaction, consent preview and a local-only mode.",
      "Firebase App Check and Remote Config for abuse control and tuning.",
    ],
    stack: ["TypeScript", "React", "Chrome MV3", "Firebase AI Logic", "Gemini Nano"],
    code: "https://github.com/pri-2025/TrustLens-AI",
    live: "https://trustlens-ai-2325f.web.app",
  },
  {
    id: "ghostwire",
    name: "GhostWire",
    tag: "Adversarial financial security",
    year: "2026",
    status: "In development",
    featured: true,
    badge: "Citi Hackathon",
    problem:
      "Fraud models are trained on past attacks. An attacker who knows the model can move just enough to pass.",
    built:
      "A fraud detection platform with XGBoost and PyTorch models, a FastAPI scoring service and a Java Spring Boot backend. The current build also covers adversarial test cases, explainable scores and a tamper-evident audit trail.",
    features: [
      "Robust anomaly detection with adversarial test cases.",
      "Explainable scores for each decision.",
      "Tamper-evident transaction audit log.",
      "Scoring service and backend kept separate so models can change on their own.",
    ],
    stack: ["Python", "PyTorch", "XGBoost", "FastAPI", "Spring Boot"],
    code: "https://github.com/pri-2025/GhostWire",
    live: "https://pri-2025.github.io/GhostWire/",
  },
  {
    id: "anvay",
    name: "Anvay: BlockCity",
    tag: "Live event scoring platform",
    year: "2026",
    status: "Shipped · used live",
    featured: true,
    problem:
      "A 120-person Web3 event needed live scoring that would not fall over while everyone used it at once.",
    built:
      "The scoring platform for the MLSC flagship Web3 event, with JWT access for organisers and participants. It handled 51,000 Firebase reads in under five minutes, so I moved the database to MongoDB during the event and kept it online.",
    features: [
      "Used by 120+ participants during the event.",
      "51K Firebase reads in under five minutes.",
      "Database migrated to MongoDB mid-event without downtime.",
      "JWT-based organisers and participant access.",
    ],
    stack: ["Firebase", "MongoDB", "JWT", "React"],
    code: "https://github.com/pri-2025/Anvay_MLSC_Webiste",
    live: "https://anvay-mlsc-website-psi.vercel.app",
  },
  {
    id: "openenv",
    name: "Adversarial Resume Screening",
    tag: "Reinforcement learning environment",
    year: "2026",
    status: "Hackathon submission",
    badge: "Meta PyTorch OpenEnv",
    problem:
      "Resume filters can be gamed. A hiring agent needs to stay fair while applicants adapt to it.",
    built:
      "An OpenEnv reinforcement learning environment where the screening agent and the resumes compete. Submitted to the Meta PyTorch OpenEnv Hackathon.",
    features: [
      "Two-sided setting: the agent learns fair screening, resumes learn to beat it.",
      "Built on PyTorch and the OpenEnv interface.",
      "Reached the Top 800 of roughly 31,000 participants.",
    ],
    stack: ["Python", "PyTorch", "OpenEnv", "RL"],
    code: "https://github.com/pri-2025/OpenEnv-Meta-Hackathon---Adversarial-Resume-Screening-Environment",
  },
  {
    id: "grievance",
    name: "GrievanceRoute",
    tag: "Complaint routing mini-project",
    year: "2025",
    status: "Mini-project",
    problem: "Complaints sent to one general inbox wait, get forwarded, and lose their owner.",
    built:
      "A small AIML mini-project that classifies a grievance by category and routes it to the right desk. A Streamlit interface keeps the demo simple.",
    features: [
      "Text classification with scikit-learn.",
      "Category-based routing instead of a single queue.",
      "Streamlit interface for entering and checking a complaint.",
    ],
    stack: ["Python", "Streamlit", "scikit-learn", "NLP"],
    code: "https://github.com/pri-2025/GrievanceRoute",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);
