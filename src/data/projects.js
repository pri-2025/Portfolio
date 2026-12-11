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
      "Tiered pipeline: 12 deterministic rules → on-device Gemini Nano → consent-gated cloud Gemini. Two explicit models keep the local-only promise safe from a silent cloud fallback.",
      "Privacy enforced in code: PII redaction (Aadhaar, PAN, IFSC, UPI, account and Indian phone numbers), a 2000-character cloud cap, a per-session cloud request cap (default 15 via Remote Config), and a kill switch that forces rules-only mode.",
      "Measured on a 46-message dev set: rules-only precision and recall 0.958 (accuracy 0.957); adding Gemini Nano lifted recall to 1.000 and accuracy to 0.978. On a 30-message held-out set the rules tier caught 9 of 15 scams with 0 false positives and returned Can't Tell on the rest for escalation.",
      "Also ships as a Chrome MV3 extension with an in-app #/eval dashboard, judge tools and a routing trace for every result.",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Chrome MV3",
      "Firebase AI Logic",
      "Gemini Nano",
      "Firebase App Check",
    ],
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
      "Adversarially robust fraud detection for payment streams. Trains and compares several detectors on PaySim, then measures how much detection survives an attacker who knows the model — and reports the number, including when it is unflattering.",
    details: [
      "Compares LightGBM, a PyTorch MLP, an autoencoder, Isolation Forest and a weighted ensemble with time-aware splits and thresholds frozen on validation cost — no accuracy metric at a ~0.1% base rate.",
      "Runs an attack suite under a constrained threat model: white-box FGSM/PGD, adaptive PGD and black-box HopSkipJump, with every perturbed transaction repaired so the books still balance.",
      "Served by a FastAPI scoring API that re-hashes every model artifact on start-up, so a stale or swapped model is visible. LightGBM reached 0.9995 PR-AUC on the test split at ~123.7 cost units per 1,000 transactions.",
    ],
    technologies: ["Python", "PyTorch", "LightGBM", "scikit-learn", "FastAPI"],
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
