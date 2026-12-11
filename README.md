# Prisha Parikh — Portfolio v2

Premium terminal/cyber portfolio: React 19 + TypeScript + Vite + Tailwind v4,
GSAP + Framer Motion, Lenis smooth scroll, and a lazy-loaded Three.js particle globe.

## Stack

- **Build:** Vite 6, TypeScript 5, Tailwind CSS v4
- **Motion:** GSAP + ScrollTrigger, Framer Motion, Lenis
- **3D:** three.js, @react-three/fiber
- **Icons:** lucide-react
- **Fonts:** JetBrains Mono (headings), Inter (body)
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
- `projects.ts` — featured and archive projects (add a project here)
- `timeline.ts` — journey milestones
- `experience.ts` — roles and community work
- `skills.ts` — grouped skills
- `achievements.ts`, `certifications.ts` — awards and credentials
- `index.ts` — nav sections, palette actions and re-exports

Edit these files; no component changes needed. Set `featured: true` on a project
to give it a large card, or leave it out to place it in the archive.

## Resume

The resume button points to `/Portfolio/resume.pdf`.
Put the PDF at **`public/resume.pdf`** so the build copies it into `docs/`.

## Features

- Boot sequence loader with skip
- Hero with lazy 3D particle globe, glitch name, typing roles (3D off on mobile)
- Custom cursor with trailing ring (desktop only)
- Interactive terminal: `help`, `about`, `projects`, `skills`, `contact`, `resume`,
  `clear`, plus `whoami`, `socials`, tab completion and ↑ history
- ⌘K / Ctrl+K command palette
- Featured project cards and a compact project archive, with GitHub and live links
- Scroll-driven journey timeline with category labels (GSAP ScrollTrigger)
- Grouped skills with no proficiency scores
- Experience and achievements sections with their own layouts
- Terminal-style contact form (opens the mail client)
- Konami code easter egg
- Respects `prefers-reduced-motion`; heavy 3D is desktop-only
