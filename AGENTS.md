# AGENTS.md — Engineering, Art Direction & Skill Governance

> Authoritative operating rules for all AI coding agents and contributors working on the **BirdLife Nepal / Bird Conservation Nepal (BCN)** website redesign.

---

## 1. Project Identity & Core Mandate

- **Organisation:** **Bird Conservation Nepal (BCN)** — the official **BirdLife International Partner in Nepal** (established 1982, Lazimpat, Kathmandu).
- **Creative North Star:** Combine the **visual emotion of a wildlife documentary & environmental monograph** (*BBC Earth*, *bioGraphic*, *Emergence Magazine*) with the **practical clarity of an established conservation institution**.
- **Anti-Positioning:** Never build generic NGO templates, SaaS purple-gradient cards, three-icon marketing boxes, or fabricated conservation statistics.
- **Canonical Sources of Truth:**
  - Product & IA spec: [docs/website-redesign-report.md](./docs/website-redesign-report.md) and [docs/REQUIREMENTS.md](./docs/REQUIREMENTS.md)
  - Verified organisational data: [docs/CONTENT_ARCHITECTURE.md](./docs/CONTENT_ARCHITECTURE.md)
  - Visual & typographic tokens: [DESIGN.md](./DESIGN.md) and [docs/DESIGN_DIRECTION.md](./docs/DESIGN_DIRECTION.md)
  - Motion engineering: [docs/ANIMATION_ARCHITECTURE.md](./docs/ANIMATION_ARCHITECTURE.md)
  - Technical & RSC architecture: [docs/SYSTEM_ARCHITECTURE.md](./docs/SYSTEM_ARCHITECTURE.md)
  - Live phase status: [PROJECT_STATE.md](./PROJECT_STATE.md)

---

## 2. Non-Negotiable Media & Fact Discipline

1. **Zero AI-Generated Imagery:** Do **not** invoke AI image generators for wildlife, birds, landscapes, or people.
2. **Hero Danphe Asset:** The Homepage Hero is built around the user's custom **Danphe (Himalayan Monal / डाँफे)** photography placed in `public/images/hero/`.
3. **Photography Sources:** Use only:
   - User-provided photography in `public/images/hero/` and `public/images/`
   - Authentic BCN assets synced from `https://birdlifenepal.org/public/uploads/`
   - High-resolution natural photography from **Unsplash** (`images.unsplash.com`, configured in `next.config.ts`)
4. **Verified Facts Only:** Every organisational statistic, species status, project achievement, NPR price, publication PDF, team member, and contact detail must come from verified BCN records in [docs/CONTENT_ARCHITECTURE.md](./docs/CONTENT_ARCHITECTURE.md). Where a metric is unverified, mark it as an explicit placeholder requiring BCN confirmation.

---

## 3. Curated 20-Skill Routing Matrix (Zero-Collision Architecture)

Exactly **20 orthogonal skills** are installed in `.agents/skills/` (tracked in [skills-lock.json](./skills-lock.json)). To prevent conflicting instructions, each skill owns a strict domain boundary and precedence tier:

### Tier A — Cinematic Motion & Scroll Choreography (8 Skills)

| Skill | Exclusive Responsibility | Boundary / Non-Collision Rule |
|---|---|---|
| `cinematic-gsap-lenis-motion-system` | Macro scroll storytelling architecture bridging Lenis smooth scroll + GSAP | Defer React hook lifecycle to `gsap-react`; keep single RAF driver via `gsap.ticker` |
| `gsap-react` | `@gsap/react` `useGSAP()` scoping, refs, context-safe event handlers, unmount cleanup | Always wrap GSAP code in Next.js Client Components with `useGSAP` |
| `gsap-core` | Core tweens (`to`, `from`, `fromTo`), easing, stagger, `gsap.matchMedia()` | Use `gsap.matchMedia()` for responsive & `prefers-reduced-motion` gating |
| `gsap-scrolltrigger` | Scroll-linked parallax, section pinning, scrub timelines, `ScrollTrigger.refresh()` | Never combine `autoRaf: true` on Lenis with `ScrollTrigger` |
| `gsap-timeline` | Multi-layer keyframe choreography (e.g., Homepage Hero layered entrance) | Use position parameters; avoid nested `ScrollTrigger` inside child timelines |
| `gsap-plugins` | `SplitText` editorial headline reveals, `Flip` filter transitions, `CustomEase` | Revert `SplitText` instances inside `useGSAP` cleanup / `matchMedia` |
| `gsap-performance` | Compositor-only transforms (`x`, `y`, `scale`, `opacity`, `clipPath`), batching | Overrides any suggestion that animates `top`, `left`, `width`, `height`, or heavy `filter: blur()` on scroll |
| `improve-animations` | UI micro-interactions: button press, nav links, cart drawer, hover curves | Applies to CSS/`motion` UI controls (<300ms); macro scroll belongs to GSAP |

### Tier B — Anti-AI-Slop & Editorial Visual Direction (3 Skills)

| Skill | Exclusive Responsibility | Boundary / Non-Collision Rule |
|---|---|---|
| `frontend-design` | Bespoke art direction, asymmetric editorial layouts, poster hierarchy | Project tokens in [DESIGN.md](./DESIGN.md) (`#F5F2EB`, `#0B1912`, `#C87D32`, Cormorant + Jakarta) take precedence over generic examples |
| `antislop` | UI & code hygiene guardrail: eliminates generic SaaS layouts, cliché badges, and useless AI code comments | Governs UI patterns & code comments; prose style defers to `stop-slop` |
| `stop-slop` | Editorial prose hygiene: bans robotic AI vocabulary (*"delve"*, *"tapestry"*, *"testament"*, formulaic triads) | Governs sentence-level prose quality; page conversion structure defers to `copywriting` |

### Tier C — Stack & Codebase Architecture (5 Skills)

| Skill | Exclusive Responsibility | Boundary / Non-Collision Rule |
|---|---|---|
| `improve-codebase-architecture` | Deep modules, strict separation of `src/types` + `src/data` + `src/lib` from UI components | Governs module boundaries & CMS-ready repository pattern |
| `vercel-react-best-practices` | Next.js 16 App Router RSC boundaries, async `params`, `<Suspense>`, bundle size | Server Components by default; `'use client'` only at interactive/animation leaves |
| `vercel-composition-patterns` | Compound React 19 components, context providers (`CartProvider`), slot patterns | Prevents boolean-prop sprawl in cards and detail templates |
| `tailwind-4-docs` | Tailwind CSS v4 `@import "tailwindcss"` and `@theme inline` syntax | Never create a legacy `tailwind.config.js` or v3 `@tailwind` directives |
| `shadcn` | Accessible Radix-backed `src/components/ui/*` primitives (`Dialog`, `Sheet`, `Select`) | Style primitives using BCN's editorial tokens, never default generic shadcn gray |

### Tier D — Copywriting, Accessibility, Performance & SEO (4 Skills)

| Skill | Exclusive Responsibility | Boundary / Non-Collision Rule |
|---|---|---|
| `copywriting` | Narrative clarity, headline hierarchy, donation/membership value framing, CTAs | Structure with `copywriting`, then polish language through `stop-slop` |
| `accessibility` | WCAG 2.2 AA contrast, semantic landmarks, keyboard focus, ARIA, `prefers-reduced-motion` | Overrides purely decorative visual choices if contrast or keyboard access fails |
| `core-web-vitals` | LCP (`next/image` `priority` + `sizes`), zero CLS, low INP | Governs media loading & layout stability |
| `seo` | Next.js Metadata API, OpenGraph, semantic headings, clean slugs, structured data | Governs discoverability across species, project, article, and publication routes |

---

## 4. Technical Guardrails (Next.js 16 + Tailwind v4 + GSAP + Lenis)

1. **Next.js 16 Dynamic Params:** Always type dynamic route props as `params: Promise<{ slug: string }>` (and `searchParams: Promise<...>`) and `await` them in both `page.tsx` and `generateMetadata`.
2. **`useSearchParams` Suspense Rule:** Any client component reading `useSearchParams()` (e.g., `/news-publications?type=publications`) MUST be wrapped in `<Suspense>` so static builds (`pnpm build`) succeed cleanly.
3. **Progressive Enhancement in GSAP:** Never hardcode `opacity-0` in static SSR classes without ensuring visibility when `prefers-reduced-motion: reduce` is active or before JS hydration. Use `gsap.from()` inside `useGSAP` + `gsap.matchMedia()`.
4. **Lenis Modal Escape:** Any scrollable overlay, drawer, or modal (`SheetContent`, `DialogContent`, `SelectContent`) must carry `data-lenis-prevent`.
5. **Phase Gate Compliance:** Check [PROJECT_STATE.md](./PROJECT_STATE.md) before starting new implementation phases, and run `pnpm typecheck && pnpm lint && pnpm build` before closing any development milestone.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
