"use client";

import { memo } from "react";
import { MapPin } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import { BirdCallPlayer } from "@/components/bird-book/BirdCallPlayer";
import { cn } from "@/lib/utils";
import {
  BirdBadge,
  CrossGutterCutoutSlot,
  CutoutSlot,
  ElevationBar,
  LeaderNote,
  MapLink,
  StatusLine,
} from "@/components/bird-book/BookTemplateParts";
import {
  buildAnnotations,
  buildFlightStages,
  clampWords,
  cleanMetric,
  formatShortSites,
  getRelatedSpecies,
  getSpeciesTemplate,
  STATUS_META,
} from "@/components/bird-book/bookTemplates";

interface BookRightPageProps {
  bird: BirdBookEntry;
  isMapOpen: boolean;
  onToggleMap: () => void;
  onSelectSpecies?: (index: number) => void;
}

/* ============================================================================
 * TEMPLATE 0: "photo-light" Right Page (Layered 3-Cutout Monograph + Zero-Overlap Footer)
 * Preserves the exact signature Himalayan Monal right page while keeping clean
 * clearance above the 5-col biometrics bar & audio footer.
 * ========================================================================== */
function PhotoLightRight({
  bird,
  isMapOpen,
  onToggleMap,
}: BookRightPageProps) {
  const pageNum = String(bird.rightPageNumber).padStart(3, "0");
  const statusMeta = STATUS_META[bird.conservationStatus] ?? STATUS_META.LC;

  const stats = [
    { label: "Length", value: cleanMetric(bird.physical.length) },
    { label: "Wingspan", value: cleanMetric(bird.physical.wingspan) },
    { label: "Weight", value: cleanMetric(bird.physical.weight) },
    { label: "Elevation", value: cleanMetric(bird.elevationRange) },
  ];

  return (
    <article
      aria-label={`Right page: ${bird.commonName} anatomy, ecology, and stats`}
      className="relative flex h-full w-full flex-col justify-between gap-2 overflow-hidden bg-paper text-ink px-6 py-5 sm:px-7 sm:py-5"
    >
      {/* Running Folio */}
      <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-1.5 font-sans text-[9px] uppercase tracking-[0.18em] text-mist shrink-0">
        <span>Birds of Nepal · {bird.scientificName}</span>
        <span className="tabular-nums font-semibold text-ink/85">
          {pageNum}
        </span>
      </div>

      {/* Upper Band: Ecology & Flight + Wing Annotation (left) & Flight Cutout (right) */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <div className="relative flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] gap-3 pb-3 border-b border-ink/10">
          {/* Left Column: Ecology & Flight + Italic Wing Annotation */}
          <div className="relative z-20 flex flex-col justify-between gap-2 min-h-0">
            <p className="font-sans text-[11px] xl:text-[11.5px] leading-[1.52] text-ink/90 line-clamp-6">
              <strong className="font-semibold text-ink">
                Ecology &amp; Flight.
              </strong>{" "}
              {bird.detailedDescription}
            </p>

            <div className="hidden sm:block pointer-events-none max-w-[195px]">
              <p className="font-display italic text-[11.5px] leading-[1.3] text-ink/70">
                {bird.number === 1
                  ? "Broad rounded primaries power rapid downhill glides across steep Himalayan ravines."
                  : clampWords(bird.fieldMarks || bird.physical.plumage, 12)}
              </p>
              <svg
                width="108"
                height="14"
                viewBox="0 0 108 14"
                fill="none"
                aria-hidden="true"
                className="mt-1 text-ink/40"
              >
                <path
                  d="M1 3 L78 3 L100 11"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <circle cx="100" cy="11" r="2.2" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Right Column: Flight Study Cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 min-h-[140px] sm:min-h-0 -mt-2 -mr-3 -mb-1"
          >
            <CutoutSlot
              birdSlug={bird.slug}
              birdName={bird.commonName}
              role="flight"
              pose="soaring"
              slotLabel="Flight Study"
              compact
              decorative
              sizes="360px"
            />
          </div>
        </div>

        {/* Lower Band: Perched Cutout (left) + Foraging/Breeding/Conservation (center) + Rear Cutout (bottom-right) */}
        <div className="relative flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-[22%_minmax(0,1fr)_20%] gap-3 pt-3 pb-1 items-stretch">
          {/* Left: Perched Specimen */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block relative z-10 -ml-2 my-auto h-[92%] w-full"
          >
            <CutoutSlot
              birdSlug={bird.slug}
              birdName={bird.commonName}
              role="vignette-2"
              pose="standing"
              slotLabel="Perched"
              compact
              decorative
              sizes="160px"
            />
          </div>

          {/* Center: Clean Stacked Editorial Notes */}
          <div className="relative z-20 flex flex-col justify-between gap-2.5 min-h-0 py-0.5">
            <p className="font-sans text-[10.8px] xl:text-[11.2px] leading-[1.5] text-ink/90 line-clamp-4">
              <strong className="font-semibold text-ink">Foraging.</strong>{" "}
              {bird.dietBehaviour}
            </p>
            <p className="font-sans text-[10.8px] xl:text-[11.2px] leading-[1.5] text-ink/90 line-clamp-3">
              <strong className="font-semibold text-ink">Breeding.</strong>{" "}
              {bird.breedingSeason}
            </p>
            <p className="font-sans text-[10.8px] xl:text-[11.2px] leading-[1.5] text-ink/90 line-clamp-3">
              <strong className="font-semibold text-ink">Conservation.</strong>{" "}
              {bird.conservationNotes}
            </p>
          </div>

          {/* Bottom-Right: Rear / Back View */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block relative z-10 self-end -mr-2 h-[66%] w-full"
          >
            <CutoutSlot
              birdSlug={bird.slug}
              birdName={bird.commonName}
              role="vignette-1"
              pose="perched"
              slotLabel="Rear View"
              compact
              decorative
              sizes="140px"
            />
          </div>
        </div>
      </div>

      {/* Bottom 5-Col Stats + Waveform Player + Distribution Map Link */}
      <div className="relative z-20 space-y-1 shrink-0 bg-paper/95">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-2.5 gap-y-1 border-y border-ink/12 py-1.5 tabular-nums">
          {stats.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-sans text-[7.8px] uppercase tracking-[0.14em] text-mist">
                {item.label}
              </p>
              <p className="font-sans text-[10.5px] font-medium text-ink truncate">
                {item.value}
              </p>
            </div>
          ))}
          <div className="min-w-0">
            <p className="font-sans text-[7.8px] uppercase tracking-[0.14em] text-mist">
              IUCN
            </p>
            <p className="inline-flex items-center gap-1.5 font-sans text-[10.5px] font-medium text-ink truncate">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: statusMeta.dot }}
              />
              <span>{bird.conservationStatus}</span>
            </p>
          </div>
        </div>

        <footer className="pt-1 flex items-center justify-between gap-3">
          <BirdCallPlayer
            key={bird.slug}
            birdSlug={bird.slug}
            birdName={bird.commonName}
            callProfile={bird.callProfile}
            tone="light"
          />
          <button
            type="button"
            onClick={onToggleMap}
            aria-expanded={isMapOpen}
            aria-controls="nepal-distribution-map-insert"
            className={cn(
              "cursor-pointer inline-flex min-h-[36px] lg:min-h-0 items-center gap-1.5 font-sans text-[9.5px] uppercase tracking-[0.16em] transition-colors underline-offset-4 hover:underline shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              isMapOpen ? "text-ochre underline" : "text-ink/85 hover:text-ochre"
            )}
          >
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{isMapOpen ? "Close Map" : "Distribution Map"}</span>
          </button>
        </footer>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 1: "portrait-sisters" (Ref: "14 La grive litorne" + "Les 3 sœurs")
 * Pure white paper (~69%) + full-height warm ochre sidebar (#E0AC3D, ~31%)
 * ========================================================================== */
function PortraitSistersRight({
  bird,
  isMapOpen,
  onToggleMap,
  onSelectSpecies,
}: BookRightPageProps) {
  const related = getRelatedSpecies(bird);

  return (
    <article
      aria-label={`Right page: ${bird.commonName} diet and related species`}
      className="relative flex h-full w-full overflow-hidden bg-[#FCFCFA] text-[#171A17]"
    >
      <CrossGutterCutoutSlot bird={bird} pageSide="right" mode="portrait" />

      <div className="relative z-20 grid h-full w-full grid-cols-1 sm:grid-cols-[1fr_31%]">
        {/* MAIN PURE WHITE CANVAS (~69%) */}
        <div className="relative flex h-full min-w-0 flex-col justify-between pl-8 pr-4 pt-5 pb-5 sm:pl-9 sm:pr-5 sm:pt-5 sm:pb-5">
          <div className="relative z-20 shrink-0 flex items-center justify-between border-b border-[#171A17]/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
            <span className="truncate">{bird.family}</span>
            <span className="font-semibold text-[#171A17] tabular-nums">
              {bird.rightPageNumber}
            </span>
          </div>

          {/* Upper-Right Diet Note (strictly in right 52% clear of cross-gutter bird) */}
          <div className="relative z-20 shrink-0 mt-2.5 flex justify-end">
            <LeaderNote
              label="Diet & Foraging"
              detail={clampWords(bird.dietBehaviour, 22)}
              direction="left"
              className="w-full lg:w-[54%]"
            />
          </div>

          {/* Mid-Right Secondary Vignette Slot + Behaviour & Breeding */}
          <div className="relative z-20 flex-1 min-h-0 flex justify-end py-2">
            <figure className="w-full lg:w-[54%] flex flex-col justify-between min-h-0 gap-1.5">
              <div className="relative flex-1 min-h-[84px] w-full">
                <CutoutSlot
                  birdSlug={bird.slug}
                  birdName={bird.commonName}
                  role="vignette-2"
                  pose="perched"
                  slotLabel="Branch Vignette"
                  ratioHint="Perched / Feeding"
                  compact
                  sizes="190px"
                />
              </div>
              <figcaption className="shrink-0 space-y-0.5">
                <p className="font-display italic text-[12.5px] font-semibold leading-tight text-[#171A17]">
                  Behaviour &amp; Nesting
                </p>
                <p className="font-sans text-[9.2px] leading-[1.4] text-[#353C38]">
                  {clampWords(
                    bird.breedingSeason || bird.detailedDescription,
                    24
                  )}
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Bottom Elevation + Call + Map */}
          <div className="relative z-20 shrink-0 border-t border-[#171A17]/12 pt-1.5 space-y-1.5 bg-[#FCFCFA]/95">
            <ElevationBar
              minM={bird.minElevationM}
              maxM={bird.maxElevationM}
              rangeLabel={bird.elevationRange}
              accent="#C88636"
            />
            <BirdCallPlayer
              key={bird.slug}
              birdSlug={bird.slug}
              birdName={bird.commonName}
              callProfile={bird.callProfile}
              tone="light"
            />
            <MapLink isMapOpen={isMapOpen} onToggleMap={onToggleMap} />
          </div>
        </div>

        {/* FULL-HEIGHT WARM OCHRE SIDEBAR ("3 Related Species") */}
        <aside
          aria-label="3 Related Species"
          className="relative z-20 flex h-full flex-col justify-between bg-[#E0AC3D] px-3.5 py-5 text-[#171A17]"
        >
          <div className="shrink-0">
            <h2 className="font-display text-[18px] xl:text-[20px] font-semibold leading-tight text-[#151816]">
              3 Related Species
            </h2>
            <p className="mt-1 font-sans text-[9.2px] leading-[1.36] text-[#242119]/85">
              Close Nepal relatives sharing {bird.family} traits and habitats.
            </p>
          </div>

          <div className="my-2 flex flex-1 min-h-0 flex-col gap-2">
            {related.map((rel) => {
              const st = STATUS_META[rel.conservationStatus] ?? STATUS_META.LC;
              return (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onSelectSpecies?.(rel.number - 1)}
                  className="cursor-pointer group flex flex-1 min-h-0 flex-col items-center justify-between text-center px-0.5 py-0.5 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
                >
                  <span className="flex shrink-0 items-center gap-1">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: st.dot }}
                    />
                    <span className="font-display italic text-[12px] font-semibold leading-tight text-[#151816] group-hover:underline">
                      {rel.commonName}
                    </span>
                  </span>

                  <div className="relative my-0.5 flex-1 min-h-[68px] w-full">
                    <CutoutSlot
                      birdSlug={rel.slug}
                      birdName={rel.commonName}
                      role="hero"
                      pose="standing"
                      slotLabel={rel.commonName}
                      onOchre
                      compact
                      decorative
                      sizes="150px"
                    />
                  </div>

                  <span
                    lang="ne"
                    className="shrink-0 font-nepali text-[9.2px] text-[#2B2416]/90 truncate max-w-full"
                  >
                    {rel.nepaliName} · {cleanMetric(rel.elevationRange)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="shrink-0 border-t border-[#171A17]/22 pt-1.5 font-sans text-[7.8px] uppercase tracking-[0.14em] text-[#242119]/80">
            {bird.catalogueCode} · {bird.family}
          </div>
        </aside>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 2: "flight-spread" (Ref: "226 Le Vol des Oiseaux" Right)
 * Stages 3 & 4 · wide soaring right half · outer-right notes · bottom diagram deck
 * ========================================================================== */
function FlightSpreadRight({
  bird,
  isMapOpen,
  onToggleMap,
  onSelectSpecies,
}: BookRightPageProps) {
  const stages = buildFlightStages(bird);
  const notes = buildAnnotations(bird);
  const related = getRelatedSpecies(bird);

  return (
    <article
      aria-label={`Right page: ${bird.commonName} flight mechanics and ecology`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-8 pr-6 pt-5 pb-5 sm:pl-10 sm:pr-8 sm:pt-5 sm:pb-5"
    >
      <CrossGutterCutoutSlot bird={bird} pageSide="right" mode="flight" />

      {/* BAND 1 (Top 22%): Folio + Stages 3 & 4 */}
      <div className="relative z-20 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between border-b border-[#171A17]/12 pb-1 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
          <span className="truncate">{bird.family} · Nepal Field Study</span>
          <span className="font-semibold text-[#171A17] tabular-nums">
            {bird.rightPageNumber}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 border-b border-[#171A17]/10 pb-2">
          <div className="col-span-6 flex flex-col gap-1">
            <div className="relative h-[46px] w-full">
              <CutoutSlot
                birdSlug={bird.slug}
                birdName={bird.commonName}
                role="vignette-2"
                pose="soaring"
                slotLabel={`Stage 3 · ${stages[2].poseHint}`}
                compact
                sizes="150px"
              />
            </div>
            <div className="flex items-start gap-1">
              <span className="mt-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#171A17] font-sans text-[7.5px] font-bold text-white">
                3
              </span>
              <p className="font-sans text-[8.6px] leading-[1.3] text-[#2C312E]">
                <strong className="uppercase">{stages[2].title}:</strong>{" "}
                {stages[2].caption}
              </p>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-between gap-1 border-l border-[#171A17]/10 pl-2.5">
            <div className="relative h-[46px] w-full">
              <CutoutSlot
                birdSlug={bird.slug}
                birdName={bird.commonName}
                role="hero"
                pose="soaring"
                slotLabel={`Stage 4 · ${stages[3].poseHint}`}
                compact
                sizes="150px"
              />
            </div>
            <div className="flex items-start gap-1">
              <span className="mt-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#171A17] font-sans text-[7.5px] font-bold text-white">
                4
              </span>
              <p className="font-sans text-[8.6px] leading-[1.3] text-[#2C312E]">
                <strong className="uppercase">{stages[3].title}:</strong>{" "}
                {stages[3].caption}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 2 (Middle 44%): Outer-right stacked notes (visible on mobile + desktop) */}
      <div className="relative z-20 flex flex-1 min-h-0 flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-2 py-2 lg:py-3">
        <LeaderNote
          label={notes.foraging.label}
          detail={clampWords(notes.foraging.detail, 13)}
          direction="left"
          className="w-full lg:w-[33%] lg:max-w-[162px] text-left lg:text-right"
        />
        <LeaderNote
          label={notes.voice.label}
          detail={clampWords(notes.voice.detail, 12)}
          direction="left"
          className="w-full lg:w-[31%] lg:max-w-[155px] text-left lg:text-right"
        />
      </div>

      {/* BAND 3 (Bottom 32%): Breeding & Related (5 cols) | Altitude Diagram, Conservation & Audio (7 cols) */}
      <div className="relative z-20 shrink-0 grid grid-cols-12 items-end gap-3 border-t border-[#171A17]/10 pt-2">
        <div className="col-span-12 lg:col-span-5 space-y-2">
          <div>
            <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.14em] text-[#6B736E]">
              Behaviour &amp; Breeding
            </p>
            <p className="mt-0.5 font-sans text-[9.4px] leading-[1.38] text-[#2C332E]">
              {clampWords(
                bird.breedingSeason || bird.detailedDescription,
                22
              )}
            </p>
          </div>

          <div className="border-t border-[#171A17]/10 pt-1.5 space-y-1">
            <span className="font-sans text-[7.5px] uppercase tracking-[0.14em] text-[#6B736E]">
              Related in Nepal
            </span>
            <div className="flex flex-wrap gap-1">
              {related.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onSelectSpecies?.(rel.number - 1)}
                  className="cursor-pointer border border-[#171A17]/16 px-2 py-1 lg:px-1.5 lg:py-0.5 font-sans text-[8.6px] font-medium text-[#171A17] transition-colors hover:bg-[#E0AC3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
                >
                  {rel.commonName}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 border-l border-[#171A17]/10 pl-3 space-y-1.5">
          <ElevationBar
            minM={bird.minElevationM}
            maxM={bird.maxElevationM}
            rangeLabel={bird.elevationRange}
            accent="#8C5E08"
          />
          <StatusLine bird={bird} />
          <p className="font-sans text-[9.2px] leading-[1.36] text-[#353C38]">
            {clampWords(bird.conservationNotes, 20)}
          </p>
          <BirdCallPlayer
            key={bird.slug}
            birdSlug={bird.slug}
            birdName={bird.commonName}
            callProfile={bird.callProfile}
            tone="light"
          />
          <MapLink isMapOpen={isMapOpen} onToggleMap={onToggleMap} />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 3: "male-female-pair" (Ref: "La merlette 11" Right)
 * Right-aligned Female title + muted rose badge · Female cutout · Nest & Chick vignettes
 * ========================================================================== */
function MaleFemalePairRight({
  bird,
  isMapOpen,
  onToggleMap,
  onSelectSpecies,
}: BookRightPageProps) {
  const related = getRelatedSpecies(bird);

  return (
    <article
      aria-label={`Right page: ${bird.commonName} female plumage and nesting`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-8 pr-6 pt-5 pb-5 sm:pl-10 sm:pr-8 sm:pt-5 sm:pb-5"
    >
      <div className="relative z-20 shrink-0 flex items-center justify-between border-b border-[#171A17]/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
        <span className="truncate">{bird.order} · Female &amp; Nesting</span>
        <span className="font-semibold text-[#171A17] tabular-nums">
          {bird.rightPageNumber}
        </span>
      </div>

      {/* Right-aligned Female Title + Muted Rose Mirrored Badge */}
      <header className="relative z-20 shrink-0 mt-2">
        <div className="flex items-center justify-end gap-2.5">
          <div className="text-right min-w-0">
            <h2 className="font-display text-[29px] sm:text-[33px] xl:text-[37px] font-medium leading-[0.96] tracking-[-0.02em] text-[#141715]">
              The Female
            </h2>
            <div className="mt-0.5 flex items-baseline justify-end gap-2">
              <span
                lang="ne"
                className="font-nepali text-[13px] font-semibold text-[#B14E43]"
              >
                {bird.nepaliName} (पोथी)
              </span>
              <span className="font-sans text-[8px] uppercase tracking-[0.14em] text-[#5C645E]">
                {bird.conservationStatus} · {bird.residency}
              </span>
            </div>
          </div>
          <BirdBadge
            label="♀"
            color="#A8443A"
            textColor="#FAF8F4"
            variant="mirrored"
          />
        </div>

        <p className="mt-1.5 font-serif text-[11.8px] xl:text-[12.2px] leading-[1.48] text-[#1E221F]">
          {bird.detailedDescription}
        </p>
      </header>

      {/* Center: Female Cutout Slot (7 cols) + Nest & Brood Vignette Slots (5 cols) */}
      <div className="relative z-20 my-2 flex-1 min-h-[190px] grid grid-cols-12 items-stretch gap-3">
        <div className="col-span-7 relative h-full min-h-[190px] w-full">
          <CutoutSlot
            birdSlug={bird.slug}
            birdName={bird.commonName}
            role="female"
            pose="facing-left"
            slotLabel={`${bird.commonName} · Female Cutout`}
            ratioHint="Transparent PNG · Facing Left"
            mirrored
            sizes="(max-width: 1024px) 60vw, 360px"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-between min-h-0 gap-2 py-0.5">
          <figure className="flex flex-1 min-h-[82px] flex-col gap-1">
            <div className="relative flex-1 min-h-[56px] w-full">
              <CutoutSlot
                birdSlug={bird.slug}
                birdName={bird.commonName}
                role="vignette-2"
                pose="nest"
                slotLabel="Nest / Clutch Vignette"
                compact
                sizes="160px"
              />
            </div>
            <figcaption className="font-sans text-[9px] leading-[1.36] text-[#353C38]">
              {clampWords(bird.breedingSeason, 18)}
            </figcaption>
          </figure>

          <LeaderNote
            label="Habitat & Scrub"
            detail={clampWords(bird.habitatSummary, 16)}
            direction="left"
          />
        </div>
      </div>

      {/* Bottom: Altitude + Map (6 cols) | Conservation + Strongholds + Cousins (6 cols) */}
      <div className="relative z-20 shrink-0 border-t border-[#171A17]/12 pt-2 grid grid-cols-12 gap-3 items-end">
        <div className="col-span-6 space-y-1.5">
          <ElevationBar
            minM={bird.minElevationM}
            maxM={bird.maxElevationM}
            rangeLabel={bird.elevationRange}
            accent="#C4574B"
          />
          <MapLink isMapOpen={isMapOpen} onToggleMap={onToggleMap} />
        </div>

        <div className="col-span-6 border-l border-[#171A17]/10 pl-3 space-y-1">
          <StatusLine bird={bird} />
          <p className="font-sans text-[9px] leading-[1.35] text-[#353C38]">
            {clampWords(bird.conservationNotes, 18)}
          </p>
          <div className="flex flex-wrap gap-1 pt-0.5">
            {related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onSelectSpecies?.(rel.number - 1)}
                className="cursor-pointer border border-[#171A17]/16 px-2 py-1 lg:px-1.5 lg:py-0.5 font-sans text-[8.5px] font-medium text-[#171A17] transition-colors hover:bg-[#E0AC3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
              >
                {rel.commonName}
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 4: "bleed-cousin" (Ref: "16 Le pic vert" + "Bonjour cousin" Right)
 * 2 stacked alternating cutout vignettes left | Inset warm ochre "Meet the Cousin" box right
 * ========================================================================== */
function BleedCousinRight({
  bird,
  isMapOpen,
  onToggleMap,
  onSelectSpecies,
}: BookRightPageProps) {
  const related = getRelatedSpecies(bird);
  const cousin = related[0];
  const others = related.slice(1);

  return (
    <article
      aria-label={`Right page: ${bird.commonName} field vignettes and cousin`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-8 pr-5 pt-5 pb-5 sm:pl-9 sm:pr-6 sm:pt-5 sm:pb-5"
    >
      <div className="relative z-20 shrink-0 flex items-center justify-between border-b border-[#171A17]/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
        <span className="truncate">{bird.family} · Field Comparison</span>
        <span className="font-semibold text-[#171A17] tabular-nums">
          {bird.rightPageNumber}
        </span>
      </div>

      <div className="relative z-20 mt-2.5 flex-1 min-h-0 grid grid-cols-12 gap-4 items-stretch">
        {/* LEFT HALF (6 cols): 2 Stacked Alternating Vignettes + Conservation + Elevation & Voice */}
        <div className="col-span-12 sm:col-span-6 flex flex-col justify-between min-h-0 gap-2">
          <div className="flex-1 min-h-0 flex flex-col gap-2">
            {/* Row 1: Identification + Upper Vignette Cutout Slot */}
            <figure className="flex-1 min-h-[104px] grid grid-cols-12 items-center gap-2">
              <figcaption className="col-span-6 space-y-0.5">
                <p className="font-display italic text-[12.5px] font-semibold leading-tight text-[#171A17]">
                  Field Identification
                </p>
                <p className="font-sans text-[9.2px] leading-[1.38] text-[#2E3430]">
                  {clampWords(bird.fieldMarks || bird.physical.plumage, 20)}
                </p>
              </figcaption>
              <div className="col-span-6 relative h-full min-h-[92px] w-full">
                <CutoutSlot
                  birdSlug={bird.slug}
                  birdName={bird.commonName}
                  role="vignette-1"
                  pose="perched"
                  slotLabel="Nest / Cavity Study"
                  compact
                  sizes="160px"
                />
              </div>
            </figure>

            {/* Row 2: Lower Vignette Cutout Slot + Diet & Foraging */}
            <figure className="flex-1 min-h-[112px] grid grid-cols-12 items-center gap-2">
              <div className="col-span-6 relative h-full min-h-[100px] w-full">
                <CutoutSlot
                  birdSlug={bird.slug}
                  birdName={bird.commonName}
                  role="vignette-2"
                  pose="standing"
                  slotLabel="Foraging Study"
                  compact
                  mirrored
                  sizes="160px"
                />
              </div>
              <figcaption className="col-span-6 space-y-0.5">
                <p className="font-display italic text-[12.5px] font-semibold leading-tight text-[#171A17]">
                  Diet &amp; Foraging
                </p>
                <p className="font-sans text-[9.2px] leading-[1.38] text-[#2E3430]">
                  {clampWords(bird.dietBehaviour, 22)}
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="shrink-0 border-l-2 border-[#96B247] pl-2.5 space-y-0.5">
            <StatusLine bird={bird} />
            <p className="font-sans text-[9px] leading-[1.36] text-[#353C38]">
              {clampWords(bird.conservationNotes, 20)}
            </p>
          </div>

          <div className="shrink-0 border-t border-[#171A17]/12 pt-1.5 space-y-1.5">
            <ElevationBar
              minM={bird.minElevationM}
              maxM={bird.maxElevationM}
              rangeLabel={bird.elevationRange}
              accent="#96B247"
            />
            <BirdCallPlayer
              key={bird.slug}
              birdSlug={bird.slug}
              birdName={bird.commonName}
              callProfile={bird.callProfile}
              tone="light"
            />
            <MapLink isMapOpen={isMapOpen} onToggleMap={onToggleMap} />
          </div>
        </div>

        {/* RIGHT HALF (6 cols): Inset Warm Ochre "Meet the Cousin" Panel */}
        <aside
          aria-label="Meet the Cousin"
          className="col-span-12 sm:col-span-6 flex flex-col justify-between bg-[#E0AC3D] p-4 text-[#171A17]"
        >
          {cousin ? (
            <>
              <div className="shrink-0">
                <h2 className="font-display text-[20px] xl:text-[22px] font-semibold leading-tight text-[#151816]">
                  Meet the Cousin
                </h2>
                <p className="mt-1 font-display italic text-[13.5px] font-semibold text-[#171A17]">
                  {cousin.commonName}{" "}
                  <span
                    lang="ne"
                    className="font-nepali not-italic text-[11px] font-normal text-[#2B2416]"
                  >
                    ({cousin.nepaliName})
                  </span>
                </p>
                <i lang="la" className="block font-display text-[11.5px] text-[#2B2416]/85">
                  {cousin.scientificName}
                </i>
                <p className="mt-1.5 font-sans text-[9.4px] leading-[1.42] text-[#242119]/92">
                  {clampWords(cousin.editorialIntro, 26)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectSpecies?.(cousin.number - 1)}
                aria-label={`Read ${cousin.commonName}`}
                className="cursor-pointer group relative my-2 flex-1 min-h-[165px] w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
              >
                <CutoutSlot
                  birdSlug={cousin.slug}
                  birdName={cousin.commonName}
                  role="cousin"
                  pose="perched"
                  slotLabel={`${cousin.commonName} · Cousin Cutout`}
                  ratioHint="Transparent PNG on Ochre"
                  onOchre
                  decorative
                  sizes="260px"
                />
              </button>

              <div className="shrink-0 space-y-2 border-t border-[#171A17]/22 pt-2">
                <dl className="grid grid-cols-2 gap-x-2 gap-y-1 font-sans text-[8px] leading-tight text-[#242119]">
                  <div>
                    <dt className="uppercase tracking-[0.1em] text-[#242119]/70">
                      Elevation
                    </dt>
                    <dd className="font-semibold truncate tabular-nums">
                      {cleanMetric(cousin.elevationRange)}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.1em] text-[#242119]/70">
                      Length
                    </dt>
                    <dd className="font-semibold truncate tabular-nums">
                      {cleanMetric(cousin.physical.length)}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="uppercase tracking-[0.1em] text-[#242119]/70">
                      Stronghold
                    </dt>
                    <dd className="font-semibold truncate">
                      {formatShortSites(cousin, 2)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onSelectSpecies?.(cousin.number - 1)}
                  className="cursor-pointer inline-flex min-h-[36px] lg:min-h-0 items-center whitespace-nowrap border-b border-[#151816]/60 pb-0.5 font-sans text-[8px] font-bold uppercase tracking-[0.12em] text-[#151816] hover:border-[#151816] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
                >
                  <span className="truncate">Read {cousin.commonName}</span>
                </button>

                {others.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {others.map((rel) => (
                      <button
                        key={rel.slug}
                        type="button"
                        onClick={() => onSelectSpecies?.(rel.number - 1)}
                        className="cursor-pointer bg-[#171A17]/10 px-2 py-1 lg:px-1.5 lg:py-0.5 font-sans text-[8.5px] font-medium text-[#151816] hover:bg-[#171A17]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
                      >
                        {rel.commonName}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : null}
        </aside>
      </div>
    </article>
  );
}

function BookRightPageInner(props: BookRightPageProps) {
  const template = getSpeciesTemplate(props.bird);

  switch (template) {
    case "photo-light":
      return <PhotoLightRight {...props} />;
    case "flight-spread":
      return <FlightSpreadRight {...props} />;
    case "male-female-pair":
      return <MaleFemalePairRight {...props} />;
    case "bleed-cousin":
      return <BleedCousinRight {...props} />;
    case "portrait-sisters":
    default:
      return <PortraitSistersRight {...props} />;
  }
}

export const BookRightPage = memo(BookRightPageInner);
