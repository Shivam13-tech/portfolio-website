# Shivam Pandey — Developer Portfolio

Bold, terminal-inspired developer portfolio built with React, Tailwind CSS,
Three.js (via react-three-fiber), and GSAP + ScrollTrigger. Fully responsive,
no backend required.

## What makes this different from a "typical AI portfolio"
- **Functional terminal hero** — it's a real mini command interface (`whoami`,
  `cd experience`, `cd projects`, `cat skills.json`, `open contact`) that
  actually navigates the page. It's the site's nav, not a decoration.
- **Scroll-driven 3D** — a wireframe "compile graph" is tied to a GSAP
  ScrollTrigger timeline: it drifts, rotates, and re-emerges near Projects as
  you scroll, and a virtual camera dollies through the scene rather than
  sitting static. Mouse parallax runs through `gsap.quickTo` for buttery,
  frame-independent smoothing.
- **Real GSAP animation, not just fade-ins**: a character-by-character hero
  title reveal, count-up stats, scroll-batched section reveals
  (`ScrollTrigger.batch`), magnetic-hover buttons/chips, and 3D tilt +
  cursor-spotlight project cards.
- **Custom palette** — ink-navy base, phosphor-amber accent, cool cyan
  secondary — not the generic "black + neon green" terminal cliché.
- **Type system with actual character**: Space Grotesk for display headings,
  JetBrains Mono for terminal/code accents, Inter reserved for body copy only.
- All content is merged from both resumes you provided and lives in one file:
  `src/data.js`. Edit that file and the whole site updates.

## Animation system — where things live
- `src/lib/gsap.js` — single place gsap + ScrollTrigger are imported and
  registered (also globally speeds up all animations under
  `prefers-reduced-motion`).
- `src/hooks/useRevealGroup.js` — `useReveal` (single element) and
  `useRevealGroup` (batched, staggered) scroll-reveal hooks, used by every
  section.
- `src/hooks/useMagnetic.js` + `src/components/Magnetic.jsx` — magnetic hover
  wrapper used on terminal quick-commands and the contact CTA.
- `src/sections/Hero.jsx` — GSAP timeline: split-character title reveal →
  eyebrow/role/summary/stats stagger → terminal entrance → count-up numbers.
- `src/sections/Projects.jsx` — `ProjectCard` does 3D tilt
  (`rotateX`/`rotateY` via `quickTo`) and a cursor-following radial glow using
  a CSS custom property animated by gsap.
- `src/components/Marquee.jsx` — infinite two-direction scrolling skill tag
  rows in the Skills section.
- `src/three/Scene.jsx` — the whole 3D layer; `ScrollTrigger.create` with
  `scrub` drives `scrollState`, read every frame inside `useFrame`.

## Project structure
```
src/
  data.js            ← ALL your content (summary, experience, projects, skills, education)
  App.jsx            ← page shell, scroll/mouse tracking, section order
  index.css          ← global styles, custom scrollbar, cursor blink, etc.
  three/Scene.jsx     ← the Three.js background (particles + wireframe graph)
  components/
    Terminal.jsx      ← the interactive terminal hero
    Nav.jsx           ← sticky responsive nav
    SectionHeading.jsx
  sections/
    Hero.jsx, About.jsx, Experience.jsx, Projects.jsx, Skills.jsx, Contact.jsx
```

## Running it locally
Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173, hot reload
```

## Building for production
```bash
npm run build       # outputs to dist/
npm run preview      # sanity-check the production build locally
```

## Deploying (all free, frontend-only)
- **Vercel**: `npm i -g vercel` → run `vercel` in this folder → follow prompts.
  Or just import the GitHub repo at vercel.com/new — it auto-detects Vite.
- **Netlify**: drag-and-drop the `dist/` folder at app.netlify.com/drop, or
  connect the repo (build command `npm run build`, publish dir `dist`).
- **GitHub Pages**: push this repo, then run
  `npm run build && npx gh-pages -d dist` (after `npm i -D gh-pages`).

## Editing your content
Everything text-based (summary, stats, experience bullets, project
descriptions, skills, education, email/phone/links) lives in `src/data.js`.
You don't need to touch any component file to update copy — just edit the
arrays/objects there and save; Vite hot-reloads instantly.

To add real links: update `profile.links` (linkedin/github/portfolio) and
each project's `link` field in `src/data.js`.

## Tuning the 3D scene
Open `src/three/Scene.jsx`:
- `ParticleField({ count })` — raise/lower particle count for density vs. performance.
- `CompileGraph` — colors are set inline (`#F5A623` amber, `#4FC1CE` cyan);
  `scrollProgress` controls the fade-out as you scroll past the hero;
  `mouse` controls the subtle rotation-follow effect.

## Performance notes
- The 3D scene is intentionally cheap (points + two wireframe meshes, no
  textures/lighting) so it stays smooth on mid-range phones.
- `prefers-reduced-motion` is respected — animations shorten to near-zero
  for users who've asked their OS to reduce motion.
- Production JS bundle is ~305 KB gzipped (mostly three.js) — normal for a
  3D-enabled site and still loads fast on 4G+.

## Suggested next steps
1. Swap the placeholder `#` links in `src/data.js` for your real LinkedIn,
   GitHub, and live project URLs.
2. Add a resume PDF download button in `Contact.jsx` if you want one.
3. Consider adding subtle project screenshots/GIFs to the project cards.
4. If you want a favicon/OG image, drop them in `public/` and reference them
   in `index.html`.
