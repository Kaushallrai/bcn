"use client";

import { memo } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import { getSpreadBlueprint } from "@/components/bird-book/BookLeftPage";
import { BirdCallPlayer } from "@/components/bird-book/BirdCallPlayer";
import { cn } from "@/lib/utils";

interface BookRightPageProps {
  bird: BirdBookEntry;
  isMapOpen: boolean;
  onToggleMap: () => void;
}

const STATUS_DOT: Record<string, string> = {
  CR: "bg-crimson",
  EN: "bg-[#B85428]",
  VU: "bg-ochre",
  NT: "bg-[#4A6B82]",
  LC: "bg-forest",
  RE: "bg-[#4A4A4A]",
};

function RightSpineShadow({ dark: _dark }: { dark?: boolean } = {}) {
  void _dark;
  return null;
}

function SpeciesStatsRow({
  bird,
  dark = false,
}: {
  bird: BirdBookEntry;
  dark?: boolean;
}) {
  const items = [
    { label: "Length", value: bird.physical.length.replace(" to ", "–") },
    { label: "Wingspan", value: bird.physical.wingspan.replace(" to ", "–") },
    { label: "Weight", value: bird.physical.weight.replace(" to ", "–") },
    { label: "Elevation", value: bird.elevationRange.replace(" to ", "–") },
  ];

  return (
    <div
      className={cn(
        "grid grid-cols-2 sm:grid-cols-5 gap-x-2.5 gap-y-1.5 border-y py-2 tabular-nums shrink-0",
        dark ? "border-parchment/18" : "border-ink/12"
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <p
            className={cn(
              "font-mono text-[8px] uppercase tracking-[0.14em]",
              dark ? "text-parchment/65" : "text-mist"
            )}
          >
            {item.label}
          </p>
          <p
            className={cn(
              "font-sans text-[11px] font-medium truncate",
              dark ? "text-paper" : "text-ink"
            )}
          >
            {item.value}
          </p>
        </div>
      ))}

      <div className="min-w-0">
        <p
          className={cn(
            "font-mono text-[8px] uppercase tracking-[0.14em]",
            dark ? "text-parchment/65" : "text-mist"
          )}
        >
          IUCN
        </p>
        <p
          className={cn(
            "inline-flex items-center gap-1.5 font-sans text-[11px] font-medium truncate",
            dark ? "text-paper" : "text-ink"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 shrink-0 rounded-full",
              STATUS_DOT[bird.conservationStatus] ?? STATUS_DOT.LC
            )}
          />
          <span>{bird.conservationStatus}</span>
        </p>
      </div>
    </div>
  );
}

function MinimalFooter({
  bird,
  isMapOpen,
  onToggleMap,
  dark = false,
}: BookRightPageProps & { dark?: boolean }) {
  return (
    <footer className="relative z-20 shrink-0 pt-2 flex items-center justify-between gap-3">
      <BirdCallPlayer
        key={bird.slug}
        birdSlug={bird.slug}
        birdName={bird.commonName}
        callProfile={bird.callProfile}
        tone={dark ? "dark" : "light"}
      />

      <button
        type="button"
        onClick={onToggleMap}
        aria-expanded={isMapOpen}
        aria-controls="nepal-distribution-map-insert"
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors underline-offset-4 hover:underline shrink-0",
          dark
            ? isMapOpen
              ? "text-ochre-light underline"
              : "text-paper/90 hover:text-ochre-light"
            : isMapOpen
              ? "text-ochre underline"
              : "text-ink/85 hover:text-ochre"
        )}
      >
        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{isMapOpen ? "Close Map" : "Distribution Map"}</span>
      </button>
    </footer>
  );
}

function FullMonographProseColumns({ bird }: { bird: BirdBookEntry }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
      <div className="space-y-2.5">
        <p className="font-sans text-[12px] leading-[1.56] text-[#222D27]">
          <strong className="font-semibold text-forest">Ecology.</strong>{" "}
          {bird.detailedDescription}
        </p>
        <p className="font-sans text-[11.5px] leading-[1.54] text-[#35413A]">
          <strong className="font-semibold text-forest">Foraging.</strong>{" "}
          {bird.dietBehaviour}
        </p>
      </div>

      <div className="space-y-2.5">
        <p className="font-sans text-[11.5px] leading-[1.54] text-[#35413A]">
          <strong className="font-semibold text-forest">Breeding.</strong>{" "}
          {bird.breedingSeason}
        </p>
        <p className="font-sans text-[11.5px] leading-[1.54] text-[#35413A]">
          <strong className="font-semibold text-forest">Conservation.</strong>{" "}
          {bird.conservationNotes}
        </p>
      </div>
    </div>
  );
}

function BookRightPageInner({
  bird,
  isMapOpen,
  onToggleMap,
}: BookRightPageProps) {
  const { composition } = bird;
  const blueprint = getSpreadBlueprint(bird);
  const pageNum = String(bird.rightPageNumber).padStart(3, "0");

  /* =========================================================================
     TEMPLATE 1A (CUTOUT-ENABLED): LAYERED ASYMMETRIC CUTOUT ENCYCLOPEDIA
     3 varied-size transparent cutouts placed organically across the canvas
     (BIG flying monochrome top-right, MEDIUM perched bottom-left, SMALL rear
     accent bottom-right) passing softly behind 3 flow-staggered borderless
     glass prose cards so text NEVER overlaps text!
     ========================================================================= */
  if (
    composition.hasTransparentCutouts &&
    composition.leftCutoutImage &&
    composition.leftBackCutoutImage &&
    composition.leftFlightBwCutoutImage
  ) {
    return (
      <article
        aria-label={`Right page: ${bird.commonName} anatomy, ecology, and stats`}
        className="relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden bg-paper text-ink px-6 py-5 sm:px-7 sm:py-5"
      >
        <RightSpineShadow />

        {/* Running Folio */}
        <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist shrink-0">
          <span>Birds of Nepal · {bird.scientificName}</span>
          <span className="tabular-nums font-semibold text-ink/85">
            {pageNum}
          </span>
        </div>

        {/* Layered Organic Stage: Varied-Size Cutouts (z-10) + Flow-Staggered Prose (z-20) */}
        <div className="relative flex-1 min-h-0 flex flex-col justify-between gap-2 py-0.5">
          {/* BIG Cutout — Monochrome Flight Study Bleeding Off Top-Right Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 -right-8 z-10 h-[56%] w-[64%]"
          >
            <Image
              src={composition.leftFlightBwCutoutImage}
              alt=""
              fill
              priority
              sizes="380px"
              className="object-contain object-right-top opacity-95"
            />
          </div>

          {/* MEDIUM Cutout — Sculptural Perched Specimen Bottom-Left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-3 z-10 h-[44%] w-[25%]"
          >
            <Image
              src={composition.leftCutoutImage}
              alt=""
              fill
              priority
              sizes="165px"
              className="object-contain object-left-bottom drop-shadow-[0_10px_18px_rgba(19,26,22,0.14)]"
            />
          </div>

          {/* SMALL Accent Cutout — Rear Plumage & White Rump Patch Bottom-Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 -right-2 z-10 h-[28%] w-[21%]"
          >
            <Image
              src={composition.leftBackCutoutImage}
              alt=""
              fill
              sizes="140px"
              className="object-contain object-right-bottom drop-shadow-[0_8px_14px_rgba(19,26,22,0.12)]"
            />
          </div>

          {/* Floating Wing Annotation (out of flex flow so it adds 0px height and never shifts blocks) */}
          <div className="hidden sm:block pointer-events-none absolute left-0 top-[37%] z-20 max-w-[185px]">
            <p className="font-display italic text-[11.5px] leading-[1.3] text-ink/75">
              Broad rounded primaries power rapid downhill glides across steep ravines.
            </p>
            <svg
              width="92"
              height="14"
              viewBox="0 0 92 14"
              fill="none"
              aria-hidden="true"
              className="mt-0.5 text-ink/40"
            >
              <path
                d="M2 3 L66 3 L86 11"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <circle cx="86" cy="11" r="2.2" fill="currentColor" />
            </svg>
          </div>

          {/* Text Block 1 — Top-Left: Clean book-style prose directly on archival paper */}
          <div className="relative z-20 sm:w-[54%] self-start pr-2">
            <p className="font-sans text-[12px] leading-[1.54] text-ink">
              <strong className="font-semibold text-forest">
                Ecology &amp; Flight.
              </strong>{" "}
              {bird.detailedDescription}
            </p>
          </div>

          {/* Text Block 2 — Mid-Right: High-contrast dark frosted glass card over monochrome wing */}
          <div className="relative z-20 sm:w-[56%] self-end bg-[#0B1912]/82 px-4 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.52] text-paper/95">
              <strong className="font-semibold text-ochre-light">
                Foraging.
              </strong>{" "}
              {bird.dietBehaviour}
            </p>
          </div>

          {/* Text Block 3 — Lower-Center: Pure unboxed book-style prose clearly separated from cutouts & stats */}
          <div className="relative z-20 sm:w-[62%] self-center sm:ml-12 space-y-3 pb-2.5">
            <p className="font-sans text-[11.5px] leading-[1.52] text-ink">
              <strong className="font-semibold text-forest">Breeding.</strong>{" "}
              {bird.breedingSeason}
            </p>
            <p className="font-sans text-[11.5px] leading-[1.52] text-ink">
              <strong className="font-semibold text-forest">Conservation.</strong>{" "}
              {bird.conservationNotes}
            </p>
          </div>
        </div>

        {/* Bottom 5-Col Stats + Expanded Waveform Player + Distribution Map Link */}
        <div className="relative z-20 space-y-1 shrink-0">
          <SpeciesStatsRow bird={bird} />
          <MinimalFooter
            bird={bird}
            isMapOpen={isMapOpen}
            onToggleMap={onToggleMap}
          />
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 1B: `photo-light` RIGHT (Archival Paper Encyclopedia)
     ========================================================================= */
  if (blueprint === "photo-light") {
    return (
      <article
        aria-label={`Right page: ${bird.commonName} natural history`}
        className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-paper text-ink px-6 py-5 sm:px-7 sm:py-5"
      >
        <RightSpineShadow />

        <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist shrink-0">
          <span>Birds of Nepal · {bird.scientificName}</span>
          <span className="tabular-nums font-semibold text-ink/85">
            {pageNum}
          </span>
        </div>

        <div className="relative z-20 h-[34%] min-h-[175px] overflow-hidden bg-parchment-deep shrink-0">
          <Image
            src={composition.rightHeroImage}
            alt={`${bird.commonName} field observation`}
            fill
            sizes="580px"
            className="object-cover"
            style={{
              objectPosition: composition.rightHeroPosition ?? "center 28%",
            }}
          />
        </div>

        <div className="relative z-20 flex-1 min-h-0 flex flex-col justify-center">
          <FullMonographProseColumns bird={bird} />
        </div>

        <div className="relative z-20 space-y-1 shrink-0">
          <SpeciesStatsRow bird={bird} />
          <MinimalFooter
            bird={bird}
            isMapOpen={isMapOpen}
            onToggleMap={onToggleMap}
          />
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 2: `stone-panorama` RIGHT (#EAE5D9 matching Left Page)
     Seamless cross-gutter panoramic right half with generous 12px prose
     above and below, 5-col stats, and minimal footer. Zero overlap!
     ========================================================================= */
  if (blueprint === "stone-panorama") {
    return (
      <article
        aria-label={`Right page: ${bird.commonName} natural history`}
        className="relative grid h-full w-full grid-rows-[auto_1fr_auto] overflow-hidden bg-parchment-deep text-ink"
      >
        <RightSpineShadow />

        {/* Top Row: Folio + Full Ecology */}
        <div className="relative z-20 px-6 pt-4 pb-3 sm:px-7 sm:pt-5 space-y-2 shrink-0">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
            <span>Birds of Nepal</span>
            <span className="tabular-nums font-semibold text-ink/85">
              {pageNum}
            </span>
          </div>
          <p className="font-sans text-[12px] leading-[1.56] text-[#222D27]">
            <strong className="font-semibold text-forest">Ecology.</strong>{" "}
            {bird.detailedDescription}
          </p>
        </div>

        {/* Middle 1fr: Seamless Right Half of Cross-Gutter Panorama */}
        <div className="relative z-20 w-full h-full min-h-[200px] overflow-hidden bg-canopy-mid">
          <div className="relative h-full w-[200%] -left-full">
            <Image
              src={composition.panoramicImage}
              alt={`${bird.commonName} panoramic spread (right half)`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1320px"
              className="object-cover"
              style={{ objectPosition: "center 38%" }}
            />
          </div>
          <div className="absolute bottom-3 left-10 right-5 z-10 bg-[#0B1912]/64 px-4 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/95">
              <strong className="font-semibold text-ochre-light">
                Foraging.
              </strong>{" "}
              {bird.dietBehaviour}
            </p>
          </div>
        </div>

        {/* Bottom Row: Breeding + Conservation + Stats + Minimal Footer */}
        <div className="relative z-20 px-6 py-4 sm:px-7 sm:py-4 space-y-2.5 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p className="font-sans text-[11.5px] leading-[1.52] text-[#35413A]">
              <strong className="font-semibold text-forest">Breeding.</strong>{" "}
              {bird.breedingSeason}
            </p>
            <p className="font-sans text-[11.5px] leading-[1.52] text-[#35413A]">
              <strong className="font-semibold text-forest">Conservation.</strong>{" "}
              {bird.conservationNotes}
            </p>
          </div>
          <SpeciesStatsRow bird={bird} />
          <MinimalFooter
            bird={bird}
            isMapOpen={isMapOpen}
            onToggleMap={onToggleMap}
          />
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 3: `dark-light-mosaic` RIGHT (Warm Parchment #F5F2EB)
     Single crisp upper specimen photo (33% height) + generous 12px 2-column
     book prose + 5-col stats + minimal footer. Zero overlap!
     ========================================================================= */
  if (blueprint === "dark-light-mosaic") {
    return (
      <article
        aria-label={`Right page: ${bird.commonName} natural history`}
        className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-parchment text-ink px-6 py-5 sm:px-7 sm:py-5"
      >
        <RightSpineShadow />

        <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist shrink-0">
          <span>Birds of Nepal · {bird.scientificName}</span>
          <span className="tabular-nums font-semibold text-ink/85">
            {pageNum}
          </span>
        </div>

        <div className="relative z-20 h-[33%] min-h-[175px] overflow-hidden bg-parchment-deep shrink-0">
          <Image
            src={composition.rightHeroImage}
            alt={`${bird.commonName} portrait`}
            fill
            sizes="580px"
            className="object-cover"
            style={{
              objectPosition: composition.rightHeroPosition ?? "center 28%",
            }}
          />
        </div>

        <div className="relative z-20 flex-1 min-h-0 flex flex-col justify-center">
          <FullMonographProseColumns bird={bird} />
        </div>

        <div className="relative z-20 space-y-1 shrink-0">
          <SpeciesStatsRow bird={bird} />
          <MinimalFooter
            bird={bird}
            isMapOpen={isMapOpen}
            onToggleMap={onToggleMap}
          />
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 4 & 5 RIGHT: FULL-BLEED PHOTO + FLOW-STAGGERED GLASS POCKETS
     (`moss-photo-ribbon` & `light-dark-split`)
     Uses normal flex-column flow with staggered self-start / self-end pockets
     so text is 100% IMPOSSIBLE to overlap, at crisp 12px readable book size!
     ========================================================================= */
  if (blueprint === "moss-photo-ribbon" || blueprint === "light-dark-split") {
    const alignFirstRight = blueprint === "light-dark-split";

    return (
      <article
        aria-label={`Right page: ${bird.commonName} natural history`}
        className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-canopy text-paper px-6 py-5 sm:px-7 sm:py-5"
      >
        <RightSpineShadow dark />

        <Image
          src={composition.rightHeroImage}
          alt={`${bird.commonName} full-bleed field photograph`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-cover"
          style={{
            objectPosition: composition.rightHeroPosition ?? "52% 28%",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(11,25,18,0.1) 14%, rgba(11,25,18,0.62) 88%)",
          }}
        />

        {/* Row 1: Running Folio */}
        <div className="relative z-20 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-paper/85 shrink-0">
          <span>Birds of Nepal</span>
          <span className="tabular-nums font-semibold text-paper">
            {pageNum}
          </span>
        </div>

        {/* Row 2: Staggered Ecology Pocket (12px) */}
        <div
          className={cn(
            "relative z-20 sm:w-[74%] bg-[#0B1912]/66 px-4 py-3 text-paper",
            alignFirstRight ? "self-end sm:text-right" : "self-start"
          )}
        >
          <p className="font-sans text-[12px] leading-[1.56] text-paper/95">
            <strong className="font-semibold text-ochre-light">Ecology.</strong>{" "}
            {bird.detailedDescription}
          </p>
        </div>

        {/* Row 3: Opposite-Side Foraging Pocket (11.5px) */}
        <div
          className={cn(
            "relative z-20 sm:w-[68%] bg-[#0B1912]/66 px-4 py-2.5 text-paper",
            alignFirstRight ? "self-start" : "self-end sm:text-right"
          )}
        >
          <p className="font-sans text-[11.5px] leading-[1.52] text-paper/92">
            <strong className="font-semibold text-ochre-light">
              Foraging.
            </strong>{" "}
            {bird.dietBehaviour}
          </p>
        </div>

        {/* Row 4: Side-by-Side Breeding & Conservation Pockets (Zero Overlap) */}
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
          <div className="bg-[#0B1912]/66 px-3.5 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/92">
              <strong className="font-semibold text-ochre-light">
                Breeding.
              </strong>{" "}
              {bird.breedingSeason}
            </p>
          </div>
          <div className="bg-[#0B1912]/66 px-3.5 py-2.5 text-paper">
            <p className="font-sans text-[11.5px] leading-[1.5] text-paper/92">
              <strong className="font-semibold text-ochre-light">
                Conservation.
              </strong>{" "}
              {bird.conservationNotes}
            </p>
          </div>
        </div>

        {/* Row 5: Borderless Glass Stats + Minimal Footer */}
        <div className="relative z-20 bg-[#0B1912]/72 px-4 py-2.5 shrink-0">
          <SpeciesStatsRow bird={bird} dark />
          <MinimalFooter
            bird={bird}
            isMapOpen={isMapOpen}
            onToggleMap={onToggleMap}
            dark
          />
        </div>
      </article>
    );
  }

  /* =========================================================================
     TEMPLATE 6: `linen-vertical` RIGHT (Archival Paper Encyclopedia)
     Single crisp upper wildlife photo (34% height) + generous 12px 2-column
     monograph prose + 5-col stats + minimal footer.
     ========================================================================= */
  return (
    <article
      aria-label={`Right page: ${bird.commonName} natural history`}
      className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-paper text-ink px-6 py-5 sm:px-7 sm:py-5"
    >
      <RightSpineShadow />

      <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist shrink-0">
        <span>Birds of Nepal · {bird.scientificName}</span>
        <span className="tabular-nums font-semibold text-ink/85">
          {pageNum}
        </span>
      </div>

      <div className="relative z-20 h-[34%] min-h-[175px] overflow-hidden bg-parchment-deep shrink-0">
        <Image
          src={composition.rightHeroImage}
          alt={`${bird.commonName} portrait`}
          fill
          sizes="580px"
          className="object-cover"
          style={{
            objectPosition: composition.rightHeroPosition ?? "center 28%",
          }}
        />
      </div>

      <div className="relative z-20 flex-1 min-h-0 flex flex-col justify-center">
        <FullMonographProseColumns bird={bird} />
      </div>

      <div className="relative z-20 space-y-1 shrink-0">
        <SpeciesStatsRow bird={bird} />
        <MinimalFooter
          bird={bird}
          isMapOpen={isMapOpen}
          onToggleMap={onToggleMap}
        />
      </div>
    </article>
  );
}

export const BookRightPage = memo(BookRightPageInner);
