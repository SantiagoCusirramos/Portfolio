# Portfolio: Santiago Cusirramos

🌐 **Live:** https://santiagocusirramos.github.io/Portfolio/

> 🚧 **v0.1: first version.** It will keep changing little by little (screenshots, demos and more sections are on the way).

A personal portfolio built with **Astro**, using the visual style of **404-CORP**: near-black background, cyan and orange accents, Bebas Neue + JetBrains Mono + Syne, a WebGL wave shader, floating stars, scanlines, a glitch title and scroll reveals.

## Stack

- [Astro](https://astro.build/): a static site with no client framework, just a small vanilla script for the effects.
- Deployed to **GitHub Pages** with GitHub Actions on every push to `main`.
- Respects `prefers-reduced-motion`. The custom cursor only appears with a mouse.

## Editing content

All the content lives in **`src/data/site.ts`**: profile, projects, research, experience, what I'm building, and more. To add a project, add an entry to `projects`.

```bash
npm install
npm run dev       # http://localhost:4321/Portfolio/
npm run build     # static output in dist/
```

## Structure

```
src/
  data/site.ts         all the content
  layouts/Base.astro   head, fonts, background effects (shader, stars, cursor, reveal)
  pages/index.astro    the sections
  pages/404.astro      glitch 404 page
  styles/global.css    design tokens and shared styles (from 404-CORP)
design-base/           the original 404-CORP pages by Kevin Guerra (reference)
docs/                  ideas and design system (in Spanish)
```

## Credits

The visual design is based on **404-CORP** by **Kevin Guerra**, used and adapted with his permission. The original pages are kept in `design-base/` along with their git history.
