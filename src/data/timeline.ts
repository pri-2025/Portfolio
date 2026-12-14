// The journey, strictly by year. Each entry carries one thematic kind, which
// the UI shows as an icon before the name. Years and periods come from
// repository commit history and the resume.

export type MilestoneCategory =
  | "education"
  | "project"
  | "hackathon"
  | "leadership"
  | "contribution"
  | "achievement"
  | "milestone";

export type PhaseKind = "foundations" | "community" | "ml" | "fintech";

export type TimelineItem = {
  title: string;
  detail: string;
  category: MilestoneCategory;
  kind: PhaseKind;
  period?: string;
  status?: string;
  stack?: string[];
  code?: string;
  featured?: boolean;
};

export type TimelineYear = {
  year: string;
  items: TimelineItem[];
};

export const phaseMeta: Record<PhaseKind, { title: string }> = {
  foundations: { title: "Foundations & Software Engineering" },
  community: { title: "Community & Open Source" },
  ml: { title: "Machine Learning & Applied AI" },
  fintech: { title: "AI, FinTech & Intelligent Systems" },
};

export const phaseOrder: PhaseKind[] = ["foundations", "community", "ml", "fintech"];

export const timelineYears: TimelineYear[] = [
  {
    year: "2024",
    items: [
      {
        title: "B.Tech Computer Engineering, Cummins College",
        detail: "Started a Computer Engineering degree. CGPA 8.4 / 10.",
        category: "education",
        kind: "foundations",
        period: "Sep 2024 – 2028",
      },
      {
        title: "Event Management Team, E-Cell CCOEW",
        detail: "Helped run flagship entrepreneurship events on campus.",
        category: "leadership",
        kind: "community",
        period: "Nov 2024 – Oct 2025",
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        title: "Restaurant Management System",
        detail: "A core Java application for menus, orders, cart operations, discounts and billing.",
        category: "project",
        kind: "foundations",
        period: "May – Jul 2025",
        stack: ["Java", "OOP"],
        code: "https://github.com/pri-2025/Restaurant-Management-System",
      },
      {
        title: "Hotel Management System",
        detail: "A Java desktop app for rooms, guests and reservations, built with JDBC and a DAO layer.",
        category: "project",
        kind: "foundations",
        period: "Jul 2025",
        stack: ["Java", "Swing", "JDBC", "MySQL"],
        code: "https://github.com/pri-2025/Hotel-Management-System",
      },
      {
        title: "Fund-Sync",
        detail: "A Firebase web app that connects event organisers with sponsors.",
        category: "project",
        kind: "fintech",
        period: "Jul 2025",
        stack: ["HTML", "JavaScript", "Firebase"],
        code: "https://github.com/pri-2025/Fund-Sync",
      },
      {
        title: "Co-Head, Mozilla Campus Club CCOEW",
        detail: "Co-led the club and ran a two-day Hacktoberfest workshop for 250+ participants.",
        category: "leadership",
        kind: "community",
        period: "Aug 2025 – present",
      },
      {
        title: "Mozilla Club Website",
        detail: "Contributed to the student community website for workshops and open-source activities.",
        category: "contribution",
        kind: "community",
        period: "Sep – Nov 2025",
        stack: ["HTML", "CSS"],
        code: "https://github.com/pri-2025/Mozilla-Club-Website",
      },
      {
        title: "Web Development Architect, MLSC CCOEW",
        detail: "Builds and maintains the chapter's event sites and internal tools.",
        category: "leadership",
        kind: "community",
        period: "Nov 2025 – present",
      },
    ],
  },
  {
    year: "2026",
    items: [
      {
        title: "CSS Sidebar Mini Project",
        detail: "Explored CSS-only navigation toggles, transitions and glassmorphism.",
        category: "project",
        kind: "foundations",
        period: "Jan 2026",
        stack: ["HTML", "CSS"],
        code: "https://github.com/pri-2025/Mini-Project_1",
      },
      {
        title: "Railway Reservation System",
        detail: "A DSA-based design for seat allocation and waiting lists. Planning stage only.",
        category: "project",
        kind: "foundations",
        period: "Dec 2025 – Jan 2026",
        status: "Planning",
        stack: ["Java", "DSA"],
        code: "https://github.com/pri-2025/Railway-Reservation-System",
      },
      {
        title: "QFSE — Quantum State Financial Engine",
        detail: "A risk platform exploring default prediction, relationship networks and intervention simulations.",
        category: "project",
        kind: "fintech",
        period: "Feb – Mar 2026",
        status: "Team prototype",
        stack: ["React", "Node.js", "PostgreSQL"],
        code: "https://github.com/pri-2025/QFSE",
      },
      {
        title: "BimaSetu — AI Insurance Assistant",
        detail: "A voice-first insurance assistant concept for rural India. Repository holds the design.",
        category: "project",
        kind: "fintech",
        period: "Feb 2026",
        status: "Design",
        code: "https://github.com/pri-2025/BimaSetu",
      },
      {
        title: "Meta PyTorch OpenEnv Hackathon",
        detail: "Top 800 of roughly 31,000 with an adversarial resume-screening environment.",
        category: "hackathon",
        kind: "ml",
        period: "Feb – Apr 2026",
      },
      {
        title: "Anvay: BlockCity",
        detail: "Live scoring for 150+ participants, moved to MongoDB mid-event with no downtime.",
        category: "milestone",
        kind: "fintech",
        period: "Mar – Nov 2026",
        status: "Shipped",
        featured: true,
      },
      {
        title: "ConvoSync — AI Email Coordination Agent",
        detail: "An AI email assistant for coordination. Partially implemented.",
        category: "project",
        kind: "fintech",
        period: "Mar 2026",
        status: "In progress",
        stack: ["Python", "LLM tools"],
        code: "https://github.com/pri-2025/ConvoSync-AI-Email-Agent",
      },
      {
        title: "GrievanceRoute",
        detail: "Complaint classification, urgency analysis and crew-route planning for a city.",
        category: "project",
        kind: "ml",
        period: "Oct 2026",
        stack: ["Python", "scikit-learn", "Streamlit"],
        code: "https://github.com/pri-2025/GrievanceRoute",
      },
      {
        title: "Ghost-Protocol — Mirror-Verse Sentinel",
        detail: "Adversarial ML against a simulated core-banking system. Citi Drunix Hackathon.",
        category: "project",
        kind: "fintech",
        period: "Oct 2026",
        stack: ["Python", "FastAPI", "Streamlit"],
        code: "https://github.com/pri-2025/Ghost-Protocol",
      },
      {
        title: "TrustLens AI",
        detail: "A live Chrome extension for privacy-first scam detection.",
        category: "milestone",
        kind: "fintech",
        period: "Nov – Dec 2026",
        status: "Live",
        featured: true,
      },
      {
        title: "GhostWire",
        detail: "A fraud detection pipeline with adversarial testing. In development.",
        category: "milestone",
        kind: "fintech",
        period: "Dec 2026 – present",
        status: "In development",
        featured: true,
      },
      {
        title: "Dhairya '26 Parliamentary Debate",
        detail: "Semi-finalist, with the highest-scoring team going into the semis.",
        category: "achievement",
        kind: "community",
        period: "Mar 2026",
      },
    ],
  },
];

export const categoryLabel: Record<MilestoneCategory, string> = {
  education: "Education",
  project: "Project",
  hackathon: "Hackathon",
  leadership: "Leadership",
  contribution: "Contribution",
  achievement: "Achievement",
  milestone: "Featured",
};
