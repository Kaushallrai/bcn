# IMPLEMENTATION_PLAN.md — Step-by-Step Build Roadmap

> Ordered execution sequence for Phase 1 once the user supplies the **Danphe** hero image and signals development kickoff.

---

## Step 0 — Foundation, Stack, Skills & Docs (COMPLETED)
- [x] Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 + `shadcn/ui` primitives + GSAP/ScrollTrigger + Lenis + Motion + RHF + Zod installed via `pnpm`.
- [x] 20 non-colliding skills installed into `.agents/skills/` (`skills-lock.json`).
- [x] Unsplash + BCN `remotePatterns` configured in `next.config.ts`; official BCN brand assets synced (`public/images/bcn/brand/`).
- [x] Complete root & `/docs` specifications authored.

---

## Step 1 — Typed Data Layer & Verified Asset Sync
- Sync remaining verified BCN bird, project, publication, news, and shop photographs into `public/images/bcn/{birds,projects,publications,news,shop}/`.
- Create `src/types/content.ts`, `src/data/{site,birds,projects,news,publications,products,team}.ts`, `src/lib/content.ts`, and `src/lib/validations.ts`.

## Step 2 — Visual Shell, Cart Store & Motion Primitives
- Implement `CartProvider` (`localStorage` persistence + live toast feedback).
- Implement reusable GSAP motion components (`Reveal`, `SplitHeadline`, `ParallaxFrame`) using `useGSAP` + `gsap.matchMedia()`.
- Build the **Centred-Logo 4+4 Navbar** (with top utility micro-bar + accessible mobile `Sheet`) and **Editorial Canopy Footer**.

## Step 3 — Homepage & Cinematic Danphe Hero (Highest Design Priority)
- Integrate user's custom **Danphe** asset (`public/images/hero/`) into `HeroCinematic.tsx` with movie-poster layered HTML typography and multi-plane scroll parallax.
- Build all 10 remaining Homepage storytelling sections with alternating surface cadence and Unsplash + BCN photography.

## Step 4 — Core Conservation & Biodiversity Pages
- Build `/about` (timeline, Mission/Vision/Goal, interactive Council/Staff directory, partners).
- Build `/our-work` (interactive SVG **Nepal Conservation & IBA Map** + filterable project dossiers).
- Build `/birds` (**Birds of Nepal Explorer** with bilingual search & habitat/family/status filters + *Chhimeki Chara* showcase) and `/birds/chhimeki-chara`.
- Build `/news-publications` (`<Suspense>`-safe unified stream with `?type=publications` support, search, and real PDF downloads).
- Build `/get-involved` (`#membership` 5 NPR tiers + validated Membership Application form + volunteer/grant opportunities).

## Step 5 — Commerce, Support, Contact & Legal Pages
- Build `/shop` (9 verified Spiny Babbler merchandise products + category filters + Add to Cart).
- Build `/cart` (quantity controls, item removal, NPR subtotal, Order Enquiry form).
- Build `/donate` (NPR impact presets, official BCN QR code, donor safety rules, Donation Confirmation form).
- Build `/contact` (Lazimpat coordinates/map, phones/emails, validated Contact form).
- Build `/privacy-policy` and `/terms`.

## Step 6 — Reusable Detail Monograph Templates (`generateStaticParams`)
- `/our-work/[slug]` — Project Detail
- `/birds/[slug]` — Individual Bird Profile
- `/news-publications/news/[slug]` — News & Field Story Article
- `/news-publications/publications/[slug]` — Publication Detail & PDF Download
- `/shop/[slug]` — Product Detail with Quantity Selector

## Step 7 — Responsive, Motion & QA Verification
- Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`.
- Audit live browser rendering across `1440×900`, `1280×800`, `768×1024`, and `390×844` plus `prefers-reduced-motion: reduce`.
