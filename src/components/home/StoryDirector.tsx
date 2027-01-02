"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { createClearingGridRenderer } from "./clearingGridCanvas";
import { renderStoryBirdsLayer, resizeBirdCanvas } from "./storyBirds";
import "./story.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Compact 2D zoom scales (1.18–2.15) keep GPU textures within a single mipmap band
// so scrolling never triggers texture re-rasterization or flickering.
const planes = [
  [".summits", 1.18],
  [".mist", 1.35],
  [".deep-1", 1.45],
  [".deep-6", 1.48],
  [".deep-2", 1.5],
  [".deep-3", 1.52],
  [".deep-4", 1.54],
  [".deep-7", 1.56],
  [".deep-5", 1.58],
  [".far-1", 1.72],
  [".far-2", 1.76],
  [".far-5", 1.78],
  [".far-3", 1.8],
  [".far-4", 1.84],
  [".mid-left", 1.94],
  [".mid-right", 1.96],
  [".west", 2.0],
  [".east", 2.04],
  [".pine", 2.12],
  [".grove", 2.15],
] as const;

// Draw one stationary star field per viewport. Scrubbing changes only its illumination.
function drawStars(canvas: HTMLCanvasElement, compact = false) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const density = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
  const nextW = Math.round(innerWidth * density);
  const nextH = Math.round(innerHeight * density);
  if (canvas.width === nextW && canvas.height === nextH) return;
  canvas.width = nextW;
  canvas.height = nextH;
  context.setTransform(density, 0, 0, density, 0, 0);
  let seed = 1982;
  function sample() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < (innerWidth * innerHeight) / 2250; i++) {
    const magnitude = sample() ** 4;
    context.fillStyle = i % 7 ? "#d8eaff" : "#fff5d8";
    context.globalAlpha = 0.28 + magnitude * 0.7;
    context.beginPath();
    context.arc(
      sample() * innerWidth,
      sample() * innerHeight,
      0.45 + magnitude * 0.7,
      0,
      Math.PI * 2,
    );
    context.fill();
  }
}

export function StoryDirector({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          animate: "all",
          phone: "(max-width: 767px)",
          tablet: "(min-width: 768px) and (max-width: 1023px)",
        },
        ({ conditions }) => {
          const isPhone = Boolean(conditions?.phone);
          const isTablet = Boolean(conditions?.tablet);
          const landscapeTravel = isPhone ? 150 : isTablet ? 180 : 210;
          const travelPerBeat = (isPhone ? 560 : 680) / 12.05;
          const readingTravel = travelPerBeat * 6.0;
          const reel = root.current!;
          gsap.set(reel, {
            "--story-travel": landscapeTravel + readingTravel + "svh",
          });
          reel.dataset.playing = "";
          const stars = reel.querySelector<HTMLCanvasElement>(".stars")!;
          const birdsSky = reel.querySelector<HTMLCanvasElement>(".birds-sky");
          const birdsCanopy =
            reel.querySelector<HTMLCanvasElement>(".birds-canopy");
          const birdsFront =
            reel.querySelector<HTMLCanvasElement>(".birds-front");
          const clearingCanvas =
            reel.querySelector<HTMLCanvasElement>(".clearing-canvas");
          const clearingGrid = clearingCanvas
            ? createClearingGridRenderer(clearingCanvas, isPhone)
            : null;
          drawStars(stars, isPhone);
          if (birdsSky) resizeBirdCanvas(birdsSky, isPhone);
          if (birdsCanopy) resizeBirdCanvas(birdsCanopy, isPhone);
          if (birdsFront) resizeBirdCanvas(birdsFront, isPhone);
          const film = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: reel,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              onRefresh: () => {
                drawStars(stars, isPhone);
                if (birdsSky) resizeBirdCanvas(birdsSky, isPhone);
                if (birdsCanopy) resizeBirdCanvas(birdsCanopy, isPhone);
                if (birdsFront) resizeBirdCanvas(birdsFront, isPhone);
                clearingGrid?.resize();
              },
              invalidateOnRefresh: true,
            },
          });

          for (const [selector, startScale] of planes) {
            const isSkyOrPeak = selector === ".summits" || selector === ".mist";
            gsap.set(selector, {
              scale: startScale,
              y: isSkyOrPeak ? 0 : () => innerHeight * 1.2,
            });
          }
          if (isPhone) {
            gsap.set(".summits, .mist", { yPercent: 40 });
          }
          // Cue positions are percentages of the landscape journey.
          // Mountains are already present in dark silhouette; scrolling brings up the sun quickly.
          const landscape = gsap.timeline({ defaults: { ease: "none" } });
          landscape
            .fromTo(
              ".world",
              {
                "--zenith": "#010306",
                "--middle": "#071529",
                "--rim": "#142942",
              },
              {
                "--zenith": "#162745",
                "--middle": "#635e80",
                "--rim": "#ff9456",
                duration: 13,
              },
              2,
            )
            .to(
              ".world",
              {
                "--zenith": "#5577a3",
                "--middle": "#f5b283",
                "--rim": "#fff3ce",
                duration: 10,
              },
              15,
            )
            .to(
              ".world",
              {
                "--zenith": "#3a6fa3",
                "--middle": "#9bc1dc",
                "--rim": "#ffebc2",
                duration: 14,
              },
              25,
            )
            .fromTo(
              ".stars",
              { opacity: 0.85 },
              { opacity: 0, duration: 16 },
              2,
            )
            .from(".horizon", { opacity: 0, duration: 11 }, 3)
            .to(".horizon", { opacity: 0.22, duration: 14 }, 17)
            .fromTo(
              ".sun",
              { y: () => innerHeight * 1.12 },
              {
                y: () => isPhone ? innerHeight * 0.45 : 0,
                duration: 28,
                ease: "power2.out",
              },
              2,
            )
            .fromTo(
              ".mist",
              { opacity: 0, x: () => -innerWidth * 0.07 },
              { opacity: 0.46, x: 0, duration: 50 },
              20,
            )
            .fromTo(
              ".summits",
              { "--light": "#142338", "--shade": "#060d19" },
              { "--light": "#ffbe81", "--shade": "#596b89", duration: 13 },
              6,
            )
            .to(
              ".summits",
              { "--light": "#fff1d6", "--shade": "#b8cbe2", duration: 14 },
              19,
            )
            .fromTo(
              ".sub-1",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 2.5, ease: "none" },
              3,
            )
            .to(".sub-1", { autoAlpha: 0, duration: 2.5, ease: "none" }, 15.5)
            .fromTo(
              ".sub-2",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 2.5, ease: "none" },
              19.5,
            )
            .to(".sub-2", { autoAlpha: 0, duration: 2.5, ease: "none" }, 52);
          // The first trees reach the frame after their offscreen approach.
          if (isPhone) {
            const forestRise = { duration: 20, ease: "power1.inOut" };
            landscape
              .to(".summits, .mist", { ...forestRise, yPercent: 0 }, 55)
              .to(".sun", { ...forestRise, y: () => innerHeight * 0.04 }, "<");
          }
          // Pure 2D GPU-composited pullback starting after sunrise narration holds (cue 34):
          // center/deep trees enter first, followed by mid trees, then side and outer edge trees last.
          landscape
            .to(
              ".summits, .mist",
              {
                scale: 1,
                duration: 48,
                ease: "power1.inOut",
              },
              34,
            )
            .to(
              ".deep-1, .deep-2, .deep-3, .deep-4, .deep-5, .deep-6, .deep-7",
              {
                scale: 1,
                y: 0,
                duration: 36,
                ease: "power1.inOut",
              },
              34,
            )
            .to(
              ".far-1, .far-2, .far-3, .far-4, .far-5",
              {
                scale: 1,
                y: 0,
                duration: 34,
                ease: "power1.inOut",
              },
              39,
            )
            .to(
              ".mid-left, .mid-right, .west, .east",
              {
                scale: 1,
                y: 0,
                duration: 32,
                ease: "power1.inOut",
              },
              44,
            )
            .to(
              ".pine, .grove",
              {
                scale: 1,
                y: 0,
                duration: 30,
                ease: "power1.inOut",
              },
              49,
            )
            .fromTo(
              ".sub-3",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 2.5, ease: "none" },
              56,
            )
            .to(".sub-3", { autoAlpha: 0, duration: 2.5, ease: "none" }, 69.5)
            .fromTo(
              ".sub-4",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 2.5, ease: "none" },
              73.5,
            )
            .to(".sub-4", { autoAlpha: 0, duration: 2.5, ease: "none" }, 85.5)
            .from(".ash", { opacity: 0, duration: 8 }, 88)
            .to(
              ".shadow",
              {
                "--ground-shadow": "rgba(0,0,0,1)",
                "--sky-shadow": "rgba(0,0,0,.23)",
                duration: 6,
              },
              88,
            )
            .to(".shadow", { "--sky-shadow": "rgba(0,0,0,1)", duration: 5 }, 94)
            .set(".clearing", { attr: { "data-ready": "true" } }, 78)
            .set(".burn", { attr: { "data-ready": "true" } }, 96);

          // Split `.question` into character spans for an automatic typewriter reveal
          const questionEl = reel.querySelector<HTMLElement>(".question");
          const originalQuestionHTML = questionEl?.innerHTML ?? "";

          const splitToChars = (el: HTMLElement | null): HTMLElement[] => {
            if (!el) return [];
            const chars: HTMLElement[] = [];
            const walk = (node: Node) => {
              if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent ?? "";
                const frag = document.createDocumentFragment();
                for (const ch of text) {
                  const span = document.createElement("span");
                  span.textContent = ch;
                  span.className = "tw-char";
                  frag.appendChild(span);
                  chars.push(span);
                }
                node.parentNode?.replaceChild(frag, node);
              } else if (node.nodeType === Node.ELEMENT_NODE) {
                Array.from(node.childNodes).forEach(walk);
              }
            };
            walk(el);
            return chars;
          };

          const questionChars = splitToChars(questionEl);

          // Keep `.silence` completely hidden during the mountain/forest section above
          gsap.set(".silence", { autoAlpha: 0 });
          gsap.set(questionChars, { opacity: 0 });

          // Temporarily lock scroll (both up and down) while the `.silence` typewriter finishes revealing
          let isScrollLocked = false;
          let lockedScrollY = 0;
          const blockScrollEvent = (e: Event) => {
            if (isScrollLocked) e.preventDefault();
          };
          const holdScrollPosition = () => {
            if (isScrollLocked && window.scrollY !== lockedScrollY) {
              window.scrollTo(0, lockedScrollY);
            }
          };
          const blockScrollKeys = (e: KeyboardEvent) => {
            if (
              isScrollLocked &&
              ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space", " "].includes(
                e.key,
              )
            ) {
              e.preventDefault();
            }
          };
          const scrollHintEl =
            root.current?.querySelector<HTMLElement>(".story-scroll-hint") ??
            null;
          const lockScroll = () => {
            if (isScrollLocked) return;
            isScrollLocked = true;
            lockedScrollY = window.scrollY;
            scrollHintEl?.setAttribute("data-scroll-locked", "true");
            lenisRef.current?.stop();
            window.addEventListener("scroll", holdScrollPosition, {
              passive: true,
            });
            window.addEventListener("wheel", blockScrollEvent, {
              passive: false,
              capture: true,
            });
            window.addEventListener("touchmove", blockScrollEvent, {
              passive: false,
              capture: true,
            });
            window.addEventListener("keydown", blockScrollKeys, {
              passive: false,
              capture: true,
            });
          };
          const unlockScroll = () => {
            if (!isScrollLocked) return;
            isScrollLocked = false;
            scrollHintEl?.removeAttribute("data-scroll-locked");
            window.removeEventListener("scroll", holdScrollPosition);
            lenisRef.current?.start();
            window.removeEventListener("wheel", blockScrollEvent, {
              capture: true,
            });
            window.removeEventListener("touchmove", blockScrollEvent, {
              capture: true,
            });
            window.removeEventListener("keydown", blockScrollKeys, {
              capture: true,
            });
          };

          // Real-time automatic typewriter timeline triggered by ScrollTrigger when entering `.silence`
          let activeCursorChar: HTMLElement | null = null;
          const setCursorAt = (el: HTMLElement | null) => {
            activeCursorChar?.classList.remove("tw-cursor");
            activeCursorChar = el;
            activeCursorChar?.classList.add("tw-cursor");
          };

          const typewriterTl = gsap.timeline({
            paused: true,
            onStart: lockScroll,
            onComplete: unlockScroll,
          });
          questionChars.forEach((ch, idx) => {
            typewriterTl.to(
              ch,
              {
                opacity: 1,
                duration: 0.01,
                ease: "none",
                onStart: () => setCursorAt(ch),
              },
              idx * 0.042,
            );
          });

          let silencePlayed = false;
          const reading = gsap.timeline({
            defaults: { ease: "none" },
            onUpdate: () => {
              const t = reading.time();
              if (t >= 0.02 && t < 0.78) {
                if (!silencePlayed) {
                  silencePlayed = true;
                  typewriterTl.restart();
                }
              } else if (t < 0.01 && silencePlayed) {
                silencePlayed = false;
                unlockScroll();
                setCursorAt(null);
                typewriterTl.pause(0);
              }
            },
          });
          // Canvas-backed uniform 11x11 rectangular grid zoom-out: zero DOM texture explosion, zero flickering
          const clearingZoom = { value: 11.05 };
          gsap.set(
            [
              ".clearing-words-1",
              ".clearing-words-2",
              ".paper .turn h2",
              ".paper .hope-note",
              ".paper .hope-actions",
            ],
            { autoAlpha: 0 },
          );

          reading
            .set(".silence", { autoAlpha: 1 }, 0.01)
            .to(".silence", { autoAlpha: 0, duration: 0.24 }, 0.38)
            .from(".clearing", { autoAlpha: 0, duration: 0.44 }, 0.48)
            // Narration 1: appears strictly AFTER the hero image has fully faded in (0.92)
            .to(
              ".clearing-words-1",
              { autoAlpha: 1, duration: 0.28, ease: "none" },
              0.98,
            )
            .to(
              ".clearing-words-1",
              { autoAlpha: 0, duration: 0.28, ease: "none" },
              1.78,
            )
            // Hold full-bleed hero image until 1.52, then zoom out continuously past 75% into the next section
            .to(
              clearingZoom,
              {
                value: 1,
                duration: 2.4,
                ease: "none",
                onUpdate: () => clearingGrid?.render(clearingZoom.value),
              },
              1.52,
            )
            // Narration 2: waits until grid is revealed, pure fade in/out
            .to(
              ".clearing-words-2",
              { autoAlpha: 1, duration: 0.25, ease: "none" },
              2.55,
            )
            .to(
              ".clearing-words-2",
              { autoAlpha: 0, duration: 0.25, ease: "none" },
              3.7,
            )
            .from(".paper", { opacity: 0, duration: 0.72 }, 4.0)
            .set(".clearing", { autoAlpha: 0 }, 4.75)
            // Reveal hope caption & buttons only after the white fade is completely opaque
            .fromTo(
              ".paper .turn h2",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.22, ease: "none" },
              4.77,
            )
            .fromTo(
              ".paper .hope-note",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.22, ease: "none" },
              4.83,
            )
            .fromTo(
              ".paper .hope-actions",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.2, ease: "none" },
              4.91,
            )
            // Switch scroll hint to dark ink on the white transition and fade out before hope-note appears
            .to(
              ".story-scroll-hint",
              {
                color: "#0b1912",
                filter: "none",
                duration: 0.3,
                ease: "none",
              },
              4.1,
            )
            .to(
              ".story-scroll-hint",
              { autoAlpha: 0, duration: 0.24, ease: "none" },
              4.42,
            )
            // Brief hold at 100% opacity before the hope section scrolls up into FieldNotes
            .to({}, { duration: 0.35 }, 5.07);

          film
            .add(landscape.duration(landscapeTravel), 0)
            .add(reading.duration(readingTravel), landscapeTravel);

          // Defer fetching the 25 unique clearing mosaic tiles until after initial hero/preloader settles
          // or as soon as the user scrolls halfway through the landscape story.
          const idleTimer = window.setTimeout(() => {
            clearingGrid?.prefetch();
          }, 3200);

          let birdsCleared = true;
          const tickBirds = (time: number) => {
            if (document.hidden) return;
            if (!birdsSky && !birdsCanopy && !birdsFront) return;
            const p = landscape.progress();
            if (p >= 0.45) {
              clearingGrid?.prefetch();
            }
            if (!film.scrollTrigger?.isActive || p <= 0.05 || p >= 0.99) {
              if (!birdsCleared) {
                for (const c of [birdsSky, birdsCanopy, birdsFront]) {
                  if (!c) continue;
                  const bctx = c.getContext("2d");
                  bctx?.setTransform(1, 0, 0, 1, 0, 0);
                  bctx?.clearRect(0, 0, c.width, c.height);
                }
                birdsCleared = true;
              }
              return;
            }
            if (birdsSky) renderStoryBirdsLayer(birdsSky, "sky", p, time);
            if (birdsCanopy)
              renderStoryBirdsLayer(birdsCanopy, "canopy", p, time);
            if (birdsFront) renderStoryBirdsLayer(birdsFront, "front", p, time);
            birdsCleared = false;
          };
          gsap.ticker.add(tickBirds);

          return () => {
            window.clearTimeout(idleTimer);
            gsap.ticker.remove(tickBirds);
            unlockScroll();
            typewriterTl.kill();
            clearingGrid?.destroy();
            if (questionEl) questionEl.innerHTML = originalQuestionHTML;
            delete reel.dataset.playing;
          };
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-24 focus:left-6 focus:z-50 focus:bg-paper focus:p-4"
        href="#work"
        onClick={(event) => {
          const work = document.getElementById("work");
          if (!work) return;
          event.preventDefault();
          work.focus({ preventScroll: true });
          work.scrollIntoView({ behavior: "instant" });
        }}
      >
        Skip to conservation work
      </a>
      <div ref={root} className="reel" data-nav-theme="dark">
        <div className="stage">
          {children}
          <div className="story-scroll-hint" aria-hidden="true">
            <div className="story-scroll-icon-slot">
              <svg
                className="story-scroll-mouse"
                width="24"
                height="38"
                viewBox="0 0 24 38"
                fill="none"
              >
                <rect
                  x="1.25"
                  y="1.25"
                  width="21.5"
                  height="35.5"
                  rx="10.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <rect
                  className="story-scroll-wheel"
                  x="10.5"
                  y="7"
                  width="3"
                  height="7"
                  rx="1.5"
                  fill="currentColor"
                />
              </svg>
              <svg
                className="story-scroll-lock"
                width="24"
                height="38"
                viewBox="0 0 24 38"
                fill="none"
              >
                <rect
                  x="4"
                  y="16.75"
                  width="16"
                  height="12.5"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M7.5 16.75V12.75a4.5 4.5 0 0 1 9 0v4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="23" r="1.4" fill="currentColor" />
              </svg>
            </div>
            <div className="story-scroll-label-slot">
              <span className="story-scroll-label story-scroll-label-explore">
                Scroll to explore
              </span>
              <span className="story-scroll-label story-scroll-label-locked">
                Scroll locked
              </span>
            </div>
            <svg
              className="story-scroll-chevron"
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1L7 7L13 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
