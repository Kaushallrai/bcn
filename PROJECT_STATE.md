# PROJECT_STATE.md — Live Project State & Phase Tracker

**Last Updated:** 2026-12-16  
**Current Phase:** **Phase 2 In Progress — Homepage Shell, Birds Monograph Book, Conservation Projects Satellite Atlas & Editorial Work List Live**

---

## 1. Completed Setup Milestones

- [x] **Repository & Live BCN Audit:** Audited workspace `/Users/kaushalrai/Documents/projects/bcn` and live reference website `https://www.birdlifenepal.org/` across all primary routes (`/about`, `/birds`, `/chhimekichara`, `/projects`, `/publication`, `/news`, `/shop`, `/donate`, `/member`, `/contact`, `/team_member/*`, `/privacy-policy`).
- [x] **Tech Stack Installation (`pnpm`):**
  - Next.js `16.5.1` (App Router + Turbopack) + React `19.3.1` + TypeScript `5.9.3`
  - Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) configured with BCN nature & editorial design tokens in [src/app/globals.css](./src/app/globals.css)
  - Animation engine: `gsap` (`3.15.1`), `@gsap/react` (`2.1.2`), `lenis` (`1.3.30`), and `motion` (`15.0.2`), wired with a single-RAF `SmoothScrollProvider` respecting `prefers-reduced-motion`
  - UI primitives: `shadcn/ui` configuration ([components.json](./components.json)), `radix-ui`, `lucide-react`, and core editorial UI components (`Button`, `Badge`, `Input`, `Textarea`, `Label`, `Separator`, `Dialog`, `Sheet`, `Select`)
  - Forms & validation: `react-hook-form` (`7.93.0`), `zod` (`4.6.7`), `@hookform/resolvers` (`7.0.16`)
- [x] **Media Pipeline Configured (Unsplash + User Danphe Hero):**
  - Configured `images.unsplash.com`, `plus.unsplash.com`, and `birdlifenepal.org` in [next.config.ts](./next.config.ts).
  - Synced authentic BCN brand assets (`logo.png`, `favicon.png`, `qr-code.png`) to `public/images/bcn/brand/`.
  - Prepared `public/images/hero/dafhe.png` (`1672 × 941` px, copied from workspace `dafhe.png` and visually audited) for the Homepage Hero, alongside Unsplash (`images.unsplash.com`) and verified BCN assets (zero AI image generation).
- [x] **Curated 20 Non-Colliding Skills Installed (`.agents/skills/` + `skills-lock.json`):**
  - **Animation (8):** `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-performance`, `cinematic-gsap-lenis-motion-system`, `improve-animations`
  - **Anti-Slop & Art Direction (3):** `frontend-design`, `antislop`, `stop-slop`
  - **Architecture & Stack (5):** `improve-codebase-architecture`, `vercel-react-best-practices`, `vercel-composition-patterns`, `tailwind-4-docs`, `shadcn`
  - **Copywriting, Accessibility, CWV & SEO (4):** `copywriting`, `accessibility`, `core-web-vitals`, `seo`
- [x] **Complete Documentation Suite & Workflows:**
  - Root governance: [AGENTS.md](./AGENTS.md), [BRIEF.md](./BRIEF.md), [DESIGN.md](./DESIGN.md), [PROJECT_STATE.md](./PROJECT_STATE.md), [CHANGELOG.md](./CHANGELOG.md), [README.md](./README.md)
  - Deep specs in `/docs`: `website-redesign-report.md`, `REQUIREMENTS.md`, `SYSTEM_ARCHITECTURE.md`, `TECH_STACK.md`, `ANIMATION_ARCHITECTURE.md`, `DESIGN_DIRECTION.md`, `CONTENT_ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, `QUALITY_ASSURANCE.md`
  - Agent workflows in `.agents/workflows/`: `cinematic-section-build.md`, `feature-implementation.md`, `animation-polish-audit.md`, `qa-release-check.md`
- [x] **Phase 1 Core Shell, Hero & 3D Bird Preloader:**
  - Centred-logo 4+4 `Navbar` (`src/components/layout/Navbar.tsx`) and editorial `Footer` (`src/components/layout/Footer.tsx`).
  - Layered movie-poster Danphe `HeroCinematic` (`src/components/home/HeroCinematic.tsx`) with foreground cutout depth, `mix-blend-difference` split typography, scroll parallax, and pointer drift.
  - 3-second 3D transparent-bird Canvas preloader (`src/components/home/BirdPreloader.tsx` + `src/components/home/birdCanvasRenderer.ts`) with 17 birds across 11 species + 7-bird V-flock, 4 camera POVs, 3-stop hovering hummingbird zoom-in, and refresh scroll-to-top lock.
  - `/contact` page (`src/app/contact/`).
- [x] **Phase 2 Birds Monograph, Projects Atlas & Performance Pass:**
  - `/birds` interactive 101-species monograph book (`src/components/bird-book/*`) with rock-steady reading stage (hover tilt & parallax removed), 3D page-turn animation, acoustic call synthesis, and fold-out 77-district Nepal distribution map, plus 22 static `/birds/[slug]` species profile pages.
  - `/our-work` Conservation Projects Explorer (`src/components/projects/*`): full-page geo-aligned Esri World Imagery satellite map (`public/images/maps/nepal-satellite-full.jpg`, exact `EPSG:4326` alignment to 77 official MOFAGA districts), frosted-border zoom controls, bordered pulsing pins, and URL-synced **Map / List** toggle (`?view=map|list`) with a minimal editorial `ProjectListView` and pinned Map View (footer rendered in List View only).
  - Unified site-wide green accent (`--color-forest: #2e6b4e`, `--color-forest-hover: #24573e`) in `src/app/globals.css` and section-aware dynamic `Navbar` (`data-nav-theme="dark" | "light"` switching between Canopy Glass and Parchment Glass).
  - Glass & `MorphingDialog` GPU optimization pass: capped `backdrop-filter` blur at `10px` (`backdrop-blur-md`) without `saturate(180%)`, removed full-screen modal backdrop blur, added `transform-gpu`, and consolidated `ProjectListView` to 1 `MorphingDialog` per project row.

---

## 2. Recorded Architectural & Product Decisions

| ID | Decision | Rationale | Status |
|---|---|---|---|
| **DEC-01** | **Zero AI-Generated Images** — Use user's Danphe hero image + Unsplash + authentic BCN assets | Preserves photographic authenticity for a wildlife conservation authority | Locked (User Directive) |
| **DEC-02** | **Setup-First Phase Gate** — Complete stack, skills, and docs before building pages | Ensures clean foundation, non-colliding skills, and user asset placement first | Locked (User Directive) |
| **DEC-03** | **Single-RAF Lenis + GSAP `gsap.ticker` Bridge** (`autoRaf: false`) | Prevents double-frame scroll jitter and keeps `ScrollTrigger` pixel-locked | Locked |
| **DEC-04** | **Centred-Logo 4+4 Desktop Nav + Slim Top Utility Bar** | Satisfies the exact 4+4 link spec around BCN's crest while giving `Shop` & `Cart` breathing room at `1280px` | Locked |
| **DEC-05** | **Typed Local Content Layer (`src/types` + `src/data` + `src/lib`)** | Keeps verified BCN content decoupled from JSX for effortless Phase 3 CMS migration | Locked |

---

## 3. Ready for Next Phase (When User Gives the Green Light)

1. Drop the custom **Danphe** hero image into `public/images/hero/` (or share its filename/layering preference).
2. Begin **Step 1 of Development** ([docs/IMPLEMENTATION_PLAN.md](./docs/IMPLEMENTATION_PLAN.md)): Typed BCN content layer -> Centred-Logo Navbar & Editorial Footer -> Cinematic Layered Danphe Homepage Hero & 11-section Homepage -> Core Pages -> Commerce/Support -> Detail Templates -> QA.
