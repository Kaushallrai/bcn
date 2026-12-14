---
description: Audit and refine GSAP, ScrollTrigger, Lenis, and UI micro-interactions for 60/120fps polish
---

# Animation Polish & Performance Audit Workflow

1. Activate `cinematic-gsap-lenis-motion-system`, `gsap-react`, `gsap-scrolltrigger`, `gsap-performance`, and `improve-animations`.
2. Confirm `<ReactLenis root options={{ autoRaf: false }}>` is driven solely by `gsap.ticker` with `gsap.ticker.lagSmoothing(0)`.
3. Inspect all `ScrollTrigger` instances to ensure:
   - Scoped cleanup inside `useGSAP(() => { ... }, { scope })`
   - No layout-thrashing properties (`top`, `left`, `width`, `height`, or scrubbed `filter: blur()`)
   - `SplitText` instances revert cleanly on resize/unmount
4. Verify UI micro-interactions (nav hover, filter pills, Add to Cart feedback, sheet transitions) settle within `150ms–280ms` with crisp deceleration.
5. Test with `prefers-reduced-motion: reduce` enabled to confirm all content remains 100% visible and usable without motion hijack.
