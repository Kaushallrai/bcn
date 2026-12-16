"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const HERO_LOGOS = [
  {
    name: "Bird Conservation Nepal (BCN)",
    src: "/images/bcn/brand/logo.png",
    width: 148,
    height: 64,
    className: "h-9 sm:h-10 w-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]",
  },
  {
    name: "BirdLife International",
    src: "/images/partners/birdlife.svg",
    width: 140,
    height: 52,
    className:
      "h-9 sm:h-10 w-auto brightness-0 invert drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]",
  },
  {
    name: "ZEISS",
    src: "/images/partners/zeiss.svg",
    width: 96,
    height: 52,
    className: "h-9 sm:h-10 w-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]",
  },
] as const;

export interface EditorialPageHeroProps {
  id?: string;
  ariaLabel?: string;
  variant?: "split" | "centered";
  imageSrc: string;
  imageAlt: string;
  eyebrow: ReactNode;
  title: string;
  description: string;
  partnerCaption: ReactNode;
}

export function EditorialPageHero({
  id,
  ariaLabel,
  variant = "split",
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  partnerCaption,
}: EditorialPageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-page-hero-fade]", {
          y: 12,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      aria-labelledby={id}
      aria-label={!id ? ariaLabel : undefined}
      className="relative w-full h-[72svh] min-h-[520px] flex flex-col justify-between overflow-hidden bg-canopy text-parchment pt-28 sm:pt-32 pb-7 sm:pb-8"
    >
      {/* Full-bleed atmospheric backdrop with balanced scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canopy/48 via-canopy/24 to-canopy/70" />
      </div>

      {/* Main editorial headline & description — distinct per page */}
      {variant === "centered" ? (
        <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 xl:px-12">
          <div
            data-page-hero-fade
            className="h-6 flex items-center justify-center gap-3 text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase text-ochre-light mb-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
          >
            <span aria-hidden="true" className="h-px w-6 bg-ochre-light/80" />
            {eyebrow}
            <span aria-hidden="true" className="h-px w-6 bg-ochre-light/80" />
          </div>
          <h1
            id={id}
            data-page-hero-fade
            className="font-display text-[clamp(3.2rem,7vw,6rem)] font-medium leading-[0.95] tracking-[-0.02em] text-white drop-shadow-[0_4px_22px_rgba(0,0,0,0.32)]"
          >
            {title}
          </h1>
          <p
            data-page-hero-fade
            className="mt-4 max-w-lg text-[14.5px] sm:text-[16px] leading-[1.6] text-white/88 drop-shadow-[0_1px_8px_rgba(0,0,0,0.32)]"
          >
            {description}
          </p>
        </div>
      ) : (
        <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex flex-col justify-end pb-10 sm:pb-14 px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <div
                data-page-hero-fade
                className="h-6 flex items-center gap-2.5 text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase text-ochre-light mb-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
              >
                <span aria-hidden="true" className="h-px w-6 bg-ochre-light/80" />
                {eyebrow}
              </div>
              <h1
                id={id}
                data-page-hero-fade
                className="font-display text-[clamp(3rem,6vw,5.25rem)] font-medium leading-[0.96] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.3)]"
              >
                {title}
              </h1>
            </div>

            <div
              data-page-hero-fade
              className="lg:col-span-5 lg:border-l lg:border-white/25 lg:pl-7 lg:pb-1.5"
            >
              <p className="max-w-md text-[14.5px] sm:text-[16px] leading-[1.65] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.32)]">
                {description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Identical Lower Hero Bar: BCN, BirdLife International & ZEISS */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <div
          data-page-hero-fade
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 sm:pt-5 border-t border-white/22"
        >
          <p className="text-[12px] sm:text-[13px] text-white/85 max-w-md drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]">
            {partnerCaption}
          </p>

          <div
            aria-label="Bird Conservation Nepal, BirdLife International, and ZEISS"
            className="flex flex-wrap items-center gap-6 sm:gap-8 shrink-0"
          >
            {HERO_LOGOS.map((logo, idx) => (
              <div key={logo.name} className="flex items-center gap-6 sm:gap-8">
                {idx > 0 ? (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-7 w-px bg-white/25"
                  />
                ) : null}
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className={`${logo.className} object-contain opacity-95 hover:opacity-100 transition-opacity`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
