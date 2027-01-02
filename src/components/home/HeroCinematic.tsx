"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import {
  isPreloaderActive,
  PRELOADER_REVEAL_EVENT,
} from "@/components/home/BirdPreloader";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PARTNER_LOGOS = [
  {
    name: "BirdLife International",
    src: "/images/partners/birdlife.svg",
    className: "h-12 sm:h-14 w-auto brightness-0 invert",
  },
  {
    name: "ZEISS",
    src: "/images/partners/zeiss.svg",
    className: "h-12 sm:h-14 w-auto",
  },
] as const;

export function HeroCinematic() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const solidTitleRef = useRef<HTMLDivElement>(null);
  const invertedTitleRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const stickyPartnersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stickyPartnersRef.current;
    if (!el) return;
    let rafId: number | null = null;
    let reelEl: HTMLElement | null = document.querySelector<HTMLElement>(".reel");
    let paperEl: HTMLElement | null = document.querySelector<HTMLElement>(".reel .paper");
    let lastVisible: boolean | null = null;
    let lastOnLight: boolean | null = null;

    const update = () => {
      rafId = null;
      if (!reelEl || !reelEl.isConnected) {
        reelEl = document.querySelector<HTMLElement>(".reel");
      }
      if (!reelEl) return;
      const rect = reelEl.getBoundingClientRect();
      // Keep sticky logos visible only while the StoryDirector reel fills the bottom viewport
      // (fades out before "Across Nepal, people are..." enters)
      const visible = rect.bottom > window.innerHeight * 0.98;
      if (visible !== lastVisible) {
        lastVisible = visible;
        el.style.opacity = visible ? "1" : "0";
        el.style.pointerEvents = visible ? "auto" : "none";
      }

      if (!visible) return;

      // Switch sticky logos to black when the white `.paper` hope section is visible
      if (!paperEl || !paperEl.isConnected) {
        paperEl = document.querySelector<HTMLElement>(".reel .paper");
      }
      const paperOpacity = paperEl
        ? Number.parseFloat(paperEl.style.opacity || getComputedStyle(paperEl).opacity || "0")
        : 0;
      const onLight = paperOpacity > 0.5;
      if (onLight !== lastOnLight) {
        lastOnLight = onLight;
        el.style.filter = onLight ? "brightness(0)" : "none";
      }
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useGSAP(
    () => {
      const waitingForPreloader = isPreloaderActive();
      const tl = gsap.timeline({
        paused: waitingForPreloader,
        defaults: { ease: "power4.out" },
      });

      if (waitingForPreloader) {
        // Gentle depth momentum as the center bird zooms into the hero photo
        tl.fromTo(
          [bgLayerRef.current, fgLayerRef.current],
          { scale: 1.08 },
          { scale: 1, duration: 1.35, ease: "power3.out" },
          0,
        );
      } else {
        tl.fromTo(
          curtainRef.current,
          { opacity: 0.72 },
          { opacity: 0, duration: 1.35, ease: "power2.out" },
          0,
        );
      }

      tl.from(
        "[data-hero-eyebrow]",
        {
          y: 16,
          opacity: 0,
          duration: 1.0,
          ease: "power3.out",
        },
        waitingForPreloader ? 0.15 : 0.2,
      )
        .from(
          "[data-hero-line]",
          {
            yPercent: 108,
            opacity: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: "power4.out",
          },
          waitingForPreloader ? 0.25 : 0.3,
        )
        .from(
          "[data-hero-hud]",
          {
            y: 20,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          },
          waitingForPreloader ? 0.55 : 0.7,
        );

      let fallbackTimer: number | undefined;
      const onPreloaderReveal = () => {
        tl.play();
        if (fallbackTimer !== undefined) {
          window.clearTimeout(fallbackTimer);
        }
      };

      if (waitingForPreloader) {
        window.addEventListener(PRELOADER_REVEAL_EVENT, onPreloaderReveal, {
          once: true,
        });
        fallbackTimer = window.setTimeout(onPreloaderReveal, 3800);
      }

      // Scroll-linked multi-plane parallax (photo drifts deeper while title stays lifted)
      gsap.to([bgLayerRef.current, fgLayerRef.current], {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(
        [solidTitleRef.current, invertedTitleRef.current, "[data-controls]"],
        {
          yPercent: -6,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        },
      );

      // Subtle pointer camera drift — typography stays anchored while Danphe glides
      let cleanupPointer: (() => void) | undefined;
      if (window.matchMedia("(pointer: fine)").matches) {
        const photoTargets = [bgLayerRef.current, fgLayerRef.current];
        const movePhotoX = gsap.quickTo(photoTargets, "x", {
          duration: 1.0,
          ease: "power3.out",
        });
        const movePhotoY = gsap.quickTo(photoTargets, "y", {
          duration: 1.0,
          ease: "power3.out",
        });

        const onPointerMove = (e: PointerEvent) => {
          const dx = (e.clientX / window.innerWidth - 0.5) * -14;
          const dy = (e.clientY / window.innerHeight - 0.5) * -8;
          movePhotoX(dx);
          movePhotoY(dy);
        };

        const sectionEl = sectionRef.current;
        sectionEl?.addEventListener("pointermove", onPointerMove);
        cleanupPointer = () => {
          sectionEl?.removeEventListener("pointermove", onPointerMove);
        };
      }

      return () => {
        cleanupPointer?.();
        window.removeEventListener(PRELOADER_REVEAL_EVENT, onPreloaderReveal);
        if (fallbackTimer !== undefined) {
          window.clearTimeout(fallbackTimer);
        }
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-poster
      data-nav-theme="dark"
      aria-label="BirdLife Nepal — Where the wild still belongs."
      className="relative h-dvh md:h-svh md:min-h-[680px] md:max-h-[1100px] w-full overflow-hidden bg-canopy text-white select-none"
    >
      {/* LAYER 1 (z-0): Full-bleed Danphe & Himalayan Peaks Photograph */}
      <div
        ref={bgLayerRef}
        className="absolute -inset-4 z-0 will-change-transform"
      >
        <Image
          src="/images/hero/dafhe.png"
          alt="Himalayan Monal (Danphe) perched on a mossy alpine ridge before sunlit Himalayan peaks in Nepal"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-[70%_center] md:object-[54%_center]"
        />
      </div>

      {/* LAYER 2 (z-10): Top Edge Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 z-10 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />

      {/* LAYER 3 (z-20): Solid White Eyebrow + "VOICES" & "THE" */}
      <div
        ref={solidTitleRef}
        data-title
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 sm:px-10 -translate-y-[8%] md:-translate-y-[7%] text-center will-change-transform"
      >
        <p
          data-hero-eyebrow
          className="mb-3 sm:mb-4 text-[11px] sm:text-base md:text-[17px] font-medium uppercase tracking-[0.26em] [word-spacing:0.3em] text-white/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]"
        >
          Protecting Nepal&apos;s Birds &amp; Biodiversity
        </p>

        <h1
          aria-label="Where the wild still belongs."
          className="font-display font-semibold uppercase leading-[0.9] tracking-[0.06em] [word-spacing:0.22em] text-[clamp(1.6rem,8vw,3.6rem)] md:text-[clamp(2.6rem,7.2vw,6.8rem)] text-white [text-shadow:0_6px_24px_rgba(0,0,0,0.36)]"
        >
          <span className="block overflow-hidden py-0.5">
            <span data-hero-line className="block will-change-transform">
              <span>WHERE </span>
              <span className="opacity-0" aria-hidden="true">
                THE
              </span>
            </span>
          </span>
          <span className="block overflow-hidden py-0.5">
            <span data-hero-line className="block will-change-transform">
              <span>WILD STILL </span>
              <span className="opacity-0" aria-hidden="true">
                BELONGS.
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* LAYER 4 (z-30): Pixel-Exact Foreground Danphe Cutout */}
      <div
        ref={fgLayerRef}
        data-bird
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 z-30 will-change-transform"
      >
        <Image
          src="/images/hero/dafhe-foreground.png"
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-[70%_center] md:object-[54%_center]"
        />
      </div>

      {/* LAYER 4B (z-32): Color-Inverted "WILD" and "BELONGS." Only (100% Pixel-Aligned) */}
      <div
        ref={invertedTitleRef}
        data-title
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[32] flex flex-col items-center justify-center px-6 sm:px-10 -translate-y-[8%] md:-translate-y-[7%] text-center mix-blend-difference"
      >
        <p className="mb-3 sm:mb-4 text-[11px] sm:text-base md:text-[17px] font-medium uppercase tracking-[0.26em] [word-spacing:0.3em] opacity-0">
          Protecting Nepal&apos;s Birds &amp; Biodiversity
        </p>

        <div className="font-display font-semibold uppercase leading-[0.9] tracking-[0.06em] [word-spacing:0.22em] text-[clamp(1.6rem,8vw,3.6rem)] md:text-[clamp(2.6rem,7.2vw,6.8rem)] text-white">
          <span className="block overflow-hidden py-0.5">
            <span data-hero-line className="block will-change-transform">
              <span className="opacity-0">WHERE </span>
              <span>THE</span>
            </span>
          </span>
          <span className="block overflow-hidden py-0.5">
            <span data-hero-line className="block will-change-transform">
              <span className="opacity-0">WILD STILL </span>
              <span>BELONGS.</span>
            </span>
          </span>
        </div>
      </div>

      {/* Strong Bottom Legibility Scrim (z-35) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 sm:h-96 z-[35] bg-gradient-to-t from-black via-black/80 to-transparent"
      />

      {/* LAYER 5 (z-40): Clean, High-Contrast Documentary Bottom Bar */}
      <div
        data-controls
        className="absolute inset-x-0 bottom-0 z-40 mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12 pb-6 sm:pb-12 lg:pb-20 xl:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_auto_1fr] items-end gap-5 sm:gap-6 lg:gap-5 xl:gap-8">
          {/* Bottom Left: Partner Identity + Merged Neighbourhood Bird Count & Conservation Description */}
          <div data-hero-hud className="max-w-md lg:max-w-sm space-y-2">
            <p className="relative text-[10px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] [word-spacing:0.22em] text-white/80">
              <span
                className="hidden sm:block absolute -left-7 top-1/2 -translate-y-1/2 h-px w-5 bg-white/60"
                aria-hidden="true"
              />
              <span>BirdLife International Partner in Nepal</span>
            </p>
            <p className="text-sm sm:text-[16px] xl:text-[17px] leading-relaxed [word-spacing:0.16em] text-white font-normal [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
              Join Nepal’s neighbourhood bird count. Help us learn which birds
              live alongside you.
            </p>
          </div>

          {/* Bottom Centre: Equal-Width Ghost Rounded Button + Link with Arrow Icon */}
          <div
            data-hero-hud
            className="flex flex-wrap items-center justify-start lg:justify-center gap-2 sm:gap-4 xl:gap-5"
          >
            <Link
              href="/news/chhimeki-chara-neighbourhood-bird-count-nepal"
              className="inline-flex min-w-[175px] xl:min-w-[205px] items-center justify-center rounded-full border border-white/75 bg-transparent px-6 xl:px-7 py-3 xl:py-3.5 text-xs font-semibold uppercase tracking-[0.16em] xl:tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white hover:border-white hover:text-canopy"
            >
              About the count
            </Link>

            <Link
              href="/birds"
              className="group inline-flex min-w-[175px] xl:min-w-[205px] items-center justify-center gap-2 py-3 xl:py-3.5 text-xs font-semibold uppercase tracking-[0.16em] xl:tracking-[0.18em] text-white/92 hover:text-white transition-colors"
            >
              <span className="relative">
                Explore Nepal&apos;s Birds
                <span className="pointer-events-none absolute inset-x-0 -bottom-1 h-px bg-white/55 group-hover:bg-white transition-colors" />
              </span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Spacer to preserve 3-column grid alignment while partner logos float sticky */}
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>

      {/* Opening Cinema Curtain Veil */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[45] bg-canopy opacity-0"
      />

      {/* Sticky Conservation Partner Logos (visible from Hero through Hope section) */}
      <div
        ref={stickyPartnersRef}
        aria-label="Conservation Partners"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden lg:block transition-[opacity,filter] duration-500 ease-out"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12 pb-6 sm:pb-12 lg:pb-20 xl:pb-24 flex justify-end">
          <div className="flex items-center gap-5 xl:gap-8 pointer-events-auto">
            {PARTNER_LOGOS.map((partner) => (
              <Image
                key={partner.name}
                src={partner.src}
                alt={partner.name}
                width={150}
                height={56}
                className={`${partner.className} object-contain opacity-95 hover:opacity-100 transition-opacity`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
