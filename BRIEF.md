# BRIEF.md — BirdLife Nepal (BCN) Redesign Brief

## 1. Organisational Overview

- **Official Name:** Bird Conservation Nepal (BCN)
- **Public / Partnership Identity:** BirdLife Nepal — Official **BirdLife International Partner in Nepal**
- **Founded:** 1982
- **Headquarters:** Uttardhoka, Lazimpat, P.O. Box 12465, Kathmandu, Nepal
- **Reference Website:** https://www.birdlifenepal.org/
- **Scientific Role:** Nepal's foremost scientific and community-based bird conservation society, providing ornithological data and technical expertise to the Government of Nepal's Department of National Parks and Wildlife Conservation (DNPWC).

### Verified Institutional Statements

- **Vision:** *"Bird and biodiversity thriving in Nepal and benefiting people."*
- **Mission:** *"Bird Conservation Nepal is dedicated to conserving bird and biodiversity while benefiting people."*
- **Goal:** *"Contribute to bird and biodiversity conservation in collaboration with people."*

---

## 2. Strategic Problem & Redesign Goal

BCN's legacy website (`birdlifenepal.org`) holds rich, authentic conservation content — spanning Vulture Safe Zones in Kanchanpur, Mai Valley sustainable forest finance, Black-necked Crane research in Humla, downloadable checklists, *Danphe* & *Munal* newsletters, the *Chhimeki Chara* citizen-science campaign, and a conservation merchandise shop — but suffers from fragmented navigation, low-resolution image presentation, and dated templates that undersell 40+ years of field leadership.

### Dual Redesign Objective

1. **Cinematic Nature-Documentary Storytelling:** Deliver the emotional presence of a wildlife documentary poster and high-craft environmental journal — led by Nepal's national bird, the **Danphe (Himalayan Monal / डाँफे)**, and landscapes from the Terai grasslands (70 m) to trans-Himalayan wetlands (5,000 m+).
2. **Practical Institutional Utility:** Make bird species profiles, project outcomes, free PDF publications, membership registration, donations, and BCN's Spiny Babbler merchandise shop effortless to explore on desktop, tablet, and mobile.

---

## 3. Target Audiences & Primary Journeys

| Audience Segment | What They Need Immediately | Key Destination Routes |
|---|---|---|
| **General Public & Youth** | Emotional connection to Nepal's birds, neighbourhood bird counts, walks | `/`, `/birds`, `/birds/chhimeki-chara`, `/get-involved` |
| **Birdwatchers & Naturalists** | Bilingual English/Nepali species profiles, checklists, site guides, birding gear | `/birds`, `/birds/[slug]`, `/news-publications?type=publications`, `/shop` |
| **Researchers & Students** | Official Checklist PDFs, IBA inventories, action plans, BCN Research Grants | `/news-publications`, `/our-work`, `/get-involved` |
| **Donors & Philanthropists** | Verified field impact, transparent initiatives, safe QR / office donation flow | `/our-work`, `/donate`, `/about` |
| **Members & Volunteers** | Membership tiers (`NPR 200`–`NPR 7,000`), AGM notices, bird walks, vacancies | `/get-involved#membership`, `/news-publications` |
| **International Partners** | Darwin Initiative / BirdLife / ICF / DANIDA project track record & governance | `/about`, `/our-work`, `/our-work/[slug]` |

---

## 4. Scope Boundaries (Phase 1 Frontend Foundation)

### In Scope
- Complete consolidated sitemap (10 primary routes + 5 dynamic detail templates + Chhimeki Chara feature page + 2 legal pages).
- Centred-logo 4+4 desktop navigation + Shop/Cart access + responsive mobile drawer.
- Movie-poster layered Homepage Hero built for the user's **Danphe** image + Unsplash Himalayan/wildlife photography.
- Interactive client-side **Birds of Nepal Explorer**, **News & Publications Library**, **Functional Persistent Shopping Cart**, and Zod-validated **Donate, Membership, Order Enquiry, and Contact** forms.
- Strict separation of typed local content (`src/types/`, `src/data/`, `src/lib/`) from UI components.

### Out of Scope for Phase 1 (Designed Ready for Phase 3)
- Live CMS / database / user authentication.
- Live payment gateway processing (donations and shop checkouts follow BCN's verified QR + Lazimpat office confirmation workflow without faking card processing).
- Rebuilding the external *Chhimeki Chara* web/mobile counting app inside this codebase (linked cleanly as an external application at `https://chhimekichara.netlify.app/`).
