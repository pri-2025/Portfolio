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
      "A privacy-first AI-powered scam message detection system utilizing hybrid on-device and cloud inference to help users evaluate suspicious messages without compromising sensitive data.",
    details: [
      "Designed around privacy-first principles with hybrid on-device and cloud inference.",
      "Built to analyze suspicious messages using Gemini Nano alongside cloud fallback.",
      "Configurable placeholder — add architecture notes, screenshots, or deployment details here.",
    ],
    technologies: ["React", "Firebase", "Gemini Nano", "JavaScript"],
    thumbnail: null, // Optional: path to image in src/assets/ or public/
    githubUrl: "", // Add GitHub repository URL when ready
    liveUrl: "", // Add live demo URL when ready
    accentTag: "Featured · Hybrid AI",
  },
  {
    id: "ghost-protocol",
    title: "Ghost Protocol / GhostWire",
    subtitle: "Financial Fraud Detection & Security",
    category: "FinTech / Cybersecurity",
    shortDescription:
      "A financial fraud detection and security-focused project exploring anomaly awareness, transaction safety, and resilient system design.",
    details: [
      "Focused on financial fraud detection workflows and security-first engineering.",
      "Configurable placeholder — update with exact stack, system architecture, and repository links.",
    ],
    technologies: ["FinTech", "Security", "Configurable Stack"],
    thumbnail: null,
    githubUrl: "",
    liveUrl: "",
    accentTag: "Featured · FinTech Security",
  },
];

// Additional projects displayed in the "All Projects" filterable grid.
// Edit, add, or remove entries here without touching any UI component.
export const allProjects = [
  {
    id: "sample-web-project",
    title: "Project Placeholder — Web Application",
    category: "Web Development",
    shortDescription:
      "Editable sample entry for a full-stack or frontend web project. Replace with your project summary and links.",
    details: [
      "Editable project detail bullet 1.",
      "Editable project detail bullet 2.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: true,
  },
  {
    id: "sample-ml-project",
    title: "Project Placeholder — ML Experiment",
    category: "AI / ML",
    shortDescription:
      "Editable sample entry for a machine learning model, notebook, or applied AI experiment.",
    details: [
      "Editable project detail bullet 1.",
      "Editable project detail bullet 2.",
    ],
    technologies: ["Python", "Scikit-Learn", "Data Analysis"],
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: true,
  },
  {
    id: "sample-software-project",
    title: "Project Placeholder — Software Tool",
    category: "Software Development",
    shortDescription:
      "Editable sample entry for a core software engineering, CLI, or algorithmic project.",
    details: [
      "Editable project detail bullet 1.",
      "Editable project detail bullet 2.",
    ],
    technologies: ["Java", "C++", "Data Structures"],
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: true,
  },
  {
    id: "sample-other-project",
    title: "Project Placeholder — Community / Other",
    category: "Other",
    shortDescription:
      "Editable sample entry for workshops, open-source contributions, or interdisciplinary builds.",
    details: [
      "Editable project detail bullet 1.",
    ],
    technologies: ["Open Source", "Documentation"],
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: true,
  },
];
