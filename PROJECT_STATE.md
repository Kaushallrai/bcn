# PROJECT_STATE.md — Live Project State & Phase Tracker

**Last Updated:** 2026-12-18  
**Current Phase:** **Phase 2 Complete — Core Pages Live (Homepage, Birds Monograph, Projects Atlas, News, Publications Archive, Get Involved & Membership, Shop, Contact & Global Donate Modal)**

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
- [x] **Phase 2 Core Editorial, Commerce & Support Pages (`/shop`, `/news`, `/publications`, `/get-involved`, Global `DonateDialog`):**
  - `/shop` Conservation Shop (`src/components/shop/*`) with interactive cart drawer, multi-step checkout dialog (customer details, QR/COD/pickup payment, confirmation), and toast notifications.
  - `/news` & `/news/[slug]` BirdLife News Broadsheet (`src/components/news/*`, `src/data/newsArticles.ts`) with GSAP editorial choreography, underlined `Publications ↗` link, and minimal bottom-border inline search bar.
  - `/publications` Pinned Monograph Archive (`src/components/publications/*`, `src/data/publications.ts`, `public/images/publications/*.webp`): 20 official BCN covers optimized to sharp-YUV `900×1153` WebP (`22.65 MB → 2.40 MB`), single pinned `100svh` Swiss-editorial showcase with `detroit.paris`-inspired escalating 4-to-5 book scroll physics, studio-lit physical bound book styling, hover-only metadata tags, searchable `Publication Index` drawer, and interactive detail modal with verified PDF/Read Online links.
  - `/get-involved` Membership & Events Desk (`src/components/get-involved/*`, `src/data/membership.ts`): dual-pillar above-the-fold signpost strip with circular ghost down-arrow buttons, side-by-side 7/5 layout pairing the 5 verified membership tiers (`Student`, `General`, `NBCN`, `Corporate`, `Life`) and `MembershipApplicationDialog` with a sticky `Events & Notices` bulletin (*Mid-Winter Waterbird Census 2027*, *44th AGM*, *Vacancy*, *BCN Research Grant 2026*) and notice detail dialog.
  - Global `DonateDialog` (`src/components/layout/DonateDialog.tsx`) wired to all `Navbar` Donate buttons: fixed-height 3-step modal (custom NPR amount + official QR/office toggle, donor details with `Back` button, and full-dialog confetti celebration on confirmation).
  - Scoped `AnnouncementBanner` (`src/components/layout/AnnouncementBanner.tsx`) to render on the homepage (`/`) only, and balanced typography in `SpeciesIndexSheet.tsx`.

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

## 3. Next Milestones

1. Build `/about` institutional history, governance council, and staff directory page (using verified records in `docs/CONTENT_ARCHITECTURE.md`).
2. Complete full 11-section Homepage continuation below `HeroCinematic`.
3. Run final cross-breakpoint accessibility, Core Web Vitals, and SEO QA pass before launch.
