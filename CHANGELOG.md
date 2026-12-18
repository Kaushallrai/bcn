# CHANGELOG.md — BirdLife Nepal (BCN) Redesign

All notable setup, architectural, design-system, and implementation milestones are recorded in this file.

---

## [0.3.0] — 2026-12-18 — Publications Archive, Global Donate Modal, Get Involved & Editorial Refinements

### Added
- **Pinned Publications Archive (`/publications`):**
  - Optimized all 20 official BCN publication covers to `900×1153` sharp-YUV WebP in `public/images/publications/` (`22.65 MB → 2.40 MB`, 89.4% reduction).
  - Built `PublicationsShowcase.tsx`, `PublicationBookObject.tsx`, `PublicationDetailModal.tsx`, `src/types/publications.ts`, and `src/data/publications.ts` featuring a single pinned `100svh` parchment gallery, `detroit.paris`-inspired escalating 4-to-5 book horizontal scroll physics, tactile bound book geometry (spine crease, ivory fore-edge page block, grounded studio shadow), hover-only folio metadata, `Newsletters ↗` link, rounded ghost `Index` button opening a searchable Publication Index drawer, and full monograph detail modal with verified BCN PDF / Read Online links.
- **Global Donation Modal (`src/components/layout/DonateDialog.tsx`):**
  - Wired to desktop, mobile bar, and mobile drawer `Donate` buttons in `Navbar.tsx`.
  - Fixed-height 3-step flow modeled on the Shop checkout dialog: custom NPR amount + official QR code / Kathmandu office toggle, donor details with rounded ghost `Back` button, and a full-dialog confetti celebration on confirmation.
- **Get Involved — Membership & Events Desk (`/get-involved`):**
  - Built `src/data/membership.ts`, `GetInvolvedClient.tsx`, and `MembershipApplicationDialog.tsx` merging BCN's 5 verified membership tiers (`Student`, `General`, `NBCN`, `Corporate`, `Life`) with a sticky `Events & Notices` bulletin (*Mid-Winter Waterbird Census 2027*, *44th AGM*, *Agriculture Business & Marketing Officer Vacancy*, *BCN Research Grant 2026*), dual-pillar above-the-fold anchor strip with circular ghost down-arrow buttons, interactive notice detail dialog, and fixed-height 3-step membership application modal with celebration.

### Changed
- **News Masthead (`src/components/news/NewsPageClient.tsx`):** Updated `Publications ↗` with underline and arrow styling, and replaced the toggleable search strip with a minimal bottom-border inline search input.
- **Bird Species Index (`src/components/bird-book/SpeciesIndexSheet.tsx`):** Balanced font sizes and row spacing (`68px` rows, `420px` sheet width) for improved legibility alongside the Publication Index.
- **Announcement Banner (`src/components/layout/AnnouncementBanner.tsx`):** Restricted the top announcement strip to render on the homepage (`/`) only.

---

## [0.2.0] — 2026-12-15 — Homepage 3D Transparent-Bird Preloader & Hero Sync

### Added
- **3-Second 3D Transparent-Bird Preloader (`src/components/home/BirdPreloader.tsx` & `src/components/home/birdCanvasRenderer.ts`):**
  - High-DPI HTML5 `<canvas>` overlay (`fixed inset-0 z-[100]`) filling a plain `#FFFFFF` backdrop and punching 100% transparent bird silhouettes via `destination-out` compositing so the live Homepage Danphe hero photograph shines through every flying bird.
  - **17 birds across 11 distinct species** (mixing big broad-winged giants — Himalayan Griffon Vulture, Dalmatian Pelican, Whooper Swan, Great Himalayan Owl, Great Hornbill, Demoiselle Crane — with medium/small birds — Himalayan Monal, Black Kite, Eurasian Hoopoe, Hovering Hummingbird — plus a **7-bird Bar-headed Goose V-formation flock**).
  - **4 distinct camera POV renderers** (`side`, `bottom`, `top`, `diagonal`) with true 3D perspective camera projection `(x, y, z)`, traveling-wave organic wing kinematics, and strict near-plane/time culling so no bird ever gets stuck on screen.
  - **3-stop Hovering Hummingbird → Pure Zoom-In:** Darts and hovers across 3 positions (`Left → Right-Top → Exact Middle`) with rapid shimmering figure-8 wingbeats, then zooms exponentially (`scale → 265`) straight from the center into the Hero image with zero fade-out shortcut.
  - Forces `window.history.scrollRestoration = "manual"`, `window.scrollTo(0, 0)`, and `lenis.scrollTo(0, { immediate: true })` while active so refreshing from lower sections always reveals the Hero Danphe image behind the birds.
  - Full `prefers-reduced-motion: reduce` bypass (both CSS and JS) and automatic unmount + scroll unlock on completion.
- **Synchronized Hero Entrance (`src/components/home/HeroCinematic.tsx`):**
  - Listens for `bcn:preloader-reveal` (with a `3800ms` safety fallback) so `"VOICES OF THE WILD"`, eyebrow copy, bottom HUD, and a subtle `1.08 → 1.0` photo depth settle animate in right as the hummingbird opens into the landscape.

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
