# Prisha Parikh — Developer Portfolio

A modern, developer-focused personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (deep blue `#0A1F45` base, `#102F5E` surfaces, `#2079F0` & `#8ADFFF` accents)
- **Typography:** Space Grotesk, Inter, JetBrains Mono
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Features

- **Animated Background:** Moving light streaks, circuit rails, pulsing nodes and a scrolling perspective floor grid in blue.
- **Developer Hero:** Introduction, primary actions (`View Projects`, `Contact Me`, `Resume`), social/coding links (`GitHub`, `LinkedIn`, `LeetCode`, `Email`), and a code editor card.
- **About & Coding Profiles:** Engineering summary, GitHub contribution graph, LeetCode card, and an education timeline with arrows.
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

## Deployment (GitHub Pages)

The site is published from the `docs/` folder on the `main` branch.

```bash
npm run build:pages
```

This writes a production build to `docs/`. Commit that folder, then set **Settings → Pages → Source: Deploy from a branch → main → /docs**. Do not pick `/(root)`: the root `index.html` is the Vite source file and will show a blank page.

`base: "./"` in `vite.config.js` keeps asset paths relative, so the site works at `https://<user>.github.io/<repo>/`.

## Customization

- Update personal info, links, and resume settings in `src/data/profile.js`.
- To enable the Resume download button, place your PDF at `public/Prisha_Parikh_Resume.pdf` and set `resume.available` to `true` in `src/data/profile.js`.
- Add or edit projects in `src/data/projects.js` and timeline milestones in `src/data/timeline.js`.
