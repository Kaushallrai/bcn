# SYSTEM_ARCHITECTURE.md — Frontend & Data Architecture

---

## 1. Architectural Principles

1. **RSC-First Rendering:** Every route `page.tsx` and shared detail template is a **React Server Component (RSC)** by default for zero-bundle static markup, fast LCP, and complete SEO crawlability.
2. **Thin Client Islands:** `'use client'` is pushed strictly to interactive leaves:
   - `SmoothScrollProvider` & GSAP motion wrappers (`HeroCinematic`, `Reveal`, `ParallaxImage`)
   - `Navbar` (scroll state, dropdowns, mobile `Sheet`, live cart count badge)
   - Interactive explorers (`BirdsExplorer`, `NepalConservationMap`, `NewsPublicationsFeed`, `ShopCatalogue`, `TeamDirectory`)
   - `CartProvider` and validated `react-hook-form` forms (`ContactForm`, `MembershipForm`, `DonationForm`, `CartOrderForm`)
3. **Strict Content-Presentation Separation:** Zero domain copy or data arrays hardcoded inside JSX pages. Pages call typed repository helpers in `src/lib/content.ts` backed by `src/data/*.ts`, enabling a 1:1 drop-in swap to Sanity, Payload, or PostgreSQL/Prisma in Phase 3 without rewriting UI components.

---

## 2. Target Directory Structure

```text
bcn/
├── .agents/
│   ├── skills/                 # 20 curated orthogonal skills (tracked in skills-lock.json)
│   └── workflows/              # Project-specific implementation & QA runbooks
├── docs/                       # Canonical product, design, motion & architecture specs
├── public/
│   └── images/
│       ├── hero/               # User's custom Danphe (Himalayan Monal) hero image(s)
│       └── bcn/                # Verified official BCN brand, bird, project, publication & shop assets
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Fonts, global metadata, SmoothScrollProvider & CartProvider
│   │   ├── globals.css         # Tailwind CSS v4 @theme tokens & Lenis/reduced-motion base CSS
│   │   ├── page.tsx            # Homepage (11 editorial sections)
│   │   ├── not-found.tsx       # Editorial 404 page
│   │   ├── about/page.tsx
│   │   ├── our-work/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── birds/
│   │   │   ├── page.tsx
│   │   │   ├── chhimeki-chara/page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── news-publications/
│   │   │   ├── page.tsx
│   │   │   ├── news/[slug]/page.tsx
│   │   │   └── publications/[slug]/page.tsx
│   │   ├── get-involved/page.tsx
│   │   ├── shop/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── cart/page.tsx
│   │   ├── donate/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   └── terms/page.tsx
│   ├── components/
│   │   ├── ui/                 # Radix/shadcn primitives styled with BCN editorial tokens
│   │   ├── providers/          # SmoothScrollProvider, CartProvider
│   │   ├── motion/             # GSAP Reveal, SplitHeadline, ParallaxFrame
│   │   ├── layout/             # Navbar (4+4 centred logo), MobileNavSheet, Footer, PageHero
│   │   ├── home/               # HeroCinematic (Danphe poster) & homepage editorial sections
│   │   ├── birds/              # BirdCard, BirdsExplorer
│   │   ├── work/               # ProjectCard, NepalConservationMap, WorkFilterGrid
│   │   ├── journal/            # ArticleCard, PublicationCard, NewsPublicationsFeed
│   │   ├── shop/               # ProductCard, AddToCartButton, QuantityStepper, CartView
│   │   └── forms/              # ContactForm, MembershipForm, DonationForm, NewsletterForm
│   ├── data/                   # Verified typed BCN datasets (site, birds, projects, news, publications, products, team)
│   ├── lib/
│   │   ├── content.ts          # Async-ready repository accessors & formatNPR()
│   │   ├── validations.ts      # Shared Zod v4 schemas for all forms
│   │   └── utils.ts            # cn() Tailwind class merger
│   └── types/
│       └── content.ts          # Domain TypeScript interfaces
```

---

## 3. Next.js 16 App Router Contracts

### Async Dynamic Route Params
In Next.js 16, `params` and `searchParams` are Promises:

```tsx
type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // ...
}

export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  // ...
}
```

### SSR-Safe Persistent Shopping Cart (`CartProvider`)
- Storage key: `bcn_cart_v1` in `window.localStorage`.
- Initial server render and initial client hydration snapshot both return `[]` (`totalItems = 0`), hydrating stored items inside `useEffect` (or `useSyncExternalStore`) so the header cart badge never causes a React 19 hydration mismatch.
- Mutations (`addItem`, `updateQuantity`, `removeItem`, `clearCart`) validate item slugs against `src/data/products.ts` and compute `subtotalNPR` deterministically from verified product prices.

---

## 4. Phase 3 Backend Readiness

Because all UI components consume domain types from `src/types/content.ts` and fetch records through `src/lib/content.ts`:
- **CMS Migration:** Replace `src/data/*.ts` reads inside `src/lib/content.ts` with Sanity GROQ / Payload / Prisma queries + `revalidateTag`.
- **Payments & Orders:** Attach Next.js Server Actions or Route Handlers (`src/app/api/checkout`, `src/app/api/donations`) directly to the existing Zod schemas in `src/lib/validations.ts` (eSewa / Khalti / ConnectIPS / Stripe).
