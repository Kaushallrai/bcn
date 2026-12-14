# CHANGELOG.md — BirdLife Nepal (BCN) Redesign

All notable setup, architectural, design-system, and implementation milestones are recorded in this file.

---

## [0.1.0] — 2026-12-15 — Foundation, Stack, Skills & Documentation Setup

### Added
- **Core Application Stack (`pnpm`):**
  - Next.js `16.5.1` (App Router + Turbopack), React `19.3.1`, TypeScript `5.9.3`, ESLint `9.39.5`.
  - Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) with BCN nature & editorial `@theme` tokens (`parchment`, `paper`, `canopy`, `forest`, `ochre`, `crimson`, `ink`, `mist`) and editorial typography variables (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`, `Noto Serif Devanagari`).
  - Cinematic animation stack: `gsap` (`3.15.1`), `@gsap/react` (`2.1.2`), `lenis` (`1.3.30`), and `motion` (`15.0.2`), wired via single-RAF `SmoothScrollProvider` with `prefers-reduced-motion` bypass.
  - Accessible `shadcn/ui` primitives (`Button`, `Badge`, `Input`, `Textarea`, `Label`, `Separator`, `Dialog`, `Sheet`, `Select`) configured with `data-lenis-prevent` and BCN editorial styling.
  - Form & validation stack: `react-hook-form` (`7.93.0`), `zod` (`4.6.7`), `@hookform/resolvers` (`7.0.16`).
- **Media & Brand Asset Pipeline:**
  - Enabled `images.unsplash.com`, `plus.unsplash.com`, and `birdlifenepal.org` in `next.config.ts`.
  - Downloaded authentic BCN brand assets (`logo.png`, `favicon.png`, `qr-code.png`) into `public/images/bcn/brand/`.
  - Prepared `public/images/hero/` directory for the custom **Danphe (Himalayan Monal)** hero asset (strict zero-AI-image policy).
- **20 Non-Colliding Agent Skills (`.agents/skills/` & `skills-lock.json`):**
  - Motion & GSAP/Lenis (8): `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-performance`, `cinematic-gsap-lenis-motion-system`, `improve-animations`.
  - Anti-Slop & Art Direction (3): `frontend-design`, `antislop`, `stop-slop`.
  - Architecture & Stack (5): `improve-codebase-architecture`, `vercel-react-best-practices`, `vercel-composition-patterns`, `tailwind-4-docs`, `shadcn`.
  - Copywriting, Accessibility, CWV & SEO (4): `copywriting`, `accessibility`, `core-web-vitals`, `seo`.
- **Comprehensive Project Documentation & Agent Runbooks:**
  - Root docs: `AGENTS.md`, `BRIEF.md`, `DESIGN.md`, `PROJECT_STATE.md`, `CHANGELOG.md`, `README.md`.
  - `/docs` specifications: `website-redesign-report.md`, `REQUIREMENTS.md`, `SYSTEM_ARCHITECTURE.md`, `TECH_STACK.md`, `ANIMATION_ARCHITECTURE.md`, `DESIGN_DIRECTION.md`, `CONTENT_ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, `QUALITY_ASSURANCE.md`.
  - `.agents/workflows/` runbooks: `cinematic-section-build.md`, `feature-implementation.md`, `animation-polish-audit.md`, `qa-release-check.md`.
