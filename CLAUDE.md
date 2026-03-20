# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `pnpm dev` — start Vite dev server (http://localhost:5173)
- `pnpm build` — type-check with `tsc -b` then build for production
- `pnpm lint` — run ESLint across the project
- `pnpm preview` — preview the production build locally

## Architecture

Single-page personal portfolio built with **React 19 + Vite 8 + TypeScript + Tailwind CSS v4**. No router — all sections render in `App.tsx` with smooth-scroll navigation via anchor links.

### Key patterns

- **Tailwind CSS v4** with `@tailwindcss/vite` plugin. All styling is done via utility classes in JSX. Never use inline styles.
- **Theme tokens** (custom colors, fonts, spacing, animations) are defined in `src/styles/app.css` using Tailwind v4's `@theme` directive. Custom color names like `bg-primary`, `accent`, `text-muted`, etc. are used throughout.
- **Content is data-driven**: all portfolio text lives in `src/data/content.ts` with typed interfaces. Components consume this data — update content there, not in JSX.
- **Scroll animations** use a shared `useScrollReveal` hook (IntersectionObserver) that adds a `visible` CSS class. The global animation classes (`reveal`, `reveal-stagger`) are defined in `src/styles/app.css` outside Tailwind layers since they're toggled by JS.
- **`useActiveSection` hook** tracks which section is in the viewport for navbar highlight state.
- **Icons** are inline SVG components in `src/components/Icons.tsx` — no icon library dependency.

### Styling conventions

- Single CSS file: `src/styles/app.css` (Tailwind imports, theme, base overrides, scroll-reveal classes)
- Each component lives in its own directory: `ComponentName/ComponentName.tsx` (no separate CSS files)
- Dark theme with cyan accent (`--color-accent: #00d4ff`) and purple secondary (`--color-accent-secondary: #7c3aed`)
- Mobile-first responsive: base classes are mobile, `md:` prefix for tablet (768px), `lg:` for desktop (1024px)
