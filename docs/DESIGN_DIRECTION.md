# DESIGN_DIRECTION.md — Editorial Composition & Anti-Slop Visual Rules

---

## 1. Anti-AI-Slop Guardrails (Mandatory)

To ensure BirdLife Nepal feels art-directed by a human design studio rather than stamped out by an AI template:

1. **No Generic Card Soup:** Do not build every page as three equal rounded-corner white boxes with centered Lucide icons inside tinted circles.
2. **No Synthetic Colours:** Never introduce neon indigo/violet gradients, generic Tailwind `blue-600`, or pure `#FFFFFF` / `#000000` backgrounds. Stay strictly within the warm field-journal parchment (`#F5F2EB`, `#EAE5D9`, `#FAF8F3`), Himalayan pine canopy (`#0B1912`, `#132A1F`, `#1E4733`), and ochre/crimson accents (`#C87D32`, `#9E3B2B`).
3. **Sharp Editorial Geometry:** Prefer crisp `0px`–`2px` architectural corners on specimen sheets, editorial photography frames, and hairline rules (`1px solid var(--border)`), reserving pill shapes selectively for high-contrast primary actions (such as `Donate`) or taxonomic status tags.
4. **Authentic Bilingual Presence:** Pair English species titles with their Nepali Devanagari vernacular names (`डाँफे`, `मुनाल`, `खरमजुर`, `सारस`, `काँडे भ्याकुर`) and italicized scientific binomials (*Lophophorus impejanus*) — giving the platform unmistakable Nepalese ornithological authority.
5. **Human Conservation Prose (`stop-slop`):** Never use hollow AI filler (*"delve into"*, *"rich tapestry"*, *"testament to"*, *"fostering a brighter tomorrow"*). Write with concrete ecological precision: altitudes, river valleys, districts (Kanchanpur, Ilam, Humla, Gulmi, Dang), species names, and real community practices.

---

## 2. Page-by-Page Layout Diversity

Each destination must have its own distinct editorial silhouette:

- **Homepage (`/`):** Movie-poster full-bleed Danphe Hero -> Asymmetric 5/7 manifesto -> Numbered 6-row/grid hairline field index -> Featured 1+2 conservation programme spread -> Dark nocturnal bird specimen showcase -> Monumental typographic impact ledger -> Wide photojournalism field essay -> Split dispatches & monograph covers -> Triptych participation band -> Ochre/Canopy donation finale.
- **About (`/about`):** Magazine masthead -> Editorial narrative & pull-quote -> Triptych Vision/Mission/Goal -> Vertical 1982–2026 historical timeline -> Tabbed Governance & Field Team directory -> Partner crest ledger.
- **Our Work (`/our-work`):** Landscape introduction -> Interactive SVG **Nepal Conservation & IBA Map** -> Filterable programme dossier cards -> Project detail monograph (`/our-work/[slug]`) with numbered outputs & related PDFs.
- **Birds (`/birds`):** Field-guide specimen masthead -> Flagship spotlight -> Searchable multi-facet **Birds of Nepal Explorer** -> Altitudinal habitat strip (70 m Terai to 5,000 m+ Himalaya) -> Embedded *Chhimeki Chara* citizen-science feature -> Monograph species sheet (`/birds/[slug]`).
- **News & Publications (`/news-publications`):** Cover-story broadsheet lead -> Unified filterable stream differentiating **Editorial Story Cards** from **Tactile Book/Report Cover Cards** with direct PDF download actions.
- **Shop & Cart (`/shop`, `/cart`):** Clean museum-store aesthetic highlighting Spiny Babbler merchandise, clear `NPR` pricing, distraction-free basket table, and transparent Lazimpat office fulfilment summary.
- **Donate (`/donate`):** High-trust split layout pairing real field-impact NPR tiers with BCN's official Scan-to-Pay QR code, anti-fraud donor verification checklist, and receipt confirmation form.

---

## 3. Responsive Composition Rules

- **Large Desktop (`1440px+`):** Generous editorial margins (`max-w-[1380px]`), 12-column asymmetric grids, full 4+4 centred-logo header + top utility micro-bar.
- **Standard Laptop (`1024px–1280px`):** Fluid gap scaling (`gap-4 xl:gap-7`) in the 4+4 navigation so links never collide with the centred BCN logo.
- **Tablet (`768px–1023px`):** Compact 3-slot header (`Menu` | `Centred Logo` | `Cart + Donate`), 2-column specimen/project grids, stacked split narratives.
- **Mobile (`<768px`, tested at `390×844`):** Dedicated vertical movie-poster Hero choreography (focal Danphe never obscured), touch-friendly filter drawers/pills (`>=44px` tap targets), single-column editorial reading measure.
