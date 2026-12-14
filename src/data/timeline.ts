// The journey, grouped by year and then by theme.
// Years come from repository commit history and the resume, not repo creation
// alone. Each entry shows its activity period where the record supports one.

export type MilestoneCategory =
  | "education"
  | "project"
  | "hackathon"
  | "leadership"
  | "scholarship"
  | "achievement"
  | "milestone";

export type PhaseKind = "foundations" | "community" | "ml" | "fintech";

export type TimelineItem = {
  title: string;
  detail: string;
  category: MilestoneCategory;
  period?: string;
  status?: string;
  stack?: string[];
  code?: string;
  featured?: boolean;
};

export type TimelinePhase = {
  kind: PhaseKind;
  items: TimelineItem[];
};

export type TimelineYear = {
  year: string;
  phases: TimelinePhase[];
};

export const phaseMeta: Record<
  PhaseKind,
  { title: string; intro: string; icon: "code" | "users" | "brain" | "landmark" }
> = {
  foundations: {
    title: "Foundations & Software Engineering",
    intro: "Coursework and first builds: data, databases and desktop software.",
    icon: "code",
  },
  community: {
    title: "Community & Open Source",
    intro: "Clubs, events and building for a team.",
    icon: "users",
  },
  ml: {
    title: "Machine Learning & Applied AI",
    intro: "Models, evaluation and systems that read data and text.",
    icon: "brain",
  },
  fintech: {
    title: "AI, FinTech & Intelligent Systems",
    intro: "Fraud, risk and security: the current direction.",
    icon: "landmark",
  },
};

export const timelineYears: TimelineYear[] = [
  {
    year: "2024",
    phases: [
      {
        kind: "foundations",
        items: [
          {
            title: "B.Tech Computer Engineering, Cummins College",
            detail: "CGPA 8.4 / 10. Coursework in AI/ML, databases and software engineering.",
            category: "education",
            period: "Sep 2024 – 2028",
          },
          // QUALYS: hidden for now on request. Restore this entry when asked.
          // {
          //   title: "Qualys Scholarship",
          //   detail: "Selected as a scholarship recipient in two consecutive years.",
          //   category: "scholarship",
          //   period: "2024 & 2025",
          // },
        ],
      },
      {
        kind: "community",
        items: [
          {
            title: "Event Management Team, E-Cell CCOEW",
            detail: "Helped run flagship entrepreneurship events and anchored the FY 2025–26 orientation.",
            category: "leadership",
            period: "Nov 2024 – Oct 2025",
          },
        ],
      },
    ],
  },
  {
    year: "2025",
    phases: [
      {
        kind: "foundations",
        items: [
          {
            title: "Restaurant Management System",
            detail: "A core Java application for menus, orders, cart operations, discounts and billing.",
            category: "project",
            period: "May – Jul 2025",
            stack: ["Java", "OOP"],
            code: "https://github.com/pri-2025/Restaurant-Management-System",
          },
          {
            title: "Hotel Management System",
            detail: "A Java desktop app for rooms, guests and reservations, built with JDBC and a DAO layer.",
            category: "project",
            period: "Jul 2025",
            stack: ["Java", "Swing", "JDBC", "MySQL"],
            code: "https://github.com/pri-2025/Hotel-Management-System",
          },
        ],
      },
      {
        kind: "community",
        items: [
          {
            title: "Co-Head, Mozilla Campus Club CCOEW",
            detail: "Ran a two-day Hacktoberfest workshop for 250+ participants and a month-long Mini Hacktoberfest.",
            category: "leadership",
            period: "Aug 2025 – present",
          },
          {
            title: "Mozilla Club Website",
            detail: "Contributed to the student community website for workshops and open-source activities.",
            category: "project",
            period: "Sep – Nov 2025",
            stack: ["HTML", "CSS"],
            code: "https://github.com/pri-2025/Mozilla-Club-Website",
          },
          {
            title: "Web Development Architect, MLSC CCOEW",
            detail: "Build and maintain the chapter's event sites and internal tools.",
            category: "leadership",
            period: "Nov 2025 – present",
          },
        ],
      },
      {
        kind: "fintech",
        items: [
          {
            title: "Fund-Sync",
            detail: "A Firebase web app that connects event organisers with sponsors through dashboards, event pages and chat.",
            category: "project",
            period: "Jul 2025",
            stack: ["HTML", "JavaScript", "Firebase"],
            code: "https://github.com/pri-2025/Fund-Sync",
          },
        ],
      },
    ],
  },
  {
    year: "2026",
    phases: [
      {
        kind: "foundations",
        items: [
          {
            title: "CSS Sidebar Mini Project",
            detail: "Explored responsive navigation, CSS-only interactions, transitions and glassmorphism.",
            category: "project",
            period: "Jan 2026",
            stack: ["HTML", "CSS"],
            code: "https://github.com/pri-2025/Mini-Project_1",
          },
          {
            title: "Railway Reservation System",
            detail: "A DSA-based design for seat allocation, waiting lists and priority booking. Planning stage only.",
            category: "project",
            period: "Dec 2025 – Jan 2026",
            status: "Planning",
            stack: ["Java", "DSA"],
            code: "https://github.com/pri-2025/Railway-Reservation-System",
          },
        ],
      },
      {
        kind: "community",
        items: [
          {
            title: "Dhairya '26 Parliamentary Debate",
            detail: "Semi-finalist, with the highest-scoring team going into the semis.",
            category: "achievement",
            period: "2026",
          },
        ],
      },
      {
        kind: "ml",
        items: [
          {
            title: "Meta PyTorch OpenEnv Hackathon",
            detail: "Top 800 of roughly 31,000 with an adversarial resume-screening environment.",
            category: "hackathon",
            period: "Feb – Apr 2026",
          },
          {
            title: "GrievanceRoute",
            detail: "An AI-assisted civic grievance system for complaint classification, urgency analysis, geographic insights and crew-route optimisation.",
            category: "project",
            period: "Oct 2026",
            stack: ["Python", "scikit-learn", "Streamlit"],
            code: "https://github.com/pri-2025/GrievanceRoute",
          },
        ],
      },
      {
        kind: "fintech",
        items: [
          {
            title: "QFSE — Quantum State Financial Engine",
            detail: "A financial risk platform exploring customer default prediction, relationship networks and intervention simulations.",
            category: "project",
            period: "Feb – Mar 2026",
            status: "Team prototype",
            stack: ["React", "Node.js", "PostgreSQL"],
            code: "https://github.com/pri-2025/QFSE",
          },
          {
            title: "BimaSetu — AI Insurance Assistant",
            detail: "A voice-first, multilingual insurance assistant designed for rural India. The repository holds the concept and architecture.",
            category: "project",
            period: "Feb 2026",
            status: "Design",
            code: "https://github.com/pri-2025/BimaSetu",
          },
          {
            title: "ConvoSync — AI Email Coordination Agent",
            detail: "An AI email assistant for coordination and communication. Partially implemented.",
            category: "project",
            period: "Mar 2026",
            status: "In progress",
            stack: ["Python", "LLM tools"],
            code: "https://github.com/pri-2025/ConvoSync-AI-Email-Agent",
          },
          {
            title: "Anvay: BlockCity",
            detail: "Scoring for 150+ participants, moved to MongoDB mid-event with no downtime.",
            category: "milestone",
            period: "Mar – Nov 2026",
            status: "Shipped",
            featured: true,
          },
          {
            title: "Ghost-Protocol — Mirror-Verse Sentinel",
            detail: "Explored adversarial machine learning against a simulated core-banking system, with a real-time security console. Citi Drunix Hackathon.",
            category: "project",
            period: "Oct 2026",
            stack: ["Python", "FastAPI", "Streamlit"],
            code: "https://github.com/pri-2025/Ghost-Protocol",
          },
          {
            title: "TrustLens AI",
            detail: "A live Chrome extension for privacy-first scam detection.",
            category: "milestone",
            period: "Nov – Dec 2026",
            status: "Live",
            featured: true,
          },
          {
            title: "GhostWire",
            detail: "A fraud detection pipeline with adversarial testing. In development.",
            category: "milestone",
            period: "Dec 2026 – present",
            status: "In development",
            featured: true,
          },
        ],
      },
    ],
  },
];

export const categoryLabel: Record<MilestoneCategory, string> = {
  education: "Education",
  project: "Project",
  hackathon: "Hackathon",
  leadership: "Leadership",
  scholarship: "Scholarship",
  achievement: "Achievement",
  milestone: "Featured",
};
