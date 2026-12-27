# Where the wild still belongs

## Assessment and direction

Phase 2 gave the homepage a layered Danphe poster, an entrance tied to BirdPreloader and one introductory text band. Keep the poster, centred navigation, footer, Cormorant titles and Jakarta body type. Replace the band and the hero's competing scroll tweens. Retain the provider's single Lenis clock. Let warm rim light, deep blue shadow and finally parchment carry the viewer from the bird to the people who protect its habitat.

## Storyboard and build order

1. Awe into Awakening. The standalone Danphe poster scrolls away in normal flow. Pin only after the dark star field fills the viewport. Raise the two mountain planes from below, then lift the sun behind the skyline. Interpolate the sky through predawn, gold and daylight. Light the peaks before the shaded slopes.
2. Connection. Project the valley, woodland and nearest vegetation toward the camera around a common origin. As the camera retreats the planes maintain their depth separation, reaching the reference framing together. The river stays attached to its banks.
3. Silence into Concern. Desaturate as shadows close from the valley toward the bright sky. Hold full black before the first word. Dissolve to a clearing and bring fire over it.
4. Hope. Bring parchment through the smoke with a centred statement, then reveal a BCN group portrait. Release the frame into ordinary reading.
5. Action and Discovery. Pair the Shuklaphanta and Mai Valley figures from CONTENT_ARCHITECTURE with field photography. Open a facing-page Monal specimen study leading to Birds. Finish with news, publications and participation routes.

## Asset inventory

| Plane | Source and working format | Treatment |
| --- | --- | --- |
| Poster | Existing 1672 × 941 Danphe and matching alpha foreground | Preserve crop and warm backlight |
| Sky | Viewport CSS gradients and stars | Midnight to warm glow from right of centre, moving haze |
| Snow range and foothills | summits.png, foothills.png · 1672 × 941 each | Independently generated high peaks and blue ridges. Multiply light through the same alpha contours from night to morning. |
| Forest and river | canopy.png, river.png · 1672 × 941 each | The gravel banks, forest, water and reflections travel together. The canopy fills the gap below the foothills. |
| Forest banks | left.png, right.png · 1254 × 1254 each | Separate silhouettes extend beyond the edges of the stage. |
| Foreground | pine.png and grove.png · 941 × 1672 each | A single spreading pine balances a group of shorter trees on the opposite bank. |
| Mist | mist.png · 2172 × 724 | Semi-transparent scattering between the foothills and canopy. |
| Clearing and fire | Unsplash photo-1586400792375-d6b8f82db2e6 and photo-1511027643875-5cbb0439c8f1 | Opaque 3:2 and 16:9, muted earth and ember light. Illustrations of threats without event attribution |
| People and work | BCN uploads, landscape originals | Natural daylight, keep faces clear of copy |
| Field guide | Existing transparent Monal | Contain on paper with scientific name |

## Connection production notes

At the user’s explicit request, this chapter alone uses generated imagery. The [master reference](connection/sources/master.png) establishes an imagined Himalayan valley. It is illustrative and should never be attributed to a real location or conservation event. The master is excluded from the runtime scene. Each of the nine [source plates](connection/sources/) was generated independently against that reference. The earlier Annapurna image and its masks have been retired.

The sky, stars, sun and light gradients are procedural. Multiplying light through the range and foothill alpha channels keeps snow and ridge geometry fixed. Spatially graded shadows and desaturation close the scene from the ground toward the sky. 

### Camera revision

The uncommitted Annapurna revision was recoverable from the saved timeline, styles and masks. It used a 1000px lens, separate depths for the valley, woodland and foreground, and a common power2.inOut curve with later starts nearer the lens. Its 46% vertical origin on a bottom-aligned 120%-high image put the optical center 35.2% down the viewport. The registered riverbanks made the landscape read as a single place.

The first generated version moved the optical center up to 26% and accelerated the closest trees early. At timeline position 3.2 in a desktop recording, the pine was already at 1.83 times its final size while the river still occupied 3.74 times its final size. That reversed the expected parallax.

The revised stage uses the recovered lens and optical center. All nine layers now occupy fixed relative depths. For a plane with travel fraction f, its final camera distance is 920 / f. A one-time scale of distance / 1000 preserves the approved wide framing. A single GSAP tween moves every plane back by 920px and removes a 1.4% horizontal offset. The CSS perspective projection makes nearby branches cross the frame more quickly than distant snow. The mist drifts separately. Only the summits and foothills receive a vertical entrance. The hero remains outside the sticky stage.

Only optimized transparent WebPs in public/images/connection are delivered to the browser. Static sky and range assets load first, then the timeline enables the valley, banks and trees. Alpha was checked against a contrasting matte and verified in the exports. The complete set is about 3.5 MiB. Wide screens and the early close view enlarge the 1672px range, so this is not a native 4K capture.

## Engineering and checks

Keep content server-rendered around a scoped client director. One sticky stage with three coordinated GSAP sequences scrubbed by ScrollTrigger. Use transforms and opacity, no new renderer. Reserve full frames and serve local WebP. Stage later photographs near their cues. On phones keep the saddle and river centred and shorten travel. For reduced motion, short screens or missing JS, read scenes in flow. Verify keyboard bypass, reverse scrubbing, resize, route return, image readiness and layout on desktop and mobile before the project checks.

## Final sources and navigation


## Production visual review

[Desktop scroll recording](connection/desktop.mp4) · [Mobile scroll recording](connection/phone.mp4)

[Desktop storyboard](connection/desktop.jpg) · [Mobile storyboard](connection/mobile.jpg) · [Individual frames](connection/checks/)

The captures cover the opening sky, rising mountains, sunrise, morning, first trees, camera pullback, complete valley, deep shadow and the black hold. They were taken in Chrome at 1440 × 900 and 390 × 844. Compared with the master, the live composition reserves more sky for the sun and fixed navigation. Portrait framing crops the outer trunks while keeping the river bend below the caption. Reverse scrubbing restores the dark sky with the mountain planes below the frame. The reduced-motion check confirmed that the sticky director disengages.
