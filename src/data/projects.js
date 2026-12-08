export const projectCategories = [
  "All",
  "AI / ML",
  "Web Development",
  "FinTech / Cybersecurity",
  "Software Development",
  "Other",
];

export const featuredProjects = [
  {
    id: "trustlens-ai",
    title: "TrustLens AI",
    subtitle: "Privacy-First Scam Message Detection",
    category: "AI / ML",
    shortDescription:
      "Privacy-first scam checker (TypeScript, React, Chrome MV3) using Firebase AI Logic hybrid inference: rules → on-device Gemini Nano → consent-gated cloud Gemini, with App Check, Remote Config, and Hosting.",
    details: [
      "Hybrid inference pipeline: deterministic rules → on-device Gemini Nano → consent-gated cloud Gemini.",
      "Enforced privacy in code via PII redaction, consent previews, and local-only mode.",
      "Evaluated on a held-out set: 100% precision with 0 false positives at the rules tier; reduced model false positives from 20 to 1 of 22 legitimate messages.",
    ],
    technologies: ["TypeScript", "React", "Chrome MV3", "Firebase AI Logic", "Gemini Nano"],
    thumbnail: null,
    githubUrl: "https://github.com/pri-2025/TrustLens-AI",
    liveUrl: "https://trustlens-ai-2325f.web.app",
    accentTag: "Featured · Hybrid GenAI",
  },
  {
    id: "ghostwire",
    title: "GhostWire",
    subtitle: "Adversarial-Resilient Financial Security",
    category: "FinTech / Cybersecurity",
    shortDescription:
      "AI-powered financial security platform that detects fraudulent transactions and defends against adversarial ML attacks using robust anomaly detection, adversarial testing, explainable AI, and tamper-evident transaction auditing.",
    details: [
      "Combines PyTorch and XGBoost for fraud detection and adversarial robustness testing.",
      "Includes explainable AI outputs and tamper-evident transaction auditing.",
      "Backend powered by FastAPI and Java Spring Boot.",
    ],
    technologies: ["Python", "PyTorch", "XGBoost", "FastAPI", "Java Spring Boot"],
    thumbnail: null,
    githubUrl: "https://github.com/pri-2025/GhostWire",
    liveUrl: "https://pri-2025.github.io/GhostWire/",
    accentTag: "Featured · FinTech Security",
  },
];

export const allProjects = [
  {
    id: "anvay-blockcity",
    title: "Anvay: BlockCity",
    category: "Web Development",
    shortDescription:
      "Built the live scoring platform for MLSC's flagship Web3 event, used by 120+ participants on event day. Engineered a zero-downtime mid-event migration from Firebase (51K reads in <5 mins) to MongoDB.",
    details: [
      "Served 120+ concurrent participants during MLSC's flagship Web3 event.",
      "Handled traffic spike of 51K Firebase reads in under 5 minutes.",
      "Migrated the entire database to MongoDB mid-event with zero disruption.",
    ],
    technologies: ["JavaScript", "Firebase", "MongoDB", "JWT"],
    githubUrl: "https://github.com/pri-2025/Anvay_MLSC_Webiste",
    liveUrl: "https://anvay-mlsc-website-psi.vercel.app",
  },
  {
    id: "openenv-hackathon",
    title: "Adversarial Resume Screening Env",
    category: "AI / ML",
    shortDescription:
      "Submission for the Meta PyTorch OpenEnv Hackathon (2026) — placed Top 800 out of ~31,000 participants globally.",
    details: [
      "Explored adversarial robustness in automated resume screening environments.",
      "Placed Top 800 out of ~31,000 participants at the Meta PyTorch OpenEnv Hackathon.",
    ],
    technologies: ["Python", "PyTorch", "OpenEnv"],
    githubUrl: "https://github.com/pri-2025/OpenEnv-Meta-Hackathon---Adversarial-Resume-Screening-Environment",
    liveUrl: "",
  },
  {
    id: "qfse-fintech",
    title: "QFSE — Pre-Delinquency Analytics",
    category: "FinTech / Cybersecurity",
    shortDescription:
      "Fintech analytics dashboard prototype for pre-delinquency monitoring and risk visualization, developed in React & TypeScript for a hackathon demo.",
    details: [
      "Visualizes pre-delinquency risk signals and financial health indicators.",
      "Built with TypeScript and React for rapid hackathon prototyping.",
    ],
    technologies: ["TypeScript", "React", "FinTech"],
    githubUrl: "https://github.com/pri-2025/QFSE",
    liveUrl: "",
  },
  {
    id: "aiml-ds-bootcamp",
    title: "AI/ML & Data Science Bootcamp",
    category: "AI / ML",
    shortDescription:
      "End-to-end ML projects: heart disease classification, bulldozer price regression, and dog breed identification using TensorFlow & transfer learning.",
    details: [
      "Classification, regression, and computer vision pipelines in Jupyter Notebooks.",
      "Applied Scikit-Learn, Pandas, NumPy, Matplotlib, and TensorFlow transfer learning.",
    ],
    technologies: ["Python", "Scikit-Learn", "TensorFlow", "Pandas"],
    githubUrl: "https://github.com/pri-2025/AI-ML_DS-Bootcamp",
    liveUrl: "",
  },
  {
    id: "hotel-management-system",
    title: "Hotel Management System",
    category: "Software Development",
    shortDescription:
      "Java Swing & MySQL-based desktop application built as part of Internshala's Core Java course using JDBC and the DAO design pattern.",
    details: [
      "Implements Object-Oriented Programming and the DAO design pattern.",
      "Connects Java Swing UI to a MySQL database via JDBC.",
    ],
    technologies: ["Java", "Swing", "MySQL", "JDBC", "DAO"],
    githubUrl: "https://github.com/pri-2025/Hotel-Management-System",
    liveUrl: "",
  },
  {
    id: "restaurant-management-system",
    title: "Restaurant Management System",
    category: "Software Development",
    shortDescription:
      "2nd-semester group project focusing on core Java concepts: managing menus, placing orders, applying discounts, and processing payments.",
    details: [
      "Demonstrates OOP, control flow, and exception handling in Java.",
    ],
    technologies: ["Java", "OOP"],
    githubUrl: "https://github.com/pri-2025/Restaurant-Management-System",
    liveUrl: "",
  },
  {
    id: "dsa-assignments",
    title: "Data Structures & Algorithms (Java)",
    category: "Software Development",
    shortDescription:
      "Semester 3 Data Structures and Algorithms assignments implemented in Java through menu-driven programs and problem-solving tasks.",
    details: [
      "Covers practical applications of core data structures in Java.",
    ],
    technologies: ["Java", "DSA"],
    githubUrl: "https://github.com/pri-2025/Assignments_DSA",
    liveUrl: "",
  },
  {
    id: "mlsc-website",
    title: "MLSC CCEW Chapter Website",
    category: "Web Development",
    shortDescription:
      "Web platform for Microsoft Learn Student Chapter at Cummins College of Engineering for Women, Pune.",
    details: [
      "Developed as Web Dev Architect for MLSC CCEW.",
    ],
    technologies: ["JavaScript", "React", "Vercel"],
    githubUrl: "https://github.com/pri-2025/MLSC-Website",
    liveUrl: "https://mlsc-website-rho.vercel.app",
  },
  {
    id: "mozilla-club-website",
    title: "Mozilla Campus Club Website",
    category: "Web Development",
    shortDescription:
      "Community website for Mozilla Campus Club CCEW showcasing events, workshops, and student initiatives.",
    details: [
      "Hosted on GitHub Pages for the campus Mozilla community.",
    ],
    technologies: ["HTML", "CSS", "GitHub Pages"],
    githubUrl: "https://github.com/pri-2025/Mozilla-Club-Website",
    liveUrl: "https://mozilla-campus-club-cummins.github.io/Mozilla-Club-Website/",
  },
];
