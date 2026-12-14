---
description: Run full build, accessibility, SEO, Core Web Vitals, and cross-viewport verification
---

# QA & Release Verification Workflow

1. Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` — resolve all TypeScript, ESLint, and static pre-render errors.
2. Activate `accessibility`, `core-web-vitals`, and `seo` skills to audit landmarks, focus states, image `alt` text, LCP `priority`/`sizes`, and route metadata.
3. Verify live rendering across `1440×900`, `1280×800` (checking 4+4 centred-logo header spacing), `768×1024`, and `390×844` mobile viewports.
4. Confirm zero broken images (`naturalWidth > 0`), zero console errors, functional cart persistence, and working PDF publication downloads.
5. Update [PROJECT_STATE.md](../../PROJECT_STATE.md) and [CHANGELOG.md](../../CHANGELOG.md) with validation results.
