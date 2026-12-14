# BirdLife Nepal — Website Redesign Report

**Project:** BirdLife Nepal (BCN) Website Redesign  
**Reference website:** https://www.birdlifenepal.org/  
**Organisation:** BirdLife Nepal (Bird Conservation Nepal — BirdLife International Partner)  
**Project type:** Complete website redesign and frontend development  
**Primary objective:** Create a premium, cinematic, informative and practical digital platform for bird conservation in Nepal.

---

# 1. Project Overview

## 1.1 About the Project

BirdLife Nepal's existing website is the starting point for a comprehensive redesign. The objective is to create a significantly more engaging digital experience that communicates the organisation's conservation work, biodiversity, research, impact and opportunities for public participation.

The new website should combine two qualities:

1. **Cinematic storytelling:** The visual quality and emotional impact of a nature documentary, conservation publication or editorial photography platform.
2. **Practical functionality:** A structured, accessible and informative platform where visitors can discover birds, understand conservation programmes, access publications, participate in activities and support the organisation.

The website should communicate the importance of biodiversity conservation through its imagery, content hierarchy and user experience. It should feel like the digital home of an established conservation organisation, not a generic NGO template.

## 1.2 Primary Objectives

- Establish a stronger digital identity for BirdLife Nepal.
- Communicate the organisation's mission, vision and conservation priorities.
- Showcase Nepal's bird diversity and natural ecosystems.
- Present conservation programmes, projects and measurable impact.
- Make research, publications and news easier to discover.
- Encourage membership, volunteering and public participation.
- Provide a structured donation experience.
- Integrate an online shop with a shopping cart.
- Make the website accessible and useful across desktop, tablet and mobile devices.
- Establish a scalable frontend architecture for future backend integration.

## 1.3 Target Audiences

| Audience | Primary interest |
|---|---|
| General public | Birds, biodiversity and conservation awareness |
| Birdwatchers | Bird species, habitats and bird-related information |
| Researchers | Publications, research and conservation data |
| Students | Educational resources and learning |
| Donors | Conservation programmes and donation opportunities |
| Members | Membership and organisational activities |
| Volunteers | Participation and conservation activities |
| Partners | Projects, organisational information and collaboration |
| International visitors | Nepal's biodiversity and conservation initiatives |

---

# 2. Information Architecture

The website uses a consolidated navigation structure. Related sections are grouped together instead of creating unnecessary standalone pages.

## 2.1 Final Proposed Sitemap

| Main section | Included content |
|---|---|
| Home | Overview, mission, conservation priorities, featured work and calls to action |
| About | Organisation, history, mission, vision, team and partners |
| Our Work | Conservation programmes, projects, research initiatives and impact |
| Birds | Bird directory, species information, bird education and Chhimeki Chara |
| News & Publications | News, announcements, stories, research, reports and publications |
| Get Involved | Membership, volunteering and opportunities |
| Shop | Products and merchandise |
| Cart | Shopping cart and order summary |
| Donate | Donation information and contribution options |
| Contact | Contact information, location and enquiry details |

**Additional footer pages:**
- Privacy Policy
- Terms and Conditions

## 2.2 Navigation Design

The primary navigation has a distinctive centred-logo arrangement:

- **Left side (4):** About · Birds · Projects (`/our-work`) · Resources (`/news-publications?type=publications`)
- **Centre:** BirdLife Nepal (BCN) logo and organisation identity
- **Right side (4):** Get Involved · News (`/news-publications`) · Membership (`/get-involved#membership`) · Donate (`/donate`, primary visual treatment)
- **Additional interface elements:** Shop access (`/shop`), Cart icon with item count (`/cart`), Mobile navigation menu

---

# 3. Page-by-Page Requirements

## 3.1 Homepage
1. **Cinematic Hero:** Full-screen wildlife documentary poster composition featuring the custom **Danphe (Himalayan Monal)** image, Himalayan atmosphere, layered editorial HTML typography (*"Protecting the voices of the wild."*), supporting copy, and dual CTAs (*Explore Our Work*, *Discover Nepal's Birds*).
2. **About BirdLife Nepal:** Concise organisational storytelling, mission, imagery, link to About.
3. **Conservation Priorities:** Species conservation, habitat protection, community-based conservation, research & monitoring, policy & advocacy, environmental education.
4. **Our Work:** Selected conservation programmes with image, title, location, summary, category, and detail link.
5. **Discover Nepal's Birds:** Featured species photography, English/Nepali/scientific names, short descriptions, profile links, directory CTA.
6. **Conservation Impact:** Verified numerical achievements only.
7. **Stories From the Field:** Large photography, editorial layouts, fieldwork stories.
8. **News & Publications:** Curated recent updates and downloadable reports/checklists.
9. **Get Involved:** Membership, volunteering, citizen science participation, support.
10. **Donation CTA:** Compelling contribution callout routing to `/donate`.
11. **Footer:** Organisation identity, navigation, resources, Lazimpat contact info, social links, Privacy Policy, Terms & Conditions, copyright.

## 3.2 About Page
Hero introduction, Who We Are, Mission and Vision, Organisational History, Conservation Approach, Team and Leadership (Executive Council & Staff), Governance and Organisational Structure, Partners and Collaborators, CTA.

## 3.3 Our Work Page & Project Detail Template
Combines Projects and Our Work: conservation introduction, priorities, featured programmes, active/completed projects, IBAs & conservation areas, research & monitoring, impact, field stories, and reusable Project Detail template (`/our-work/[slug]`).

## 3.4 Birds Page, Bird Profile Template & Chhimeki Chara
Combines bird content and Chhimeki Chara: introduction, featured species, searchable/filterable directory, habitats, individual bird profiles (`/birds/[slug]`), dedicated Chhimeki Chara overview (`/birds/chhimeki-chara`) linking out to the external application, and educational resources.

## 3.5 News & Publications Page & Detail Templates
Consolidated destination for news, stories, field updates, research publications, technical reports, annual reports, and *Danphe*/*Munal* newsletters, with search/category filtering, Article Detail (`/news-publications/news/[slug]`), and Publication Detail (`/news-publications/publications/[slug]`) using real downloadable PDFs.

## 3.6 Get Involved Page
Public participation introduction, verified Membership tiers & application/enquiry form (`#membership`), Volunteer opportunities, vacancies, grants, and community activities.

## 3.7 Shop Page & Product Detail Template
Conservation merchandise catalogue with verified NPR pricing, category filtering, Add to Cart actions, and Product Detail pages (`/shop/[slug]`).

## 3.8 Cart Page
Dedicated functional frontend cart (`/cart`) with item thumbnails, unit prices, quantity controls, item removal, subtotal calculation, order summary, and office checkout enquiry flow.

## 3.9 Donate Page
Dedicated destination (`/donate`) explaining why conservation needs support, initiatives funded, verified QR Scan-to-Pay + Lazimpat office workflow, donor safety rules, and structured confirmation/pledge form ready for future payment integration.

## 3.10 Contact Page & 3.11 Legal Pages
Verified Lazimpat office address, phone, email, map/directions, validated contact form, social links, plus `/privacy-policy` and `/terms`.

---

# 4. Feature Opportunities, Art Direction, UX & Technical Architecture

- **Signature Features:** Birds of Nepal Explorer, Interactive Nepal Conservation Landscapes/IBA Map, Editorial Field Stories, Downloadable Research Library, Verified Donation Impact.
- **Visual Direction:** Warm parchment (`#F5F2EB`), deep Himalayan pine canopy (`#0B1912`), ochre copper accent (`#C87D32`), expressive serif display (`Cormorant Garamond`) + clean sans (`Plus Jakarta Sans`) + Devanagari (`Noto Serif Devanagari`), generous whitespace, and purposeful GSAP + ScrollTrigger + Lenis choreography.
- **Media Policy:** Use user's custom **Danphe** image for the Hero, verified BCN assets, and **Unsplash** photography — **never AI-generated images**.
- **Core Design Principle:** *Make visitors feel the importance of Nepal's biodiversity, understand the work being done to protect it, and make it easy for them to participate.*
