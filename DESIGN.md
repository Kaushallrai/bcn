# DESIGN.md — Art Direction & Design System Specification

> Visual, typographic, colour, layout, and motion specification for **BirdLife Nepal (BCN)**.

---

## 1. Aesthetic Philosophy

The platform sits at the intersection of three worlds:
1. **Wildlife Documentary Cinematography:** Full-bleed atmospheric scale, layered foreground/background depth, quiet confidence, dramatic natural rim-lighting.
2. **Environmental Monograph & Field Guide:** Hairline editorial rules, coordinate metadata (`27°43′N 85°19′E`), italicized binomial taxonomy (*Lophophorus impejanus*), and authentic Devanagari vernacular names (`डाँफे`, `मुनाल`, `खरमजुर`).
3. **Modern Conservation Institution:** High contrast, generous breathing room, unmistakable calls to action, and zero decorative clutter.

---

## 2. Colour Architecture (Tailwind CSS v4 `@theme`)

| Token | Hex | Role & Usage |
|---|---|---|
| `--color-parchment` | `#F5F2EB` | Primary warm field-journal background (replaces sterile `#FFFFFF`) |
| `--color-parchment-deep` | `#EAE5D9` | Alternating stone/linen editorial section band |
| `--color-paper` | `#FAF8F3` | Elevated specimen cards, drawers, form inputs, publication sheets |
| `--color-canopy` | `#0B1912` | Deep nocturnal Himalayan pine — Hero backdrop, Birds showcase, Footer |
| `--color-canopy-mid` | `#132A1F` | Secondary dark surface for elevated dark cards & interactive map panels |
| `--color-forest` | `#2E6B4E` | Unified institutional conservation green accent (`--color-forest-hover: #24573E`) across Navbar Donate CTA, active toggles, and links |
| `--color-ochre` | `#C87D32` | Himalayan copper-gold accent — **Donate CTA**, focus rings, active indicators |
| `--color-ochre-light` | `#E09B52` | High-contrast ochre highlight on dark `--color-canopy` surfaces |
| `--color-crimson` | `#9E3B2B` | Restrained IUCN Critically Endangered / Threatened status indicator |
| `--color-ink` | `#131A16` | Primary body & display ink on light surfaces (WCAG AAA contrast) |
| `--color-mist` | `#58655E` | Secondary captions, field metadata, subdued labels |

**Hairline Rules:**
- On light parchment: `rgba(19, 26, 22, 0.12)`
- On dark canopy: `rgba(245, 242, 235, 0.14)`

---

## 3. Typography System (`next/font/google`)

| Variable | Typeface | Role | Scale & Tracking |
|---|---|---|---|
| `--font-display` | **Cormorant Garamond** (400–700, normal & italic) | Poster headlines, editorial section titles, pull quotes, impact numerals | Hero: `clamp(3.25rem, 8vw, 8.25rem)`, `leading-[0.92]`, `tracking-[-0.025em]` |
| `--font-sans` | **Plus Jakarta Sans** (400–700) | Body prose, navigation, buttons, form controls, card summaries | Body: `1rem–1.125rem`, `leading-[1.68]`, max measure `65ch` |
| `--font-mono` | **JetBrains Mono** (400–500) | Coordinates, elevation ranges, binomial metadata, dates, NPR prices | `0.75rem`, uppercase `tracking-[0.16em]` for eyebrows |
| `--font-nepali` | **Noto Serif Devanagari** (400, 600) | Authentic Nepali bird names (`डाँफे`, `काँडे भ्याकुर`) and *Chhimeki Chara* (`छिमेकी चरा`) | Paired directly beside English & scientific species names |

---

## 4. Homepage Hero — Movie-Poster Art Direction (Priority #1)

- **Verified Hero Asset:** `public/images/hero/dafhe.png` (`1672 × 941` px, `16:9` widescreen wildlife composition — copied from root `dafhe.png`).
  - **Visual Geometry of `dafhe.png`:**
    - **Focal Subject:** Iridescent male Danphe (*Lophophorus impejanus*) perched on a mossy alpine outcrop at right-centre (`x: 47%–77%`, `y: 22%–88%`), facing right into golden Himalayan sunrise rim-light.
    - **Atmospheric Negative Space:** Deep slate-teal mountain sky (`x: 4%–60%`, `y: 6%–50%`) and mist-filled valley floor, providing natural high-contrast space for light editorial serif typography (`#FAF8F3` & `#E09B52`).
    - **True Depth Layering Option:** A pixel-exact foreground alpha cutout derived directly from `dafhe.png` (no AI image generation) allows the display headline (`z-20`) to span across the Himalayan ridge and pass subtly **behind** the Danphe's crest/back (`z-30`).
- **Supplementary Photography:** High-resolution natural photography from **Unsplash** (`images.unsplash.com`) + verified official BCN assets (`birdlifenepal.org`). **Never use AI-generated images.**
- **Composition Rules:**
  - Full-screen (`min-h-[100svh]`) poster frame.
  - **Do not** trap the headline in a conventional left-aligned SaaS column.
  - Span monumental HTML display typography (`"Protecting the voices of the wild."`) across the upper-centre/left atmospheric sky, interacting spatially with the Danphe crest and snow peak.
  - Lower editorial poster bar (`z-40`) carries concise supporting copy, **Primary CTA** (*Explore Our Work* -> `/our-work`), **Secondary CTA** (*Discover Nepal's Birds* -> `/birds`), and a specimen caption (*डाँफे · Himalayan Monal · Lophophorus impejanus*).
  - On mobile (`<768px`), crop focal point (`object-[62%_center]`) so the Danphe and sunlit Himalayan peak stay prominent while headline and touch CTAs stack cleanly without obscuring the bird.

---

## 5. Centred-Logo 4+4 Navigation Architecture

- **Desktop (`>=1024px`) — Single Floating Cinema Navbar (Zero Double Bar):**
  - **Grid (`grid-cols-[1fr_auto_1fr]`):**
    - **Left (4):** `About` (`/about`) · `Birds` (`/birds`) · `Projects` (`/our-work`) · `News` (`/news-publications`)
    - **Centre:** Official BCN Logo (`public/images/bcn/brand/logo.png`)
    - **Right (4 + Cart Icon):** `Get Involved` (`/get-involved`, covering Membership & Volunteering) · `Shop` (`/shop`) · `Contact` (`/contact`) · **`Donate`** (`/donate` — distinct `--color-ochre` CTA) + compact Cart icon badge (`/cart`)
- **Tablet & Mobile (`<1024px`):**
  - Compact 3-slot header: `[Menu Button]` — `[Centred BCN Logo]` — `[Cart Badge + Donate CTA]`, opening a full-height accessible editorial navigation sheet (`Sheet`).

---

## 6. Section & Page Rhythm (Anti-Repetition Rules)

Never render three consecutive sections using the same card grid on the same background colour. Alternate both **surface temperature** and **structural cadence**:
1. Full-bleed dark canopy poster (`--color-canopy`)
2. Asymmetric 5/7 editorial manifesto split (`--color-parchment`)
3. Numbered hairline field-ledger index (`--color-parchment-deep`)
4. Magazine feature showcase (`--color-paper` / asymmetric 1-featured + 2-stacked)
5. Nocturnal specimen gallery (`--color-canopy`)
6. Monumental typographic impact ledger (`--color-parchment`)
7. Wide-aspect photojournalism essay (`--color-parchment-deep`)
