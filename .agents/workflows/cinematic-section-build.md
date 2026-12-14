---
description: Build a cinematic editorial section or hero for BirdLife Nepal using GSAP, Lenis, and verified photography
---

# Cinematic Section Build Workflow

1. Read [DESIGN.md](../../DESIGN.md), [docs/DESIGN_DIRECTION.md](../../docs/DESIGN_DIRECTION.md), and [docs/ANIMATION_ARCHITECTURE.md](../../docs/ANIMATION_ARCHITECTURE.md).
2. Activate `frontend-design`, `antislop`, and `stop-slop` to verify layout asymmetry, token discipline (`#F5F2EB`, `#0B1912`, `#C87D32`), and natural conservation prose.
3. Source data strictly from `src/lib/content.ts` (`src/data/*.ts`) and photography strictly from `public/images/hero/` (Danphe hero), verified BCN uploads (`public/images/bcn/`), or Unsplash (`images.unsplash.com`). **Never** generate AI images.
4. Keep structural markup in a React Server Component where possible; isolate scroll choreography into a dedicated Client Component using `@gsap/react` (`useGSAP`) + `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
5. Animate compositor-only properties (`x`, `y`, `yPercent`, `scale`, `opacity`, `clipPath`) and verify resting SSR visibility before JS hydration.
