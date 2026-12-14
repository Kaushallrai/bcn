# QUALITY_ASSURANCE.md — Engineering, Accessibility & Visual QA Checklist

---

## 1. Automated Build & Type Gates

Every milestone must pass all three commands with zero errors:

```bash
pnpm typecheck   # tsc --noEmit (strict TypeScript, Next.js 16 async route types)
pnpm lint        # ESLint 9 + eslint-config-next (core-web-vitals + typescript)
pnpm build       # Full production SSG/SSR compilation & Suspense verification
```

---

## 2. Visual & Responsive Matrix

| Viewport | Dimensions | Critical Checks |
|---|---|---|
| **Large Desktop** | `1440 × 900` | Danphe Hero poster balance, layered headline legibility, asymmetric editorial rhythm |
| **Compact Laptop** | `1280 × 800` | Zero collision in the 4+4 centred-logo header; Donate CTA & Cart badge clearly separated |
| **Tablet** | `768 × 1024` | Compact 3-slot header, 2-column grids, interactive Nepal IBA map touch usability |
| **Mobile** | `390 × 844` | Vertical Hero composition (Danphe focal point unobstructed), mobile `Sheet` nav, `>=44px` tap targets, zero horizontal overflow |

---

## 3. Functional & Interaction Verification

- [ ] **Navigation:** All 8 primary links around the centred BCN logo resolve cleanly (`Projects` -> `/our-work`, `Resources` -> `/news-publications?type=publications`, `Membership` -> `/get-involved#membership`).
- [ ] **Birds Explorer:** Search matches English, Nepali Devanagari (`डाँफे`), and scientific names; filters combine accurately; empty state resets cleanly.
- [ ] **Publications:** Every verified PDF link opens/downloads the real BCN PDF; unavailable archive items display a clear office-request state.
- [ ] **Shopping Cart:** Adding items from `/shop` and `/shop/[slug]` updates header badge immediately, persists across page refresh, calculates `NPR` subtotals accurately, and clears/submits cleanly.
- [ ] **Forms:** Contact, Membership, Donation, and Cart Order forms validate with Zod v4, display accessible field errors, and present honest non-fabricated confirmation states.

---

## 4. Accessibility & Core Web Vitals

- [ ] **WCAG 2.2 AA Contrast:** Text over hero/landscape photography protected by subtle tonal scrims (`>=4.5:1` for body copy, `>=3:1` for display text).
- [ ] **Keyboard & Screen Reader:** Visible `--color-ochre` `:focus-visible` outlines, skip-to-content link, semantic `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`, descriptive `alt` text on every bird and fieldwork photograph.
- [ ] **Reduced Motion:** Enabling `prefers-reduced-motion: reduce` disables Lenis inertial hijack and skips GSAP movement while keeping 100% of content visible.
- [ ] **Media Performance:** Hero uses `priority` + explicit `sizes`; below-the-fold `next/image` components lazy-load cleanly with zero layout shift (`CLS < 0.05`).
