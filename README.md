# Prisha Parikh — Developer Portfolio

A modern, developer-focused personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (dark charcoal `#0B0B0F` base, `#13131A` surfaces, electric violet `#7C3AED` & soft lavender `#C4B5FD` accents)
- **Typography:** Space Grotesk, Inter, JetBrains Mono
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Features

- **Developer Hero:** Introduction, primary actions (`View Projects`, `Contact Me`, `Resume`), social/coding links (`GitHub`, `LinkedIn`, `LeetCode`, `Email`), and an interactive-style code editor + terminal preview.
- **About & Activity:** Engineering background, education snapshot, core interests, and a GitHub-inspired activity grid.
- **Interactive Journey Timeline:** Chronological milestones (`2024`–`2027`) with year filter tabs.
- **Featured & Filterable Projects:** Dashboard-inspired featured cards (**TrustLens AI**, **GhostWire**), category-filtered project archive (`All`, `AI / ML`, `Web Development`, `FinTech / Cybersecurity`, `Software Development`, `Other`), and an accessible project details modal.
- **Skills & Experience:** Categorized tech stack badges (no arbitrary skill bars) and leadership/hackathon/certification cards.
- **Configurable Data Layer:** All content lives in `src/data/` so projects, milestones, skills, and links can be updated without modifying UI components.

## Project Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Experience.jsx
│   ├── FeaturedProjects.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── ProjectModal.jsx
│   ├── Projects.jsx
│   ├── SectionHeader.jsx
│   ├── Skills.jsx
│   └── Timeline.jsx
├── data/
│   ├── experience.js
│   ├── profile.js
│   ├── projects.js
│   ├── skills.js
│   └── timeline.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Customization

- Update personal info, links, and resume settings in `src/data/profile.js`.
- To enable the Resume download button, place your PDF at `public/Prisha_Parikh_Resume.pdf` and set `resume.available` to `true` in `src/data/profile.js`.
- Add or edit projects in `src/data/projects.js` and timeline milestones in `src/data/timeline.js`.
