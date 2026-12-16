"use client";

import Image from "next/image";
import type { BirdBookEntry } from "@/data/birdBookData";

interface BookLeftPageProps {
  bird: BirdBookEntry;
}

export function BookLeftPage({ bird }: BookLeftPageProps) {
  const { composition } = bird;
  const displayNumber = String(bird.number).padStart(2, "0");

  return (
    <article
      aria-label={`Left page: ${bird.commonName}`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F9F7F2] text-[#151816] px-7 pt-8 pb-7 sm:px-10 sm:pt-9 sm:pb-8 xl:px-12 xl:pt-11 xl:pb-9"
    >
      {/* Cotton-rag paper micro-grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Realistic 3D cylindrical page-arch lighting + deep center spine ambient occlusion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background:
            "linear-gradient(90deg, rgba(16,18,16,0.045) 0%, rgba(255,255,255,0.52) 16%, rgba(255,255,255,0) 50%, rgba(16,18,16,0.018) 84%, rgba(16,18,16,0.085) 95%, rgba(16,18,16,0.19) 100%)",
        }}
      />

      {/* TOP REGION: Monumental thin Cormorant numeral + generously spaced Swiss metadata ledger */}
      <header className="relative z-20 flex items-start gap-9 sm:gap-12 xl:gap-16">
        <span
          aria-label={`Species ${displayNumber}`}
          className="shrink-0 font-display text-[76px] sm:text-[88px] xl:text-[102px] font-light leading-[0.72] tracking-[-0.055em] text-[#141715]"
        >
          {displayNumber}
        </span>

        <dl className="flex-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 font-mono text-[8.5px] xl:text-[9px] leading-[1.4] text-[#2C312E]/85 pt-1">
          <dt className="font-medium uppercase tracking-[0.16em] text-[#7A827C]">
            Species
          </dt>
          <dd className="text-[#141715] font-medium tracking-[0.01em]">
            {bird.commonName}
            <span className="font-nepali text-[11.5px] font-normal text-[#9A5828] ml-2">
              {bird.nepaliName}
            </span>
          </dd>

          <dt className="font-medium uppercase tracking-[0.16em] text-[#7A827C]">
            Binomial
          </dt>
          <dd className="font-display italic text-[14px] leading-none text-[#3C443F]">
            {bird.scientificName}
          </dd>

          <dt className="font-medium uppercase tracking-[0.16em] text-[#7A827C]">
            Order
          </dt>
          <dd className="truncate">
            {bird.order} / {bird.family}
          </dd>

          <dt className="font-medium uppercase tracking-[0.16em] text-[#7A827C]">
            Altitude
          </dt>
          <dd className="truncate">{bird.elevationRange}</dd>

          <dt className="font-medium uppercase tracking-[0.16em] text-[#7A827C]">
            Presence
          </dt>
          <dd className="truncate">{bird.residency}</dd>
        </dl>
      </header>

      {/* LOWER ~64% REGION: Generous gallery breathing space above + sculptural 3-pose cutout collage */}
      <div className="relative z-20 mt-auto pt-8 sm:pt-10 grid grid-cols-12 gap-5 items-end h-[64%]">
        {/* Left editorial field note */}
        <div className="col-span-4 flex flex-col justify-end pb-3 pr-1 z-20">
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#9A5828] mb-2">
            Field Note
          </span>
          <p className="font-sans text-[11px] xl:text-[11.5px] leading-[1.74] text-[#2C312E]/90">
            {bird.editorialIntro}
          </p>
          {(bird.protectedInNepal || bird.endemicToNepal) && (
            <p className="mt-3 pt-2.5 border-t border-[#151816]/10 font-mono text-[8px] uppercase tracking-[0.15em] text-[#1E4733]">
              {bird.endemicToNepal
                ? "Endemic to Nepal"
                : "Legally Protected · NPWC Act"}
            </p>
          )}
        </div>

        {/* Right/Center Sculptural Layered Collage */}
        <div className="col-span-8 relative h-full min-h-[250px] w-full select-none">
          {/* 1. Trimmed warm bone-linen backdrop sitting delicately just above the rear bird */}
          <div
            aria-hidden="true"
            className="absolute top-[11%] right-[7%] w-[52%] h-[56%] bg-[#ECE5D6]"
          />

          {/* 2. Fine crisp white architectural frame intersecting between layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[29%] left-[41%] w-[29%] h-[35%] border-[2px] border-white/95 z-10"
          />

          {composition.hasTransparentCutouts &&
          composition.leftCutoutImage &&
          composition.leftBackCutoutImage &&
          composition.leftFlightBwCutoutImage ? (
            <>
              {/* 3. Rear-facing perched bird tucked inside the warm bone plate */}
              <div className="absolute top-[14%] right-[7%] w-[38%] h-[42%] z-10">
                <Image
                  src={composition.leftBackCutoutImage}
                  alt={`${bird.commonName} rear perched pose`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 24vw, 190px"
                  className="object-contain drop-shadow-[0_8px_14px_rgba(20,24,22,0.12)]"
                />
              </div>

              {/* 4. Hero front-facing perched bird breaking out of the frame */}
              <div className="absolute bottom-[0%] left-[1%] w-[59%] h-[85%] z-20">
                <Image
                  src={composition.leftCutoutImage}
                  alt={`${bird.commonName} front three-quarter perch`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 38vw, 300px"
                  className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(16,20,18,0.22)]"
                />
              </div>

              {/* 5. Monochrome mid-flight bird swooping across lower-right */}
              <div className="absolute bottom-[4%] right-[0%] w-[45%] h-[39%] z-30">
                <Image
                  src={composition.leftFlightBwCutoutImage}
                  alt={`${bird.commonName} monochrome flight study`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 28vw, 230px"
                  className="object-contain drop-shadow-[0_10px_18px_rgba(16,20,18,0.16)]"
                />
              </div>
            </>
          ) : (
            <>
              <div className="absolute top-[15%] right-[9%] w-[33%] h-[36%] overflow-hidden z-10">
                <Image
                  src={composition.leftHeroImage}
                  alt={`${bird.commonName} rear angle`}
                  fill
                  sizes="(max-width: 1024px) 22vw, 160px"
                  className="object-cover -scale-x-100 sepia-[0.08]"
                  style={{
                    objectPosition: composition.leftHeroPosition ?? "center 30%",
                  }}
                />
              </div>
              <div className="absolute bottom-[2%] left-[2%] w-[54%] h-[74%] overflow-hidden z-20 shadow-[0_14px_30px_rgba(20,24,22,0.16)]">
                <Image
                  src={composition.leftHeroImage}
                  alt={`${bird.commonName} primary study`}
                  fill
                  sizes="(max-width: 1024px) 34vw, 250px"
                  className="object-cover"
                  style={{
                    objectPosition: composition.leftHeroPosition ?? "center 35%",
                  }}
                />
              </div>
              <div className="absolute bottom-[5%] right-[2%] w-[34%] h-[28%] overflow-hidden z-30 border-2 border-[#F9F7F2] shadow-[0_8px_18px_rgba(20,24,22,0.14)]">
                <Image
                  src={composition.leftDetailImage}
                  alt={`${bird.commonName} monochrome study`}
                  fill
                  sizes="(max-width: 1024px) 22vw, 150px"
                  className="object-cover grayscale contrast-[1.18]"
                  style={{ objectPosition: "center 28%" }}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
