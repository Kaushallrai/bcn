# Himalayan valley production review

[Desktop film](desktop.mp4) · [Mobile film](mobile.mp4) · [Full valley frame](valley.jpg) · [Master reference](../sources/master.png)

The Danphe poster remains in normal flow. The landscape starts below it and carries no captions. The announcement and site navigation remain available. The first story text after darkness is “BUT...”.

## Scroll and transfer measurements

| Chrome viewport | Landscape travel, px | Complete sticky travel, px | Landscape transfer, MB | Frame callbacks/s, before → after |
| --- | ---: | ---: | ---: | ---: |
| [Desktop, 1440 × 900](desktop.jpg) | 4,390 → 2,700 | 9,090 → 7,400 | 3.71 → 4.33 | 60 → 58 |
| [Phone, 390 × 844, 2×](mobile.jpg) | 3,343 → 1,772 | 6,921 → 5,351 | 4.06 → 2.24 | 60 → 60 |
| [Tablet, 820 × 1180, 2×](tablet.jpg) | 5,756 → 3,068 | 11,918 → 9,230 | 4.13 → 4.33 | 60 → 60 |
| [Desktop, 1440 × 900, 2×](retina.jpg) | 4,390 → 2,700 | 9,090 → 7,400 | 4.13 → 4.33 | 60 → 60 |

Each storyboard samples 0%, 11.5%, 25.5%, 39%, 48%, 57%, 67%, 84% and 100% of the landscape. The recordings scrub forward and back. The master depicts an imagined valley. The approved composition reserves more room above the saddle for sunrise and navigation.

Tests used local production builds and Chrome viewport emulation. Travel excludes the viewport itself. Baseline landscape distance uses measured sticky travel multiplied by the original darkness cue, 5.82 / 12.05. New distances use the breakpoint settings. Both leave the same remaining reading distance, to the nearest pixel. The phone breakpoint ends at 767px and the tablet breakpoint at 1023px.

The adjacent JSON files report Resource Timing transfer sizes for the connection assets, including repeated mask references. They exclude the hero and later conservation photographs. Frame counts sample requestAnimationFrame during a scripted 2.4-second scroll after warmup. The 95th percentile callback interval was 17 ms in each final run. These samples do not measure physical phone GPU throughput, slow-network readiness or field Core Web Vitals.

## Layer audit

| Layer | Full WebP, px / KiB | Phone WebP, px / KiB | Decision |
| --- | --- | --- | --- |
| Peaks | 2172 × 724 / 636 | 1720 × 573 / 356 | New transparent [snow and rock plate](../sources/peaks.png) based on the master and earlier ridge. Extend bottom coverage through sunrise. |
| Foothills | 1672 × 941 / 267 | 1340 × 754 / 284 | Retain the blue ridges. Delay the illumination relative to snow. The phone file trades a small increase in bytes for fewer decoded pixels. |
| Mist | 2172 × 724 / 124 | 960 × 320 / 29 | Drift between foothills and canopy. |
| Canopy | 1672 × 941 / 460 | 1180 × 664 / 228 | Restore native source detail on desktop. |
| River | 1672 × 941 / 642 | 1250 × 703 / 329 | Preserve the water, gravel, reflections and banks on one plate. |
| Left bank | 1254 × 1254 / 356 | 640 × 640 / 132 | Keep edge overscan and terrain registration. |
| Right bank | 1254 × 1254 / 385 | 640 × 640 / 141 | Retain the shaded bank opposite the sunlit trees. |
| Pine | 941 × 1672 / 615 | 650 × 1155 / 339 | Keep the existing branch silhouette and portrait crop. |
| Grove | 941 × 1672 / 737 | 600 × 1066 / 347 | Keep the right-hand trees outside the river channel. |

The initial projected width is the layer width divided by one minus its travel fraction. At 1440 × 900 the peak layer projects to roughly 2,369 CSS pixels at closest approach and 1,469 at rest. At 2× density that first view would require about 4,738 source pixels for pixel parity. The new master is native 2,172px wide. Close views still magnify the source, particularly on high-density screens. Near trees have much larger theoretical starting projections but begin outside the visible frame. No upscaled 4K exports are used.

The browser requests the mountain, hills and mist on load. Canopy and river become eligible at 2% of travel and the banks and trees at 12%. All terrain layers share one 920px camera move under a 1000px perspective. The landscape settles by 80%, holds to 89% and darkens through 100%.

## Checks

- Forward and reverse scrubbing restored the predawn state. None of the four layouts overflowed horizontally.
- Resizing across desktop, tablet, phone and short landscape layouts restored the correct sticky state. Reduced motion and heights below 640px use the in-flow composition.
- The keyboard skip link focused the work section. Opening the project map and returning restored the story.
- Production build, TypeScript and scoped ESLint passed. Full lint reported existing effect-state errors in MembershipApplicationDialog and CartProvider.
