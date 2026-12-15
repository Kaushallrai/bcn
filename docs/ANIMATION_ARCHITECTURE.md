# ANIMATION_ARCHITECTURE.md — Cinematic GSAP + Lenis Motion Blueprint

> Motion engineering standard for **BirdLife Nepal (BCN)** — delivering wildlife-documentary atmosphere with locked 60/120fps responsiveness and full accessibility.

---

## 1. Motion Philosophy

Motion on BirdLife Nepal serves **atmosphere, spatial depth, and editorial pacing** — never gimmicky bounce or scroll-jacking fatigue:
- **Pacing:** Calm, weighted deceleration (`power3.out`, `expo.out`), evoking mist lifting over Himalayan ridges or a bird gliding on thermals.
- **Restraint:** Animate **entrance once** for reading prose and data cards; reserve scrubbed scroll parallax (`scrub: true`) strictly for photographic depth planes and hero composition.
- **Usability First:** Search inputs, bird filters, PDF downloads, cart buttons, and forms must respond in `<150ms` with zero blocking intro delays.

---

## 2. Single-RAF Frame Loop (Lenis + GSAP Ticker)

Implemented in [src/components/providers/SmoothScrollProvider.tsx](../src/components/providers/SmoothScrollProvider.tsx):

1. **One Frame Driver Only:** `<ReactLenis root options={{ autoRaf: false, lerp: 0.09, syncTouch: false }}>` disables Lenis's internal `requestAnimationFrame` so `gsap.ticker` drives Lenis (`lenis.raf(time * 1000)`) on the exact same tick as `ScrollTrigger`.
2. **Zero Drift:** `gsap.ticker.lagSmoothing(0)` prevents scrub jumps after tab switches.
3. **Touch & Reduced Motion Safety:**
   - `syncTouch: false` preserves native inertial touch scrolling on iOS and Android.
   - `prefers-reduced-motion: reduce` completely unmounts `ReactLenis` and skips GSAP motion timelines via `gsap.matchMedia()`.
4. **Overlays & Drawers:** Every modal, sheet, and dropdown (`DialogContent`, `SheetContent`, `SelectContent`) includes `data-lenis-prevent` so inner scrolling works natively.

---

## 3. Signature Choreographies

### A0. Homepage 3D Transparent-Bird Preloader (`BirdPreloader`)
Implemented in [src/components/home/BirdPreloader.tsx](../src/components/home/BirdPreloader.tsx) and [src/components/home/birdCanvasRenderer.ts](../src/components/home/birdCanvasRenderer.ts):
- **Technique:** High-DPI HTML5 `<canvas>` (`fixed inset-0 z-[100]`, `data-lenis-prevent`) driven by GSAP's ticker. Each frame paints a plain `#FFFFFF` backdrop and switches to `globalCompositeOperation = "destination-out"` to punch 100% transparent bird silhouettes directly through the white surface, revealing the live `HeroCinematic` Danphe photograph underneath.
- **3.0-Second Multi-POV 3D Sequence (17 Birds / 11 Species):**
  - **4 Camera POV Renderers:** `side` (Hornbill, Crane, Monal, Hoopoe), `bottom` (Vulture, Owl, Swan), `top` (7-bird Bar-headed Goose V-formation flock), and `diagonal` (Pelican, Kite).
  - **True 3D Perspective Projection:** Birds travel along cubic Bezier curves in `(x, y, z)` camera space — rushing out of the screen (`z -> nearClip`), diving into the horizon (`z -> 2450`), or crossing cleanly along the edges — with strict near-plane (`z <= 48`) and time-window culling.
  - **3-Stop Hovering Hummingbird → Pure Zoom-In:** Zips and hovers at 3 spots (`Left → Right-Top → Exact Middle`) with rapid figure-8 wingbeats, then scales exponentially (`scale -> 265`) from its centered torso to reveal 100% of the hero image without a fade-out shortcut.
- **Hero Sync & Refresh Safety:** Dispatches `bcn:preloader-reveal` mid-zoom to trigger `HeroCinematic`'s text entrance; forces `history.scrollRestoration = "manual"` + `scrollTo(0, 0)` + `lenis.scrollTo(0, { immediate: true })` on mount so refreshing from lower sections always displays the Hero image behind the birds; plays once per full page load (skipped on in-app SPA back-navigation) and is completely bypassed under `prefers-reduced-motion: reduce`.

### A. Homepage Danphe Movie-Poster Hero (`HeroCinematic`)
- **Initial Load Sequence (`gsap.timeline`, total perceived settle `<1.4s`):**
  1. Himalayan background landscape settles gently from `scale: 1.06 -> 1.0` (`1.6s`, `expo.out`).
  2. Eyebrow coordinates (`27°43′N 85°19′E · SINCE 1982`) fade & track in (`opacity: 0 -> 1`, `y: 12 -> 0`).
  3. Monumental serif display headline (*"Protecting the voices of the wild."*) reveals line-by-line via masked `SplitText` (`yPercent: 105 -> 0`, `stagger: 0.08`, `power4.out`).
  4. Foreground **Danphe (डाँफे)** layer subtly settles into focal prominence (`y: 18 -> 0`, `scale: 1.02 -> 1.0`) overlapping/framing the display typography.
  5. Bottom poster HUD & CTAs (*Explore Our Work*, *Discover Nepal's Birds*) reveal cleanly (`y: 16 -> 0`, `opacity: 0 -> 1`).
- **Scroll Parallax (`ScrollTrigger`, `scrub: true` over hero height):**
  - Background landscape drifts slightly slower (`yPercent: 14`).
  - Midground headline drifts subtly (`yPercent: 6`, gentle fade near exit).
  - Foreground Danphe holds strong focal presence (`yPercent: -5`), creating true multi-plane documentary depth.

### B. Editorial Section & Image Reveals
- **Image Frames (`ParallaxFrame`):** Subtle `clip-path: inset(8% 0% 0% 0%) -> inset(0% 0% 0% 0%)` paired with an inner `1.08 -> 1.0` image scale reveal on viewport entry (`start: "top 85%"`, `once: true`), plus optional light scroll parallax (`yPercent: -6 -> 6`) on large feature plates.
- **Editorial Headings:** Masked line reveals (`yPercent: 100 -> 0`, `duration: 0.85`, `power3.out`, `once: true`).
- **Specimen & Project Grids:** Staggered batch entrances (`ScrollTrigger.batch`, `stagger: 0.06`, `y: 24 -> 0`, `opacity: 0 -> 1`).
- **Filter Transitions (Birds Explorer / Projects / Shop):** Clean layout reflows without jarring height jumps.

---

## 4. Strict Performance & Progressive Enhancement Rules

1. **Compositor-Only Properties:** Animate only `transform` (`x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`), `opacity`, and GPU-friendly `clipPath`. Never scrub `height`, `width`, `top`, `left`, `margin`, or `filter: blur()`.
2. **Never Leave SSR Content Invisible:** Always author HTML/CSS in its visible resting state and animate **from** offset values inside `useGSAP()` gated by `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. If JS is disabled or reduced-motion is enabled, 100% of content renders immediately at full opacity.
3. **Route Cleanup:** Scope every animation with `useGSAP(() => { ... }, { scope: containerRef })` so ScrollTriggers, SplitText wrappers, and tweens revert automatically on Next.js App Router navigation.
