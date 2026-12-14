# REQUIREMENTS.md — Functional & Information Architecture Specification

---

## 1. Consolidated Route Table

| Route | Page Title / Role | Rendering Mode | Key Interactive Capabilities |
|---|---|---|---|
| `/` | Homepage (11 Editorial Sections) | RSC + Client motion islands | Layered Danphe Hero parallax, featured birds/projects, newsletter sign-up |
| `/about` | About BirdLife Nepal (BCN) | RSC + Team tab switcher | 1982–2026 timeline, Executive Council (12) vs Staff (25) switcher |
| `/our-work` | Our Work & Conservation Projects | RSC + Client filters & IBA map | Category/landscape filter, interactive Nepal IBA hotspot map |
| `/our-work/[slug]` | Project Detail Template | Static SSG (`generateStaticParams`) | Outputs ledger, image gallery, related PDFs, sibling projects |
| `/birds` | Birds of Nepal & Chhimeki Chara Hub | RSC + Client Birds Explorer | Live search (English/Nepali/Binomial) + Family/Habitat/Status/Residency filters |
| `/birds/[slug]` | Species Monograph Profile | Static SSG (`generateStaticParams`) | Bilingual Devanagari header, taxonomy strip, threats, prev/next species |
| `/birds/chhimeki-chara` | Chhimeki Chara Citizen Science | Static RSC | Campaign explainer, participation guide, external link to `chhimekichara.netlify.app` |
| `/news-publications` | Consolidated News & Publications | RSC + `<Suspense>` filter bar | URL-synced `?type=publications` filter, search, real PDF downloads |
| `/news-publications/news/[slug]` | News & Field Story Detail | Static SSG (`generateStaticParams`) | Editorial longform layout, gallery/links, related stories |
| `/news-publications/publications/[slug]` | Publication & Monograph Detail | Static SSG (`generateStaticParams`) | Book cover showcase, metadata ledger, verified PDF download |
| `/get-involved` | Membership, Volunteering & Grants | RSC + Client RHF/Zod form | `#membership` 5 verified NPR tiers, Membership Application form, active notices |
| `/shop` | Conservation Merchandise Shop | RSC + Client filter & Cart trigger | Category filter, verified NPR prices, instant Add to Cart feedback |
| `/shop/[slug]` | Product Detail Template | Static SSG (`generateStaticParams`) | Quantity stepper (`1..10`), Add to Cart, Spiny Babbler impact note |
| `/cart` | Shopping Basket & Order Summary | Client state (`localStorage`) | Quantity `- / +`, remove item, NPR subtotal, validated Order Enquiry form |
| `/donate` | Support Bird Conservation Nepal | RSC + Client RHF/Zod form | NPR impact presets + custom amount, official BCN QR code, safety checklist, receipt form |
| `/contact` | Kathmandu Office & Enquiries | RSC + Client RHF/Zod form | Lazimpat address/map (`27.7185, 85.3209`), phones/emails, validated enquiry form |
| `/privacy-policy` | Privacy Policy (Web & Chhimeki Chara) | Static RSC | Preserves verified BCN & Chhimeki Chara App privacy disclosures |
| `/terms` | Terms and Conditions | Static RSC | Copyright notice, membership, donation, and merchandise enquiry terms |

---

## 2. Navigation Contract (Centred-Logo 4+4 Layout)

To honour Section 2.2 of the report without duplicating content systems or crowding `1280px` laptop screens:

### Desktop Header (`>=1024px`) — Single Floating 4+4 Navbar
- **Left 4:**
  1. `About` -> `/about`
  2. `Birds` -> `/birds`
  3. `Projects` -> `/our-work`
  4. `News` -> `/news-publications` (consolidated News & Publications)
- **Centre:** Official BCN Logo (`public/images/bcn/brand/logo.png`) linking to `/`
- **Right 4 + Cart Icon:**
  1. `Get Involved` -> `/get-involved` (consolidated Membership, Volunteering & Opportunities)
  2. `Shop` -> `/shop`
  3. `Contact` -> `/contact`
  4. `Donate` -> `/donate` (distinctive `--color-ochre` primary CTA)
  - Plus compact `Cart` bag icon with live item count badge (`/cart`) inline on the right edge.

### Mobile & Tablet Header (`<1024px`)
- `[Menu Trigger]` — `[Centred BCN Logo]` — `[Cart Badge + Donate Pill]`
- Opens full-height accessible `Sheet` drawer containing all consolidated destinations, *Chhimeki Chara* badge link, Shop, Cart, Donate, and Kathmandu office phone/email.

---

## 3. Functional Acceptance Criteria

1. **Birds Explorer (`/birds`):**
   - Filters only expose facets backed by real records (`Family`, `Habitat`, `Conservation Status`, `Residency`).
   - Instant zero-result recovery button (*Reset all filters*).
2. **Unified News & Publications (`/news-publications`):**
   - Navigating via `Resources` (`/news-publications?type=publications`) pre-filters to publications/checklists/reports; navigating via `News` (`/news-publications`) shows the unified editorial feed.
   - Wrapped in `<Suspense>` so `next build` statically pre-renders cleanly.
3. **Real Frontend Cart (`CartProvider` + `/cart`):**
   - Persists across reloads under `localStorage` key `bcn_cart_v1` with zero SSR hydration mismatch.
   - Supports adding from `/shop` cards or `/shop/[slug]` (with chosen quantity), incrementing/decrementing quantity, removing items, clearing basket, live NPR subtotal formatting (`NPR 2,500`), and submitting a validated order summary enquiry for Lazimpat office fulfilment.
4. **Validated Forms (`react-hook-form` + `zod`):**
   - **Contact Form (`/contact`):** Name, email, phone, subject, message, honeypot field, inline accessible errors, confirmation state.
   - **Membership Application (`/get-involved#membership`):** Tier selector (`Student NPR 200` to `Life NPR 7,000`), title, full name, DOB, address, phone, email, conditional organisation fields for Corporate/NBCN tiers.
   - **Donation Confirmation (`/donate`):** Preset or custom NPR amount, donor contact info, payment mode (`QR Code Scan` or `In-Office / Enquiry`), transaction reference or pledge toggle, clear confirmation without simulating fake card payment.
