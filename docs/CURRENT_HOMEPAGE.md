# Bird Conservation Nepal homepage

**Route** `/` · **Version** Restored 2.5D cutout homepage · **Snapshot** 23 December 2026

The homepage opens on a Himalayan monal, follows a Himalayan valley from darkness to daylight, and returns to the people working to protect bird habitats. Visitors can join the neighbourhood count or open the field guide directly from the first screen.

## 1. Opening and navigation

A three-second bird flight ends in a zoom into the hero. The preloader plays once per page load and skips the flight for visitors who prefer reduced motion.

The header includes an announcement banner, the BCN logo, navigation, a donation dialog and the shopping bag. The main navigation lists About, Birds, Projects, News, Publications, Get Involved, Shop and Contact.

## 2. Danphe hero

*Protecting Nepal’s Birds & Biodiversity*

> **WHERE THE**  
> **WILD STILL BELONGS.**

**BirdLife International Partner in Nepal**

Join Nepal’s neighbourhood bird count. Help us learn which birds live alongside you.

- [Join The Count](https://birdlifenepal.org/chhimekichara)
- Explore Nepal’s Birds → `/birds`

The full-bleed photograph and its transparent bird cutout share a crop. Two aligned headline layers place selected words behind the bird and others across it. The photograph and cutout move together with the pointer. The hero scrolls away before the landscape sequence begins. BirdLife International and ZEISS marks appear on wider screens.

## 3. Scroll story

### Himalayan valley

The landscape plays without captions. Stars fade as the peaks emerge, the sun rises behind the saddle and the camera retreats directly into the forested river valley. The river and both banks appear together. The view holds briefly before darkness closes in from the ground.

The landscape occupies three viewport heights (300vh) on desktop, 260vh on tablet and 210vh on phones. The remaining story keeps its earlier reading distance. See the [earlier production review](connection/refinement/README.md) for recordings and measurements from before the separate hill layers were removed.

### Silence

The valley loses colour. Shadows spread from the ground into the sky, then the screen goes black.

> BUT...
>
> **What happens when the wild has nowhere left to *belong?***

### Habitat loss

A forest clearing appears, followed by fire.

> **The forests are disappearing.**
>
> As habitats disappear, the delicate balance that sustains countless species begins to break.

> **And with them, the voices of the wild.**

### Hope and people

A parchment frame gives way to a BCN group photograph from the sixth Walk for Birds.

> **But the story *isn’t over.***

> Bird Conservation Nepal · Since 1982
>
> **Together, we can keep the wild alive.**
>
> Protecting habitats. Restoring ecosystems. Empowering communities.

## 4. Conservation in practice

The sticky sequence ends here. The page returns to ordinary scrolling on a parchment background.

### Vultures, cows *and people*

In and around Shuklaphanta National Park, Bird Conservation Nepal works with livestock farmers to make community cow shelters safe for vultures. About **1,500 households** benefit directly from the project.

Explore the project map → `/our-work`

### The forests of Mai Valley

In Ilam, growers help protect a forest landscape where observers have recorded **375 bird species**. BCN works with farmers on ways to grow and dry cardamom and share the proceeds with a conservation fund.

Browse all projects → `/our-work?view=list`

## 5. Birds of Nepal / Plate 01

**Himalayan Monal · डाँफे**  
*Lophophorus impejanus*

### There is still so much to *discover.*

Start with the Danphe, Nepal’s national bird. Turn the pages to compare plumage in photographs, hear simulated calls and explore each species’ range and conservation status.

Open the field guide → `/birds`

## 6. Resources and footer

| Link | Destination |
| --- | --- |
| Latest news | `/news` |
| Research and publications | `/publications` |
| Join BCN | `/get-involved` |
| Count neighbourhood birds | [Chhimeki Chara](https://birdlifenepal.org/chhimekichara) |

The shared site footer follows these links.

## Implementation reference

The restored page uses GSAP, ScrollTrigger and CSS perspective. The only canvas in the valley sequence draws the stars. The landscape uses seven transparent WebP layers, including the mist. The layers share a 1,000px perspective and a 920px camera move. The nearer trees appear to pass faster than the mountains.

The animated sequence runs when the viewport is at least 640px tall and the visitor allows motion. Otherwise, the scenes appear in document order. Keyboard users can follow **Skip to conservation work** to the first project at `#work`.

| Responsibility | Source |
| --- | --- |
| Page structure and story copy | [page.tsx](../src/app/page.tsx) |
| Opening flight | [BirdPreloader.tsx](../src/components/home/BirdPreloader.tsx) |
| Layered poster | [HeroCinematic.tsx](../src/components/home/HeroCinematic.tsx) |
| Scroll timing and camera | [StoryDirector.tsx](../src/components/home/StoryDirector.tsx) |
| Landscape composition and responsive styles | [story.css](../src/components/home/story.css) |
| Projects, guide and resource links | [FieldNotes.tsx](../src/components/home/FieldNotes.tsx) |
| Verified project figures | [Content architecture](CONTENT_ARCHITECTURE.md) |

### Media

- **Hero** — `public/images/hero/dafhe.png` and `dafhe-foreground.png`.
- **Valley** — `public/images/connection/` supplies peaks, mist, river, left and right banks, pine and grove. The generated valley depicts an imagined landscape.
- **Story and field notes** — `public/images/story/` contains `loss.webp`, `fire.webp`, `people.webp` and `vultures.webp`. The clearing and fire illustrate habitat threats without identifying a specific event.
- **Field guide** — `public/images/birds/monal-profile.png`.

See the [original production notes](HOMEPAGE.md) for asset provenance, camera details and links to desktop and mobile recordings.
