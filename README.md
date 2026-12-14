# BirdLife Nepal (BCN) — Digital Conservation Platform

Complete website redesign and frontend architecture for **Bird Conservation Nepal (BCN)**, the official **BirdLife International Partner in Nepal** (established 1982).

Designed to unite **cinematic nature-documentary storytelling** with **practical conservation utility** — showcasing Nepal's birds, Important Bird and Biodiversity Areas (IBAs), field programmes, downloadable publications, *Chhimeki Chara* citizen science, membership, donations, and conservation merchandise.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack) · React 19 · TypeScript 5.9
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/postcss`) · selective `shadcn/ui` (`radix-ui`) · `lucide-react`
- **Cinematic Animation:** GSAP 3.15 (`ScrollTrigger`, `SplitText`, `Flip`, `CustomEase`) · `@gsap/react` · Lenis smooth scroll · Motion
- **Forms & Validation:** React Hook Form · Zod v4 · `@hookform/resolvers`
- **Imagery:** Custom **Danphe** hero asset (`public/images/hero/`) + Unsplash (`images.unsplash.com`) + verified BCN assets (`public/images/bcn/`) via `next/image`
- **Package Manager:** `pnpm`

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start local development server (Turbopack)
pnpm dev

# Type-check, lint, and verify production build
pnpm typecheck
pnpm lint
pnpm build
```

### Adding the Custom Danphe Hero Image

Drop your **Danphe (Himalayan Monal / डाँफे)** hero image(s) into:

```text
public/images/hero/
```

> **Media Rule:** Do not use AI-generated images. All supplementary wildlife and Himalayan landscape photography uses verified BCN photography and Unsplash (`images.unsplash.com`).

---

## Documentation Map

### Root Governance
- [AGENTS.md](./AGENTS.md) — Engineering rules, media/fact discipline, and the **20-skill non-colliding routing matrix**
- [BRIEF.md](./BRIEF.md) — Organisational identity, objectives, and audience matrix
- [DESIGN.md](./DESIGN.md) — Typography, colour tokens, centred-logo 4+4 nav, and Homepage Hero direction
- [PROJECT_STATE.md](./PROJECT_STATE.md) — Current phase status, decisions, and next-step checklist
- [CHANGELOG.md](./CHANGELOG.md) — Milestone history

### Technical & Design Specifications (`/docs`)
- [docs/website-redesign-report.md](./docs/website-redesign-report.md) — Full canonical redesign brief
- [docs/REQUIREMENTS.md](./docs/REQUIREMENTS.md) — Sitemap, navigation mapping, and functional page specs
- [docs/SYSTEM_ARCHITECTURE.md](./docs/SYSTEM_ARCHITECTURE.md) — App Router boundaries, typed content layer, and cart persistence
- [docs/TECH_STACK.md](./docs/TECH_STACK.md) — Dependency versions and configuration details
- [docs/ANIMATION_ARCHITECTURE.md](./docs/ANIMATION_ARCHITECTURE.md) — GSAP + Lenis single-RAF architecture and scroll choreography
- [docs/DESIGN_DIRECTION.md](./docs/DESIGN_DIRECTION.md) — Editorial cadence, anti-AI-slop rules, and responsive compositions
- [docs/CONTENT_ARCHITECTURE.md](./docs/CONTENT_ARCHITECTURE.md) — Verified `birdlifenepal.org` factual inventory and schemas
- [docs/IMPLEMENTATION_PLAN.md](./docs/IMPLEMENTATION_PLAN.md) — Step-by-step build sequence (Steps 1–9)
- [docs/QUALITY_ASSURANCE.md](./docs/QUALITY_ASSURANCE.md) — Accessibility, Core Web Vitals, and cross-viewport QA gates

---

## Installed Agent Skills (20 Orthogonal Skills in `.agents/skills/`)

- **Motion & Scroll (8):** `cinematic-gsap-lenis-motion-system`, `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-performance`, `improve-animations`
- **Anti-Slop & Art Direction (3):** `frontend-design`, `antislop`, `stop-slop`
- **Architecture & Stack (5):** `improve-codebase-architecture`, `vercel-react-best-practices`, `vercel-composition-patterns`, `tailwind-4-docs`, `shadcn`
- **Copywriting, Accessibility, CWV & SEO (4):** `copywriting`, `accessibility`, `core-web-vitals`, `seo`
