"use client";

import { memo } from "react";
import Image from "next/image";
import { Feather } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";

export type SpreadBlueprint =
  | "photo-light"
  | "stone-panorama"
  | "dark-light-mosaic"
  | "moss-photo-ribbon"
  | "light-dark-split"
  | "linen-vertical";

const BLUEPRINT_SEQUENCE: SpreadBlueprint[] = [
  "photo-light",
  "stone-panorama",
  "dark-light-mosaic",
  "moss-photo-ribbon",
  "light-dark-split",
  "linen-vertical",
];

/**
 * Deterministic, organic blueprint assignment so consecutive spreads always
 * vary in surface tone, staggered flow, and image composition.
 */
export function getSpreadBlueprint(bird: BirdBookEntry): SpreadBlueprint {
  if (bird.number === 1) return "photo-light";
  if (bird.composition.layoutVariant === "panoramic-bleed") {
    return "stone-panorama";
  }
  const idx = (bird.number * 5 + 1) % BLUEPRINT_SEQUENCE.length;
  return BLUEPRINT_SEQUENCE[idx];
}

interface BookLeftPageProps {
  bird: BirdBookEntry;
}

function LeftSpineShadow({ dark: _dark }: { dark?: boolean } = {}) {
  void _dark;
  return null;
}

function splitFirstSentence(text: string): [string, string] {
  const idx = text.indexOf(". ");
  if (idx === -1) return [text, ""];
  return [text.slice(0, idx + 1), text.slice(idx + 2)];
}

function formatSitesShort(bird: BirdBookEntry): string {
  return bird.sites
    .slice(0, 3)
    .map((s) =>
      s.name
        .replace(" National Park", "")
        .replace(" Conservation Area", "")
        .replace(" Wildlife Reserve", "")
        .replace(" Hunting Reserve", "")
        .replace(" Forest Landscape IBA", "")
        .replace(" Mountain Forest IBA", "")
        .replace(" Forest IBA", "")
        .replace(" Farmland IBA", "")
    )
    .join(" · ");
}

function BookLeftPageInner({ bird }: BookLeftPageProps) {
  const { composition } = bird;
  const blueprint = getSpreadBlueprint(bird);
  const [introLead, introRest] = splitFirstSentence(bird.editorialIntro);
  const pageNum = String(bird.leftPageNumber).padStart(3, "0");

  /* =========================================================================
     TEMPLATE 1: `photo-light` (Himalayan Monal Signature — Exact Screenshot Layout)
     - Top-Left sky: Monumental Title + Nepali + Scientific Name
     - Top-Right sky (high above crest): Compact borderless Plumage glass note
     - Mid-Left mist valley: Borderless almost-transparent Opening Monograph
     - Bottom-Left foreground: Borderless almost-transparent Habitat note
     - Bottom-Right corner: Minimal, informative archival white-paper card
     ========================================================================= */
  if (blueprint === "photo-light") {
    return (
      <article
        aria-label={`Left page: ${bird.commonName}`}
        className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-canopy text-paper px-6 py-5 sm:px-7 sm:py-5"
      >
        <LeftSpineShadow dark />

        <Image
          src={composition.panoramicImage}
          alt={`${bird.commonName} in habitat`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-cover"
          style={{
            objectPosition:
              bird.number === 1
                ? "64% 40%"
                : (composition.leftHeroPosition ?? "62% 38%"),
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(circle at 65% 52%, rgba(11,25,18,0.02) 18%, rgba(11,25,18,0.48) 88%)",
          }}
        />

        {/* Running Folio */}
        <div className="relative z-20 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.18em] text-paper/85 shrink-0">
          <div className="flex items-center gap-3">
            <span className="tabular-nums font-semibold text-paper">
              {pageNum}
            </span>
            <span>
              {bird.order} · {bird.family}
            </span>
          </div>
          <span>
            {bird.number === 1 ? "National Bird of Nepal" : bird.residency}
          </span>
        </div>

        {/* Top Row: Monumental Title (Left Sky) + Compact Plumage Note (High Top-Right Sky, Clear of Crest) */}
        <div className="relative z-20 flex items-start justify-between gap-4 shrink-0">
          <div className="max-w-[56%]">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h1 className="font-display text-[36px] xl:text-[44px] font-semibold uppercase leading-[0.88] tracking-[-0.025em] text-paper">
                {bird.commonName}
              </h1>
              <span className="font-nepali text-[18px] xl:text-[20px] text-ochre-light">
                {bird.nepaliName}
              </span>
            </div>
            <p className="mt-1 font-display italic text-[14.5px] text-paper/85">
              {bird.scientificName}
            </p>
          </div>

          <div className="hidden sm:block max-w-[38%] bg-[#0B1912]/62 px-3 py-2 text-paper text-right">
            <p className="font-sans text-[10.5px] leading-[1.44] text-paper/92">
              <strong className="font-semibold text-ochre-light">
                Plumage.
              </strong>{" "}
              {bird.fieldMarks}
            </p>
          </div>
        </div>

        {/* Mid-Left Mist Valley: Borderless Almost-Transparent Opening Monograph (Full Text, Zero Ellipsis) */}
        <div className="relative z-20 sm:w-[48%] self-start bg-[#0B1912]/64 px-4 py-3 text-paper my-auto">
          <p className="font-sans text-[11.5px] xl:text-[12px] leading-[1.54] text-paper/95">
            <strong className="font-semibold text-paper">{introLead}</strong>
            {introRest ? ` ${introRest}` : ""}
          </p>
        </div>

        {/* Bottom Row: Habitat Glass Box (Bottom-Left) + Minimal Informative White Card (Bottom-Right) */}
        <div className="relative z-20 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 shrink-0">
          <div className="sm:max-w-[50%] bg-[#0B1912]/66 px-3.5 py-2.5 text-paper">
            <p className="font-sans text-[11px] leading-[1.48] text-paper/92">
              <strong className="font-semibold text-ochre-light">
                Habitat.
              </strong>{" "}
              {bird.habitatSummary}
            </p>
          </div>

          <div className="sm:w-[46%] bg-paper text-ink px-4 py-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.34)] space-y-2">
            <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-1.5 font-mono text-[8px] uppercase tracking-[0.13em]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-forest">
                <Feather className="h-3 w-3 text-ochre" />
                {bird.family}
              </span>
              <span className="text-mist">{bird.order}</span>
            </div>

            <p className="font-sans text-[10.5px] leading-[1.44] text-[#35413A]">
              <strong className="font-semibold text-forest">Plumage.</strong>{" "}
              {bird.physical.plumage}.
            </p>

            <p className="font-sans text-[10.5px] leading-[1.44] text-[#35413A]">
              <strong className="font-semibold text-forest">Voice.</strong>{" "}
              {bird.callProfile.description}
            </p>

            <p className="border-t border-ink/10 pt-1.5 font-mono text-[8.5px] tracking-[0.05em] text-mist">
              {formatSitesShort(bird)}
            </p>
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 2: `stone-panorama` (Warm Stone-Linen Cross-Gutter Encyclopedia)
     Exact 3-row grid [auto / 1fr / auto] with 12px readable book prose above
     and below the cross-gutter panoramic sweep — zero overlap, zero clipping!
     ========================================================================= */
  if (blueprint === "stone-panorama") {
    return (
      <article
        aria-label={`Left page: ${bird.commonName}`}
        className="relative grid h-full w-full grid-rows-[auto_1fr_auto] overflow-hidden bg-parchment-deep text-ink"
      >
        <LeftSpineShadow />

        {/* Row 1: Folio + Monumental Title & Binomial */}
        <div className="relative z-20 px-6 pt-4 pb-3 sm:px-7 sm:pt-5 space-y-2 shrink-0">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
            <span>
              <strong className="tabular-nums text-ink mr-2.5">
                {pageNum}
              </strong>
              {bird.order}
            </span>
            <span>{bird.family}</span>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h1 className="font-display text-[32px] xl:text-[38px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-ink">
                {bird.commonName}
              </h1>
              <span className="font-nepali text-[17px] text-ochre">
                {bird.nepaliName}
              </span>
            </div>
            <span className="font-display italic text-[14.5px] text-ink/75">
              {bird.scientificName}
            </span>
          </div>
        </div>

        {/* Row 2 (1fr): Seamless Cross-Gutter Panoramic Plate (Left Half) */}
        <div className="relative z-20 w-full h-full min-h-[210px] overflow-hidden bg-canopy-mid">
          <div className="relative h-full w-[200%] left-0">
            <Image
              src={composition.panoramicImage}
              alt={`${bird.commonName} panoramic spread`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1320px"
              className="object-cover"
              style={{ objectPosition: "center 38%" }}
            />
          </div>

          <div className="absolute bottom-3 left-5 right-10 z-10 bg-[#0B1912]/64 px-4 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/95">
              <strong className="font-semibold text-ochre-light">
                Plumage.
              </strong>{" "}
              {bird.fieldMarks}
            </p>
          </div>
        </div>

        {/* Row 3: Rich 12px Opening Monograph + Habitat on Warm Stone */}
        <div className="relative z-20 px-6 py-4 sm:px-7 sm:py-5 space-y-2.5 shrink-0">
          <p className="font-sans text-[12px] xl:text-[12.5px] leading-[1.58] text-[#222D27]">
            <strong className="font-semibold text-ink">{introLead}</strong>
            {introRest ? ` ${introRest}` : ""}
          </p>
          <p className="font-sans text-[11.5px] leading-[1.52] text-[#35413A]">
            <strong className="font-semibold text-forest">Habitat.</strong>{" "}
            {bird.habitatSummary} ({formatSitesShort(bird)})
          </p>
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 3: `dark-light-mosaic` (Flipped Subject-Left Full-Bleed Dark)
     Flow-staggered pockets anchored right/left/right so zero overlap can occur
     while keeping 12px crisp readable prose and letting a left-side subject shine.
     ========================================================================= */
  if (blueprint === "dark-light-mosaic") {
    return (
      <article
        aria-label={`Left page: ${bird.commonName}`}
        className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-[#0E1A14] text-paper px-6 py-5 sm:px-7 sm:py-5"
      >
        <LeftSpineShadow dark />

        <Image
          src={composition.leftHeroImage}
          alt={`${bird.commonName} moody portrait plate`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-cover"
          style={{
            objectPosition: composition.leftHeroPosition ?? "32% 28%",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(circle at 30% 48%, rgba(11,25,18,0.04) 16%, rgba(11,25,18,0.56) 86%)",
          }}
        />

        {/* Row 1: Folio */}
        <div className="relative z-20 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-paper/85 shrink-0">
          <span className="tabular-nums font-semibold text-paper">
            {pageNum} · {bird.order}
          </span>
          <span>{bird.family}</span>
        </div>

        {/* Row 2: Top-Right Title & Binomial (Mirrored from Monal) */}
        <div className="relative z-20 sm:w-[68%] self-end sm:text-right shrink-0">
          <div className="flex flex-wrap sm:justify-end items-baseline gap-x-2.5">
            <h1 className="font-display text-[34px] xl:text-[42px] font-semibold uppercase leading-[0.88] tracking-[-0.025em] text-paper">
              {bird.commonName}
            </h1>
            <span className="font-nepali text-[18px] text-ochre-light">
              {bird.nepaliName}
            </span>
          </div>
          <p className="mt-1 font-display italic text-[15px] text-paper/85">
            {bird.scientificName}
          </p>
        </div>

        {/* Row 3: Mid-Right Staggered Opening Narrative */}
        <div className="relative z-20 sm:w-[60%] self-end bg-[#0B1912]/64 px-4 py-3 text-paper">
          <p className="font-sans text-[12px] xl:text-[12.5px] leading-[1.56] text-paper/95">
            <strong className="font-semibold text-paper">{introLead}</strong>
            {introRest ? ` ${introRest}` : ""}
          </p>
        </div>

        {/* Row 4: Bottom-Left Habitat + Bottom-Right Plumage */}
        <div className="relative z-20 grid grid-cols-12 gap-3 items-end shrink-0">
          <div className="col-span-12 sm:col-span-5 bg-[#0B1912]/66 px-3.5 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/92">
              <strong className="font-semibold text-ochre-light">
                Habitat.
              </strong>{" "}
              {bird.habitatSummary}
            </p>
          </div>

          <div className="col-span-12 sm:col-span-7 bg-[#0B1912]/66 px-4 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/95">
              <strong className="font-semibold text-ochre-light">
                Plumage.
              </strong>{" "}
              {bird.fieldMarks}
            </p>
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 4: `moss-photo-ribbon` (Deep Moss-Slate Botanical Atlas Left)
     One generous offset hero photograph (no cramped 3-photo stack!) leaving
     abundant room for 12px readable book prose and plumage details.
     ========================================================================= */
  if (blueprint === "moss-photo-ribbon") {
    return (
      <article
        aria-label={`Left page: ${bird.commonName}`}
        className="relative grid h-full w-full grid-rows-[auto_44%_1fr] overflow-hidden bg-[#182921] text-paper px-6 py-5 sm:px-7 sm:py-5"
      >
        <LeftSpineShadow dark />

        <div className="relative z-20 flex items-center justify-between border-b border-parchment/14 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-parchment/70">
          <span>
            <strong className="tabular-nums text-paper mr-2.5">{pageNum}</strong>
            {bird.order}
          </span>
          <span>{bird.family}</span>
        </div>

        {/* Generous Upper Specimen Plate (44%) */}
        <div className="relative z-20 my-3.5 overflow-hidden bg-canopy">
          <Image
            src={composition.leftHeroImage}
            alt={`${bird.commonName} primary field plate`}
            fill
            priority
            sizes="580px"
            className="object-cover"
            style={{
              objectPosition: composition.leftHeroPosition ?? "center 25%",
            }}
          />
          <div className="absolute top-3 right-3 z-10 bg-[#0B1912]/66 px-2.5 py-1 text-paper">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ochre-light">
              {bird.elevationRange.replace(" to ", "–")} · {bird.residency}
            </p>
          </div>
        </div>

        {/* Generous Lower Editorial Block (12px readable prose) */}
        <div className="relative z-20 flex flex-col justify-between gap-2.5">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <h1 className="font-display text-[32px] xl:text-[38px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-paper">
                  {bird.commonName}
                </h1>
                <span className="font-nepali text-[17px] text-ochre-light">
                  {bird.nepaliName}
                </span>
              </div>
              <span className="font-display italic text-[14.5px] text-parchment/75">
                {bird.scientificName}
              </span>
            </div>
          </div>

          <p className="font-sans text-[12px] xl:text-[12.5px] leading-[1.58] text-parchment/95">
            <strong className="font-semibold text-paper">{introLead}</strong>
            {introRest ? ` ${introRest}` : ""}
          </p>

          <p className="font-sans text-[11.5px] leading-[1.54] text-parchment/85">
            <strong className="font-semibold text-ochre-light">Plumage.</strong>{" "}
            {bird.fieldMarks} {bird.habitatSummary}
          </p>
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 5: `light-dark-split` (Archival Paper Specimen Left)
     One crisp right-side portrait/cutout + generous 12px editorial column left,
     above a clean 36% wide habitat band with borderless glass note.
     ========================================================================= */
  if (blueprint === "light-dark-split") {
    return (
      <article
        aria-label={`Left page: ${bird.commonName}`}
        className="relative grid h-full w-full grid-rows-[auto_1fr_36%] overflow-hidden bg-paper text-ink px-6 pt-5 pb-0 sm:px-7 sm:pt-5"
      >
        <LeftSpineShadow />

        <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
          <span>
            <strong className="tabular-nums text-ink mr-2.5">{pageNum}</strong>
            {bird.order}
          </span>
          <span>{bird.family}</span>
        </div>

        {/* Middle Row: Generous Title + 12px Intro & Plumage (left) beside Portrait (right) */}
        <div className="relative z-20 grid grid-cols-12 gap-4 py-4 min-h-0">
          <div className="col-span-7 flex flex-col justify-between gap-2.5 min-h-0">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <h1 className="font-display text-[32px] xl:text-[36px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-ink">
                  {bird.commonName}
                </h1>
                <span className="font-nepali text-[17px] text-ochre">
                  {bird.nepaliName}
                </span>
              </div>
              <p className="mt-0.5 font-display italic text-[14.5px] text-mist">
                {bird.scientificName}
              </p>
            </div>

            <p className="font-sans text-[12px] leading-[1.58] text-[#222D27]">
              <strong className="font-semibold text-ink">{introLead}</strong>
              {introRest ? ` ${introRest}` : ""}
            </p>

            <p className="font-sans text-[11.5px] leading-[1.52] text-[#35413A]">
              <strong className="font-semibold text-forest">Plumage.</strong>{" "}
              {bird.fieldMarks}
            </p>
          </div>

          <div className="col-span-5 relative overflow-hidden bg-parchment-deep">
            <Image
              src={composition.leftCutoutImage ?? composition.leftHeroImage}
              alt={`${bird.commonName} portrait`}
              fill
              priority
              sizes="260px"
              className={
                composition.leftCutoutImage
                  ? "object-contain object-bottom"
                  : "object-cover"
              }
              style={{
                objectPosition: composition.leftHeroPosition ?? "center 25%",
              }}
            />
          </div>
        </div>

        {/* Bottom 36%: Wide Habitat Plate + Borderless Glass Habitat Note */}
        <div className="relative z-20 -mx-6 sm:-mx-7 overflow-hidden bg-parchment-deep">
          <Image
            src={composition.leftSecondaryImage}
            alt={`${bird.commonName} landscape habitat`}
            fill
            sizes="680px"
            className="object-cover"
          />
          <div className="absolute bottom-3.5 left-6 right-8 z-10 bg-[#0B1912]/66 px-4 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/95">
              <strong className="font-semibold text-ochre-light">
                Habitat.
              </strong>{" "}
              {bird.habitatSummary} ({formatSitesShort(bird)})
            </p>
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 6: `linen-vertical` (Warm Clay-Linen Heron Poster Left)
     Giant vertical displayWord behind a single bold right-offset specimen
     plate, paired with spacious 12px title, intro, plumage & habitat prose!
     ========================================================================= */
  return (
    <article
      aria-label={`Left page: ${bird.commonName}`}
      className="relative grid h-full w-full grid-rows-[auto_46%_1fr] overflow-hidden bg-[#E8E1D3] text-ink px-6 py-5 sm:px-7 sm:py-5"
    >
      <LeftSpineShadow />

      {/* Giant Vertical Display Word (Heron Ref) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-10 left-3 z-10 flex items-center select-none overflow-hidden"
      >
        <span
          className="font-sans text-[86px] xl:text-[102px] font-bold uppercase leading-[0.8] tracking-[0.06em] text-ink/[0.065]"
          style={{ writingMode: "vertical-rl" }}
        >
          {bird.displayWord}
        </span>
      </div>

      <div className="relative z-20 flex items-center justify-between border-b border-ink/12 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
        <span>
          <strong className="tabular-nums text-ink mr-2.5">{pageNum}</strong>
          {bird.order}
        </span>
        <span>{bird.family}</span>
      </div>

      {/* Offset Specimen Plate (46% height) */}
      <div className="relative z-20 my-3.5 ml-auto w-[82%] overflow-hidden bg-parchment shadow-[0_14px_28px_rgba(19,26,22,0.14)]">
        <Image
          src={composition.leftHeroImage}
          alt={`${bird.commonName} specimen plate`}
          fill
          priority
          sizes="480px"
          className="object-cover"
          style={{
            objectPosition: composition.leftHeroPosition ?? "center 25%",
          }}
        />
        <div className="absolute bottom-3 left-3 right-3 z-10 bg-[#0B1912]/66 px-3.5 py-2 text-paper">
          <p className="font-sans text-[11px] leading-[1.48] text-paper/95">
            <strong className="font-semibold text-ochre-light">Plumage.</strong>{" "}
            {bird.fieldMarks}
          </p>
        </div>
      </div>

      {/* Generous Lower Editorial Prose (12px readable book type) */}
      <div className="relative z-20 flex flex-col justify-between gap-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <h1 className="font-display text-[32px] xl:text-[38px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-ink">
              {bird.commonName}
            </h1>
            <span className="font-nepali text-[17px] text-ochre">
              {bird.nepaliName}
            </span>
          </div>
          <span className="font-display italic text-[14.5px] text-ink/75">
            {bird.scientificName}
          </span>
        </div>

        <p className="font-sans text-[12px] xl:text-[12.5px] leading-[1.58] text-[#222D27]">
          <strong className="font-semibold text-ink">{introLead}</strong>
          {introRest ? ` ${introRest}` : ""}
        </p>

        <p className="font-sans text-[11.5px] leading-[1.52] text-[#35413A]">
          <strong className="font-semibold text-ink">Habitat.</strong>{" "}
          {bird.habitatSummary} ({formatSitesShort(bird)})
        </p>
      </div>
    </article>
  );
}

export const BookLeftPage = memo(BookLeftPageInner);
