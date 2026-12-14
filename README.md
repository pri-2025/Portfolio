# Prisha Parikh — Portfolio

Personal portfolio: React 19 + TypeScript + Vite + Tailwind v4, GSAP + Framer Motion,
Lenis smooth scroll, and a lazy-loaded Three.js particle field. The content positions
the work around AI/ML, FinTech and intelligent financial systems.

## Stack

- **Build:** Vite 6, TypeScript 5, Tailwind CSS v4
- **Motion:** GSAP + ScrollTrigger, Framer Motion, Lenis
- **3D:** three.js, @react-three/fiber
- **Icons:** lucide-react
- **Fonts:** JetBrains Mono (headings, labels), Inter (body)
- **Theme:** `#05070a` base, `#39ff88` neon, `#4cc9ff` cyan, `#b388ff` purple

## Commands

```bash
npm install          # install dependencies
npm run dev          # dev server at http://localhost:5173/Portfolio/
npm run typecheck    # TypeScript check
npm run build        # production build into docs/
npm run preview      # preview the build
```

## Deploy to GitHub Pages

`vite.config.ts` sets `base: "/Portfolio/"` and `build.outDir: "docs"`.
The site is served from the `docs/` folder on `main`.

```bash
npm run build
git add docs
git commit -m "chore: rebuild docs"
git push origin main
```

Then set **Settings → Pages → Source: Deploy from a branch → main → /docs**.
Do not pick `/(root)`: that serves the Vite source `index.html` and stays blank.

The repo URL is `https://pri-2025.github.io/Portfolio/`.

## Content

Content lives in **`src/data/`**:

- `profile.ts` — name, intro, about copy, links, hero stats
- `projects.ts` — the five featured projects
- `timeline.ts` — the journey: years, phases and entries
- `experience.ts` — roles and community work
- `skills.ts` — grouped skills
- `achievements.ts`, `certifications.ts` — awards and credentials (`status` is `Completed` or `In progress`)
- `index.ts` — nav sections, palette actions and re-exports

Edit these files; no component changes needed.

### Projects

`src/data/projects.ts` holds the five featured projects. Every card uses the same
layout and size, in a 3 + 2 grid on desktop, 2 per row on tablet and 1 on mobile.
Each entry has `name`, `subtitle`, `description`, `note`, `stack`, `status`, `code`
and `live`. Leave out `live` when there is no working demo.

### Journey

`src/data/timeline.ts` groups entries by year only. Each entry has a `kind`
(`foundations`, `community`, `ml`, `fintech`), which picks its icon and accent colour.
`phaseMeta` holds the four category titles shown in the legend. Years and periods come
from commit history and the resume. Add a new year by adding an object to
`timelineYears`.

A featured project can appear as a compact milestone with `featured: true`. It then
links to the Projects section instead of repeating its description.

## Resume

The resume button points to `/Portfolio/resume.pdf`.
Put the PDF at **`public/resume.pdf`** so the build copies it into `docs/`.

## Features

- Boot sequence loader with skip
- Hero with lazy 3D particle field, glitch name, typing roles (3D off on mobile)
- Custom cursor with trailing ring (desktop only)
- Interactive terminal: `help`, `about`, `projects`, `skills`, `experience`,
  `achievements`, `contact`, `resume`, `clear`, plus `whoami`, `socials`,
  tab completion and ↑ history
- ⌘K / Ctrl+K command palette
- Five equal project cards with Code and Live links
- Scroll-driven journey with year anchors, category icons, a legend and a progress line (GSAP)
- Grouped skills with no proficiency scores, AI/ML and FinTech first
- Experience and achievements sections; all three certifications are marked completed
- Terminal-style contact form with labels, validation and a mail-client hand-off
- Konami code easter egg
- Respects `prefers-reduced-motion`; heavy 3D is desktop-only

## Temporarily hidden

The Qualys Scholarship entry is commented out in `timeline.ts`, `profile.ts` and
`achievements.ts`. Search for `QUALYS` to find and restore it.
