// Project copy. `featured: true` gets a large card; the rest go to the archive.
// Add a project by copying one entry and filling every field.
// Keep `subtitle` to one line, `problem` and `built` to two sentences each,
// and `features` to three short points. Every claim must come from the repo.

export type ProjectCategory = "AI / ML" | "FinTech" | "Software";

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  subtitle: string;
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
    category: "FinTech",
    subtitle: "Privacy-first AI-powered scam message detection.",
    tag: "Scam message checker",
    year: "2026",
    status: "Live",
    featured: true,
    badge: "#BuildHybridAI",
    problem: "Most scam checkers send the private message to a server.",
    built:
      "A Chrome extension that reads a suspicious payment message on the device. Rules run first, Gemini Nano runs locally, and cloud analysis happens only after PII redaction and your consent.",
    features: [
      "Held-out rules tier: 1.000 precision, 0.600 recall, 0 false positives across 30 messages.",
      "Deterministic high-risk override that no model answer can weaken.",
      "Local-only mode, plus a redacted preview before any cloud call.",
    ],
    stack: ["TypeScript", "React", "Chrome MV3", "Gemini Nano"],
    code: "https://github.com/pri-2025/TrustLens-AI",
    live: "https://trustlens-ai-2325f.web.app",
  },
  {
    id: "ghostwire",
    name: "GhostWire",
    category: "FinTech",
    subtitle: "AI-driven financial security and adversarial fraud detection.",
    tag: "Fraud detection",
    year: "2026",
    status: "In development",
    featured: true,
    badge: "Citi Hackathon",
    problem: "Fraud models learn from past attacks, so an attacker can move just enough to pass.",
    built:
      "A fraud detection pipeline on the PaySim transaction stream that scores transactions, then attacks its own frozen thresholds with FGSM, PGD, adaptive PGD and HopSkipJump. The scoring API is built; the gateway, ledger and defences come later.",
    features: [
      "Four detectors plus an ensemble, scored with PR-AUC and cost per 1,000 transactions.",
      "HopSkipJump pushed 76% of detected frauds below the LightGBM threshold.",
      "Phase 1 is done: data, features, models, evaluation, attacks, API and tests.",
    ],
    stack: ["Python", "LightGBM", "PyTorch", "FastAPI"],
    code: "https://github.com/pri-2025/GhostWire",
    live: "https://pri-2025.github.io/GhostWire/",
  },
  {
    id: "anvay",
    name: "Anvay: BlockCity",
    category: "Software",
    subtitle: "Real-time Web3 event scoring platform.",
    tag: "Event scoring platform",
    year: "2026",
    status: "Shipped",
    featured: true,
    problem:
      "A 150-person Web3 event needed live scoring that would not fall over while everyone used it at once.",
    built:
      "The scoring platform for MLSC's flagship Web3 event, with participant, mentor and admin views, a live leaderboard and a city map. When 51,000 Firebase reads landed in under five minutes, I moved the database to MongoDB during the event and kept it online.",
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
    category: "AI / ML",
    subtitle: "A multi-agent hiring environment that rewards catching fake resumes.",
    tag: "Reinforcement learning",
    year: "2026",
    status: "Hackathon entry",
    badge: "Meta PyTorch OpenEnv",
    problem: "Resume filters can be gamed. A hiring agent should stay fair while applicants adapt to it.",
    built:
      "An OpenEnv environment where four specialist agents each inspect one slice of a resume, and an overseer decides from their reports without seeing the raw evidence. A reward with seven sub-functions plus penalties for out-of-role moves keeps the agents honest.",
    features: [
      "Fine-tuned Qwen2.5-1.5B with GRPO, reward 0.736 to 0.850 over 800 steps.",
      "Demo environment and adapter hosted on Hugging Face.",
      "Top 800 of roughly 31,000 participants.",
    ],
    stack: ["Python", "PyTorch", "OpenEnv", "Qwen2.5"],
    code: "https://github.com/pri-2025/OpenEnv-Meta-Hackathon---Adversarial-Resume-Screening-Environment",
  },
  {
    id: "ml-projects",
    name: "End-to-End ML Projects",
    category: "AI / ML",
    subtitle: "Three full ML workflows, from raw data to a measured result.",
    tag: "Bootcamp builds",
    year: "2026",
    status: "Complete",
    problem: "A course explains the model, but not the whole path from raw data to a result you can trust.",
    built:
      "A Zero to Mastery bootcamp set: UCI heart disease classification (303 patients, 13 features, three models compared), bulldozer price regression on time-ordered data, and dog breed classification with MobileNetV2 transfer learning.",
    features: [
      "Heart disease model at about 88% accuracy, compared across three algorithms.",
      "Bulldozer prices tuned to about 0.24 RMSLE.",
      "120 dog breeds from 10K+ images, using transfer learning.",
    ],
    stack: ["Python", "scikit-learn", "TensorFlow", "Pandas"],
    code: "https://github.com/pri-2025/AI-ML_DS-Bootcamp",
  },
  {
    id: "grievance",
    name: "GrievanceRoute",
    category: "AI / ML",
    subtitle: "Complaint triage and repair-crew routing for a city.",
    tag: "Complaint routing",
    year: "2026",
    status: "Complete",
    problem: "Complaints sent to one inbox wait, get forwarded, and lose their owner.",
    built:
      "An AIML lab project that reads a civic complaint, classifies its type and severity, spots spatial hotspots and routes repair crews with a vehicle routing search. A Streamlit app walks through each step.",
    features: [
      "NLP classification and multi-target severity regression.",
      "Hotspot clustering plus constrained vehicle routing.",
      "Streamlit pages with tests and a Dockerfile.",
    ],
    stack: ["Python", "Streamlit", "scikit-learn", "Docker"],
    code: "https://github.com/pri-2025/GrievanceRoute",
  },
  {
    id: "ghost-protocol",
    name: "Ghost Protocol",
    category: "FinTech",
    subtitle: "Adversarial attacks and hallucination viruses against a simulated bank.",
    tag: "AI security prototype",
    year: "2026",
    status: "Hackathon prototype",
    badge: "Citi Drunix",
    problem: "A bank that trusts its own AI can be attacked through the AI itself.",
    built:
      "A Citi Drunix Hackathon prototype with a simulated core-banking service, an exploit suite that probes the models, and a real-time security console. It was built by a team of two; this repo is the shared submission.",
    features: [
      "Attack scenarios run against a local core-banking service.",
      "Dual-track comparison: standard AI against the sentinel layer.",
      "Team submission: Pixel Pioneers.",
    ],
    stack: ["Python", "FastAPI", "Streamlit"],
    code: "https://github.com/pri-2025/Ghost-Protocol",
  },
  {
    id: "qfse",
    name: "QFSE Risk Dashboard",
    category: "FinTech",
    subtitle: "Pre-delinquency risk monitoring for lenders.",
    tag: "Risk analytics",
    year: "2026",
    status: "Team prototype",
    problem: "Lenders see a default after it happens, not the drift that led to it.",
    built:
      "A fintech analytics dashboard that predicts default probability, models customers as a relationship network with contagion risk, and simulates interventions. Built by a team; I worked on the React frontend and its charts.",
    features: [
      "Risk scores, contagion graph and intervention simulation.",
      "React and TypeScript frontend over an Express and PostgreSQL backend.",
      "Separate Python service for the models.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    code: "https://github.com/pri-2025/QFSE",
  },
  {
    id: "hotel",
    name: "Hotel Management System",
    category: "Software",
    subtitle: "Database-driven hotel workflows in Java.",
    tag: "Java Swing app",
    year: "2025",
    status: "Complete",
    problem: "Hotel front desks still track rooms, guests and bookings by hand.",
    built:
      "A Java Swing desktop app for hotels, built during Internshala's Core Java course. Staff manage hotels, rooms, guests and reservations through a MySQL database with JDBC and a DAO layer.",
    features: [
      "CRUD screens for hotels, rooms, guests and reservations.",
      "Check-in and check-out with a JTable reservation view.",
      "JDBC connection behind a DAO pattern.",
    ],
    stack: ["Java", "Swing", "JDBC", "MySQL"],
    code: "https://github.com/pri-2025/Hotel-Management-System",
  },
  {
    id: "restaurant",
    name: "Restaurant Management System",
    category: "Software",
    subtitle: "Menu, orders, coupons and payments in core Java.",
    tag: "Java console app",
    year: "2025",
    status: "Complete",
    problem: "A small restaurant needs one flow from menu to paid order.",
    built:
      "A second-semester group project in core Java. Customers browse a categorised menu, build a cart, get a coupon discount and pay by cash, card or online, then see an itemised receipt.",
    features: [
      "Cart updates quantities and removes items.",
      "Random coupons from 10% to 20% off.",
      "Itemised receipt per order.",
    ],
    stack: ["Java", "OOP"],
    code: "https://github.com/pri-2025/Restaurant-Management-System",
  },
  {
    id: "fund-sync",
    name: "Fund-Sync",
    category: "Software",
    subtitle: "Event funding and sponsor tools on Firebase.",
    tag: "Firebase web app",
    year: "2025",
    status: "Prototype",
    problem: "College clubs chase sponsors and track event money across spreadsheets and chats.",
    built:
      "A web app where organisers create events and sponsors follow them, with separate dashboards, a shared chat and Firebase Authentication and Firestore behind it. Built with plain HTML, CSS and JavaScript modules.",
    features: [
      "Organiser and sponsor dashboards.",
      "Firebase Auth and Firestore for data.",
      "Event pages, 404 page and in-app chat.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Firebase"],
    code: "https://github.com/pri-2025/Fund-Sync",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);
export const archiveCategories: ProjectCategory[] = ["AI / ML", "FinTech", "Software"];
