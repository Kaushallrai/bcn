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
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#161917] px-7 pt-8 pb-6 sm:px-9 sm:pt-9 sm:pb-7 xl:px-11 xl:pt-10 xl:pb-8"
    >
      {/* Realistic 3D cylindrical paper curvature light + deep spine gutter shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.035) 0%, rgba(255,255,255,0.45) 14%, rgba(255,255,255,0) 48%, rgba(0,0,0,0.015) 84%, rgba(0,0,0,0.07) 95%, rgba(0,0,0,0.16) 100%)",
        }}
      />

      {/* TOP REGION: Huge monumental number (01) at top-left + generously spaced metadata list */}
      <header className="relative z-10 flex items-start gap-8 sm:gap-12 xl:gap-16">
        <span
          aria-label={`Species number ${displayNumber}`}
          className="shrink-0 font-display text-[72px] sm:text-[84px] xl:text-[96px] font-light leading-[0.76] tracking-[-0.05em] text-[#151816]"
        >
          {displayNumber}
        </span>

        {/* Clean open-book metadata list with ample breathing room from the huge number */}
        <dl className="flex-1 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-1 font-mono text-[8.5px] xl:text-[9px] leading-[1.45] text-[#282C29]/85 pt-1">
          <dt className="font-semibold uppercase tracking-[0.12em] text-[#151816]">
            Species
          </dt>
          <dd className="text-[#151816] font-medium">
            {bird.commonName}{" "}
            <span className="font-nepali text-[11px] font-normal text-[#8E5326] ml-1">
              {bird.nepaliName}
            </span>
          </dd>

          <dt className="font-semibold uppercase tracking-[0.12em] text-[#151816]">
            Scientific
          </dt>
          <dd className="font-display italic text-[13px] leading-none text-[#3D4440]">
            {bird.scientificName}
          </dd>

          <dt className="font-semibold uppercase tracking-[0.12em] text-[#151816]">
            Taxonomy
          </dt>
          <dd className="truncate">
            {bird.order} · {bird.family}
          </dd>

          <dt className="font-semibold uppercase tracking-[0.12em] text-[#151816]">
            Elevation
          </dt>
          <dd className="truncate">{bird.elevationRange}</dd>

          <dt className="font-semibold uppercase tracking-[0.12em] text-[#151816]">
            Residency
          </dt>
          <dd className="truncate">{bird.residency}</dd>
        </dl>
      </header>

      {/* LOWER REGION: Positioned slightly lower with generous top whitespace + trimmed cream plate */}
      <div className="relative z-10 mt-auto pt-8 sm:pt-10 grid grid-cols-12 gap-4 items-end h-[64%]">
        {/* Left editorial intro column aligned toward the lower half */}
        <div className="col-span-4 flex flex-col justify-end pb-4 pr-1 z-20">
          <p className="font-display italic text-[13.5px] text-[#7D5533] mb-2">
            Field Note
          </p>
          <p className="font-sans text-[11px] xl:text-[11.5px] leading-[1.7] text-[#2B302D]/90">
            {bird.editorialIntro}
          </p>
        </div>

        {/* Right/Center Robin Collage: Trimmed cream backdrop sitting just above the back bird */}
        <div className="col-span-8 relative h-full min-h-[250px] w-full select-none">
          {/* 1. Trimmed warm cream backdrop plate — sits just slightly above the back bird */}
          <div
            aria-hidden="true"
            className="absolute top-[11%] right-[7%] w-[52%] h-[58%] bg-[#EFE9DC]"
          />

          {/* 2. Crisp thin white inner frame intersecting behind the front bird */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[30%] left-[41%] w-[29%] h-[36%] border-[2.5px] border-white z-10"
          />

          {composition.hasTransparentCutouts &&
          composition.leftCutoutImage &&
          composition.leftBackCutoutImage &&
          composition.leftFlightBwCutoutImage ? (
            <>
              {/* 3. Secondary perched bird behind, facing right */}
              <div className="absolute top-[14%] right-[7%] w-[38%] h-[42%] z-10">
                <Image
                  src={composition.leftBackCutoutImage}
                  alt={`${bird.commonName} rear perched angle`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 24vw, 185px"
                  className="object-contain drop-shadow-[0_6px_12px_rgba(20,24,22,0.12)]"
                />
              </div>

              {/* 4. Primary large front-facing bird overlapping left of cream plate & white frame */}
              <div className="absolute bottom-[0%] left-[2%] w-[58%] h-[84%] z-20">
                <Image
                  src={composition.leftCutoutImage}
                  alt={`${bird.commonName} front three-quarter perch`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 38vw, 290px"
                  className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(18,22,20,0.2)]"
                />
              </div>

              {/* 5. Monochrome B&W mid-flight bird swooping across lower-right */}
              <div className="absolute bottom-[4%] right-[1%] w-[44%] h-[38%] z-30">
                <Image
                  src={composition.leftFlightBwCutoutImage}
                  alt={`${bird.commonName} monochrome flight study`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 28vw, 220px"
                  className="object-contain drop-shadow-[0_8px_16px_rgba(18,22,20,0.16)]"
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
              <div className="absolute bottom-[2%] left-[2%] w-[54%] h-[74%] overflow-hidden z-20 shadow-[0_12px_28px_rgba(20,24,22,0.16)]">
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
              <div className="absolute bottom-[5%] right-[2%] w-[34%] h-[28%] overflow-hidden z-30 border-2 border-[#FCFCFA] shadow-[0_8px_18px_rgba(20,24,22,0.14)]">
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
