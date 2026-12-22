"use client";

import { memo } from "react";
import Image from "next/image";
import { Feather } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import { BirdCallPlayer } from "@/components/bird-book/BirdCallPlayer";
import {
  BirdBadge,
  CrossGutterCutoutSlot,
  CutoutSlot,
  LeaderNote,
  StatusLine,
} from "@/components/bird-book/BookTemplateParts";
import {
  buildAnnotations,
  buildFlightStages,
  clampWords,
  cleanMetric,
  formatShortSites,
  getSpeciesTemplate,
} from "@/components/bird-book/bookTemplates";

interface BookLeftPageProps {
  bird: BirdBookEntry;
}

function splitFirstSentence(text: string): [string, string] {
  const idx = text.indexOf(". ");
  if (idx === -1) return [text, ""];
  return [text.slice(0, idx + 1), text.slice(idx + 2)];
}

function formatPhotoLightSites(bird: BirdBookEntry): string {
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

/* ============================================================================
 * TEMPLATE 0: "photo-light" (Opening Signature: Himalayan Monal Hero Spread)
 * Full-bleed atmospheric habitat photo · dark forest overlays · archival white card
 * ========================================================================== */
function PhotoLightLeft({ bird }: BookLeftPageProps) {
  const { composition } = bird;
  const [introLead, introRest] = splitFirstSentence(bird.editorialIntro);
  const pageNum = String(bird.leftPageNumber).padStart(3, "0");

  return (
    <article
      aria-label={`Left page: ${bird.commonName}`}
      className="relative flex h-full w-full flex-col justify-between gap-3 overflow-hidden bg-canopy text-paper px-6 py-5 sm:px-7 sm:py-5"
    >
      <Image
        src={composition.panoramicImage}
        alt={`${bird.commonName} in habitat`}
        fill
        priority={bird.number === 1}
        fetchPriority={bird.number === 1 ? "high" : "auto"}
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
      <div className="relative z-20 flex items-center justify-between font-sans text-[8.5px] uppercase tracking-[0.18em] text-paper/85 shrink-0">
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

      {/* Top Row: Monumental Title (Left Sky) + Compact Plumage Note (Top-Right Sky) */}
      <div className="relative z-20 flex items-start justify-between gap-4 shrink-0">
        <div className="max-w-[56%]">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <h1 className="font-display text-[36px] xl:text-[44px] font-semibold uppercase leading-[0.88] tracking-[-0.025em] text-paper">
              {bird.commonName}
            </h1>
            <span lang="ne" className="font-nepali text-[18px] xl:text-[20px] text-ochre-light">
              {bird.nepaliName}
            </span>
          </div>
          <p className="mt-1 font-display italic text-[14.5px] text-paper/85">
            {bird.scientificName}
          </p>
        </div>

        <div className="hidden sm:block max-w-[38%] bg-[#0B1912]/62 px-3 py-2 text-paper text-right">
          <p className="font-sans text-[10.5px] leading-[1.44] text-paper/92">
            <strong className="font-semibold text-ochre-light">Plumage.</strong>{" "}
            {bird.fieldMarks}
          </p>
        </div>
      </div>

      {/* Mid-Left Mist Valley: Opening Monograph */}
      <div className="relative z-20 sm:w-[48%] self-start bg-[#0B1912]/64 px-4 py-3 text-paper my-auto">
        <p className="font-sans text-[11.5px] xl:text-[12px] leading-[1.54] text-paper/95">
          <strong className="font-semibold text-paper">{introLead}</strong>
          {introRest ? ` ${introRest}` : ""}
        </p>
      </div>

      {/* Bottom Row: Habitat Glass Box (Left) + Archival White Card (Right) */}
      <div className="relative z-20 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 shrink-0">
        <div className="sm:max-w-[50%] bg-[#0B1912]/66 px-3.5 py-2.5 text-paper">
          <p className="font-sans text-[11px] leading-[1.48] text-paper/92">
            <strong className="font-semibold text-ochre-light">Habitat.</strong>{" "}
            {bird.habitatSummary}
          </p>
        </div>

        <div className="sm:w-[46%] bg-paper text-ink px-4 py-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.34)] space-y-2">
          <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.13em]">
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

          <p className="border-t border-ink/10 pt-1.5 font-sans text-[8.5px] tracking-[0.05em] text-mist">
            {formatPhotoLightSites(bird)}
          </p>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 1: "portrait-sisters" (Ref: "14 La grive litorne")
 * Pure white paper · golden badge · cross-gutter hero slot · habitat vignette
 * ========================================================================== */
function PortraitSistersLeft({ bird }: BookLeftPageProps) {
  const notes = buildAnnotations(bird);

  return (
    <article
      aria-label={`Left page: ${bird.commonName}`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-6 pr-8 pt-5 pb-5 sm:pl-8 sm:pr-10 sm:pt-5 sm:pb-5"
    >
      <CrossGutterCutoutSlot bird={bird} pageSide="left" mode="portrait" />

      {/* Top Running Folio */}
      <div className="relative z-20 shrink-0 flex items-center justify-between border-b border-[#171A17]/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#171A17] tabular-nums">
            {bird.leftPageNumber}
          </span>
          <span>Birds of Nepal</span>
        </div>
        <span className="truncate">{bird.order}</span>
      </div>

      {/* Header + Naturalist Intro (top 22% safe band) */}
      <header className="relative z-20 shrink-0 mt-2.5 max-w-[92%]">
        <div className="flex items-center gap-2.5">
          <BirdBadge label={bird.number} color="#E0AC3D" variant="perched" />
          <div className="min-w-0">
            <h1 className="font-display text-[30px] sm:text-[34px] xl:text-[38px] font-medium leading-[0.96] tracking-[-0.02em] text-[#141715]">
              {bird.commonName}
            </h1>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2.5">
              <span
                lang="ne"
                className="font-nepali text-[13px] font-semibold text-[#9A5828]"
              >
                {bird.nepaliName}
              </span>
              <i lang="la" className="font-display text-[14px] text-[#4C554F]">
                {bird.scientificName}
              </i>
            </div>
          </div>
        </div>

        <p className="mt-1.5 font-serif text-[12px] xl:text-[12.5px] leading-[1.48] text-[#1E221F] max-w-[46ch]">
          {clampWords(bird.editorialIntro, 32)}
        </p>
      </header>

      {/* Mobile-only Hero Cutout Slot */}
      <div className="relative z-20 my-3 h-48 w-full lg:hidden">
        <CutoutSlot
          birdSlug={bird.slug}
          birdName={bird.commonName}
          role="hero"
          pose="standing"
          slotLabel={`${bird.commonName} · Hero Cutout`}
          ratioHint="Standing Profile"
          sizes="90vw"
        />
      </div>

      {/* Mid + Lower 12-Col Safe Layout (Left 6 cols clear of cross-gutter bird) */}
      <div className="relative z-20 mt-2.5 flex-1 min-h-0 grid grid-cols-12 gap-3">
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-between min-h-0 gap-2 pr-1">
          <LeaderNote
            label={notes.primary.label}
            detail={notes.primary.detail}
            direction="right"
          />

          {/* Habitat Vignette Slot (Ref bottom-left meadow scene) */}
          <figure className="flex flex-1 min-h-[104px] flex-col gap-1.5">
            <div className="relative flex-1 min-h-[72px] w-full">
              <CutoutSlot
                birdSlug={bird.slug}
                birdName={bird.commonName}
                role="vignette-1"
                pose="perched"
                slotLabel="Habitat Vignette"
                ratioHint="Foraging / Ground Pose"
                sizes="220px"
              />
            </div>
            <figcaption className="shrink-0 font-sans text-[9.4px] leading-[1.4] text-[#2C332E]">
              {clampWords(bird.habitatSummary, 22)}
            </figcaption>
          </figure>

          <div className="shrink-0 border-t border-[#171A17]/10 pt-1.5 space-y-0.5">
            <StatusLine bird={bird} />
            <p className="font-sans text-[9.2px] leading-[1.38] text-[#47504A]">
              {clampWords(bird.conservationNotes, 20)}
            </p>
          </div>
        </div>

        {/* Lower-Right Biometrics anchored cleanly in bottom 15% under the hero bird */}
        <div className="hidden lg:flex col-span-6 flex-col justify-end pl-3">
          <div className="border-t border-[#171A17]/14 pt-1.5 bg-[#FCFCFA]/95 space-y-0.5">
            <p className="font-display italic text-[13px] font-semibold leading-tight text-[#171A17]">
              Measures {cleanMetric(bird.physical.length)}
            </p>
            <p className="font-sans text-[9px] leading-[1.36] text-[#47504A]">
              Wingspan {cleanMetric(bird.physical.wingspan)} · Weight{" "}
              {cleanMetric(bird.physical.weight)} · {bird.residency}.
            </p>
            <p className="font-sans text-[8.8px] leading-[1.34] text-[#5A635D]">
              <strong className="text-[#171A17]">Strongholds:</strong>{" "}
              {formatShortSites(bird, 2)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 2: "flight-spread" (Ref: "226 Le Vol des Oiseaux")
 * Top 1-2 stage strip · wide middle soaring cutout · bottom-left uppercase title
 * ========================================================================== */
function FlightSpreadLeft({ bird }: BookLeftPageProps) {
  const stages = buildFlightStages(bird);
  const notes = buildAnnotations(bird);

  return (
    <article
      aria-label={`Left page: ${bird.commonName} flight spread`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-6 pr-8 pt-5 pb-5 sm:pl-8 sm:pr-10 sm:pt-5 sm:pb-5"
    >
      <CrossGutterCutoutSlot bird={bird} pageSide="left" mode="flight" />

      {/* BAND 1 (Top 22%): Folio + Numbered Flight Stages 1 & 2 */}
      <div className="relative z-20 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between border-b border-[#171A17]/12 pb-1 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#171A17] tabular-nums">
              {bird.leftPageNumber}
            </span>
            <span>Birds of Nepal · Flight &amp; Form</span>
          </div>
          <span className="truncate">{bird.order}</span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 border-b border-[#171A17]/10 pb-2">
          <div className="col-span-4 pr-1 space-y-0.5">
            <p className="font-sans text-[8px] font-bold uppercase tracking-[0.14em] text-[#171A17]">
              {bird.family}
            </p>
            <p className="font-sans text-[9px] leading-[1.36] text-[#3B433E]">
              {clampWords(bird.habitatSummary, 15)}
            </p>
          </div>

          {[stages[0], stages[1]].map((stage, idx) => (
            <div key={stage.step} className="col-span-4 flex flex-col gap-1">
              <div className="relative h-[46px] w-full">
                <CutoutSlot
                  birdSlug={bird.slug}
                  birdName={bird.commonName}
                  role={idx === 0 ? "vignette-1" : "flight"}
                  pose="soaring"
                  slotLabel={`Stage ${stage.step} · ${stage.poseHint}`}
                  compact
                  mirrored={idx === 1}
                  sizes="140px"
                />
              </div>
              <div className="flex items-start gap-1">
                <span className="mt-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#171A17] font-sans text-[7.5px] font-bold text-white">
                  {stage.step}
                </span>
                <p className="font-sans text-[8.6px] leading-[1.3] text-[#2C312E]">
                  <strong className="uppercase">{stage.title}:</strong>{" "}
                  {stage.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile-only Soaring Cutout */}
      <div className="relative z-20 my-3 h-44 w-full lg:hidden">
        <CutoutSlot
          birdSlug={bird.slug}
          birdName={bird.commonName}
          role="flight"
          pose="soaring"
          slotLabel={`${bird.commonName} · Wingspan Cutout`}
          ratioHint="Wide Horizontal Flight"
          sizes="90vw"
        />
      </div>

      {/* BAND 2 (Middle 44%): Outer-left stacked flight notes (visible on mobile + desktop) */}
      <div className="relative z-20 flex flex-1 min-h-0 flex-col sm:flex-row lg:flex-col justify-between gap-2 py-2 lg:py-3">
        <LeaderNote
          label={notes.primary.label}
          detail={clampWords(notes.primary.detail, 13)}
          direction="right"
          className="w-full lg:w-[33%] lg:max-w-[162px]"
        />
        <LeaderNote
          label="Wingspan & Glide"
          detail={`Span ${cleanMetric(bird.physical.wingspan)} · ${bird.residency}.`}
          direction="right"
          className="w-full lg:w-[31%] lg:max-w-[155px]"
        />
      </div>

      {/* BAND 3 (Bottom 32%): Bold Uppercase Corner Title + Intro + Biometrics */}
      <div className="relative z-20 shrink-0 grid grid-cols-12 items-end gap-3 border-t border-[#171A17]/10 pt-2">
        <div className="col-span-12 lg:col-span-7 space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#9A5828]">
              No. {String(bird.number).padStart(2, "0")}
            </span>
            <span lang="ne" className="font-nepali text-[13px] text-[#9A5828]">
              {bird.nepaliName}
            </span>
            <i lang="la" className="font-display text-[13px] text-[#525B55]">
              {bird.scientificName}
            </i>
          </div>
          <h1 className="font-display text-[29px] sm:text-[33px] xl:text-[38px] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-[#141715]">
            {bird.commonName}
          </h1>
          <p className="font-sans text-[10.2px] leading-[1.46] text-[#222724]">
            {clampWords(bird.editorialIntro, 32)}
          </p>
        </div>

        <div className="hidden lg:flex col-span-5 flex-col justify-end space-y-1.5 pl-2">
          <div className="border-l-2 border-[#171A17]/30 pl-2">
            <p className="font-display italic text-[12px] font-semibold text-[#171A17]">
              {notes.secondary.label}
            </p>
            <p className="font-sans text-[8.8px] leading-[1.34] text-[#47504A]">
              {notes.secondary.detail}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-2 gap-y-0.5 border-t border-[#171A17]/12 pt-1.5 font-sans text-[8px] text-[#47504A]">
            <div>
              <dt className="text-[#6B736E] uppercase">Len</dt>
              <dd className="font-semibold text-[#171A17] tabular-nums">
                {cleanMetric(bird.physical.length)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6B736E] uppercase">Mass</dt>
              <dd className="font-semibold text-[#171A17] tabular-nums">
                {cleanMetric(bird.physical.weight)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 3: "male-female-pair" (Ref: "10 Le merle noir" + Terracotta Rose Box)
 * Olive badge · Male cutout · Bottom foraging vignette + Flat rose "Voice & Season" box
 * ========================================================================== */
function MaleFemalePairLeft({ bird }: BookLeftPageProps) {
  return (
    <article
      aria-label={`Left page: ${bird.commonName} male portrait`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-6 pr-8 pt-5 pb-5 sm:pl-8 sm:pr-10 sm:pt-5 sm:pb-5"
    >
      <div className="relative z-20 shrink-0 flex items-center justify-between border-b border-[#171A17]/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#171A17] tabular-nums">
            {bird.leftPageNumber}
          </span>
          <span>Birds of Nepal · Male Plumage</span>
        </div>
        <span className="truncate">{bird.family}</span>
      </div>

      {/* Olive Bird Badge + Title + Accurate Intro */}
      <header className="relative z-20 shrink-0 mt-2">
        <div className="flex items-center gap-2.5">
          <BirdBadge label={bird.number} color="#8FA14B" variant="perched" />
          <div className="min-w-0">
            <h1 className="font-display text-[30px] sm:text-[34px] xl:text-[38px] font-medium leading-[0.96] tracking-[-0.02em] text-[#141715]">
              {bird.commonName}
            </h1>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2.5">
              <span
                lang="ne"
                className="font-nepali text-[13px] font-semibold text-[#9A5828]"
              >
                {bird.nepaliName} (भाले)
              </span>
              <i lang="la" className="font-display text-[14px] text-[#4C554F]">
                {bird.scientificName}
              </i>
            </div>
          </div>
        </div>

        <p className="mt-1.5 font-serif text-[12px] xl:text-[12.5px] leading-[1.48] text-[#1E221F]">
          {bird.editorialIntro}
        </p>
      </header>

      {/* Center: Field Marks & Biometrics (5 cols) + Male Cutout Slot (7 cols) */}
      <div className="relative z-20 my-2 flex-1 min-h-[190px] grid grid-cols-12 items-stretch gap-3">
        <div className="col-span-5 flex flex-col justify-between py-1 gap-2">
          <LeaderNote
            label="Male Field Marks"
            detail={clampWords(bird.fieldMarks || bird.physical.plumage, 22)}
            direction="right"
          />

          <dl className="grid grid-cols-2 gap-x-2 gap-y-1 border-y border-[#171A17]/12 py-1.5 font-sans text-[8px] text-[#47504A]">
            <div>
              <dt className="text-[#6B736E] uppercase">Len</dt>
              <dd className="font-semibold text-[#171A17] tabular-nums">
                {cleanMetric(bird.physical.length)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6B736E] uppercase">Span</dt>
              <dd className="font-semibold text-[#171A17] tabular-nums">
                {cleanMetric(bird.physical.wingspan)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6B736E] uppercase">Mass</dt>
              <dd className="font-semibold text-[#171A17] tabular-nums">
                {cleanMetric(bird.physical.weight)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6B736E] uppercase">Status</dt>
              <dd className="font-semibold text-[#171A17] truncate">
                {bird.residency}
              </dd>
            </div>
          </dl>
        </div>

        <div className="col-span-7 relative h-full min-h-[190px] w-full">
          <CutoutSlot
            birdSlug={bird.slug}
            birdName={bird.commonName}
            role="male"
            pose="standing"
            slotLabel={`${bird.commonName} · Male Cutout`}
            ratioHint="Transparent PNG · Facing Right"
            sizes="(max-width: 1024px) 70vw, 380px"
          />
        </div>
      </div>

      {/* Bottom: Foraging Vignette Slot (5 cols) + Flat Terracotta-Rose Season Box (7 cols) */}
      <div className="relative z-20 shrink-0 grid grid-cols-12 gap-3 items-stretch">
        <figure className="col-span-5 flex flex-col justify-between gap-1.5">
          <div className="relative flex-1 min-h-[82px] w-full">
            <CutoutSlot
              birdSlug={bird.slug}
              birdName={bird.commonName}
              role="vignette-1"
              pose="perched"
              slotLabel="Diet Vignette"
              ratioHint="Foraging Pose"
              compact
              sizes="180px"
            />
          </div>
          <figcaption className="font-sans text-[9.2px] leading-[1.38] text-[#282E2A]">
            {clampWords(bird.dietBehaviour, 22)}
          </figcaption>
        </figure>

        <aside
          aria-label="Voice and breeding season"
          className="col-span-7 bg-[#C97B74] px-3.5 py-3 text-[#1A1413] flex flex-col justify-between"
        >
          <div className="space-y-1">
            <h2 className="font-display text-[17px] font-semibold leading-tight text-[#171211]">
              Voice &amp; Season
            </h2>
            <p className="font-sans text-[9.5px] leading-[1.42] text-[#1F1716]/92">
              {clampWords(
                bird.breedingSeason || bird.callProfile.description,
                26
              )}
            </p>
          </div>
          <div className="mt-2 border-t border-[#171211]/18 pt-1.5">
            <BirdCallPlayer
              key={bird.slug}
              birdSlug={bird.slug}
              birdName={bird.commonName}
              callProfile={bird.callProfile}
              tone="light"
            />
          </div>
        </aside>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 4: "bleed-cousin" (Ref: "16 Le pic vert")
 * Leaf-green flying badge · Rich left prose & italic notes · Tall right cutout slot
 * ========================================================================== */
function BleedCousinLeft({ bird }: BookLeftPageProps) {
  const notes = buildAnnotations(bird);

  return (
    <article
      aria-label={`Left page: ${bird.commonName} portrait`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-6 pr-8 pt-5 pb-5 sm:pl-8 sm:pr-9 sm:pt-5 sm:pb-5"
    >
      <div className="relative z-20 shrink-0 flex items-center justify-between border-b border-[#171A17]/10 pb-1.5 font-sans text-[8px] uppercase tracking-[0.18em] text-[#6B736E]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#171A17] tabular-nums">
            {bird.leftPageNumber}
          </span>
          <span>Birds of Nepal</span>
        </div>
        <span className="truncate">{bird.family}</span>
      </div>

      {/* Balanced 6 / 6 Split: Rich Editorial Prose Left | Towering Vertical Cutout Slot Right */}
      <div className="relative z-20 mt-2.5 flex-1 min-h-0 grid grid-cols-12 gap-3.5">
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-between gap-2 pr-1">
          <div>
            <div className="flex items-start gap-2">
              <BirdBadge label={bird.number} color="#96B247" variant="flying" />
              <div className="min-w-0">
                <h1 className="font-display text-[28px] xl:text-[34px] font-medium leading-[0.94] tracking-[-0.02em] text-[#141715]">
                  {bird.commonName}
                </h1>
                <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                  <span
                    lang="ne"
                    className="font-nepali text-[13px] font-semibold text-[#9A5828]"
                  >
                    {bird.nepaliName}
                  </span>
                  <i lang="la" className="font-display text-[13.5px] text-[#4C554F]">
                    {bird.scientificName}
                  </i>
                </div>
              </div>
            </div>

            <p className="mt-2 font-serif text-[11.8px] xl:text-[12.2px] leading-[1.48] text-[#1E221F]">
              {bird.editorialIntro}
            </p>
          </div>

          <div className="space-y-2 py-0.5">
            <LeaderNote
              label={notes.primary.label}
              detail={notes.primary.detail}
              direction="right"
            />
            <LeaderNote
              label={notes.secondary.label}
              detail={notes.secondary.detail}
              direction="right"
            />
          </div>

          <div className="border-t border-[#171A17]/12 pt-1.5 space-y-0.5">
            <p className="font-sans text-[7.8px] font-semibold uppercase tracking-[0.14em] text-[#6B736E]">
              Behaviour &amp; Nesting
            </p>
            <p className="font-serif text-[11px] leading-[1.46] text-[#282E2A]">
              {clampWords(bird.detailedDescription, 32)}
            </p>
          </div>

          <div className="border-t border-[#171A17]/10 pt-1.5">
            <StatusLine bird={bird} />
          </div>
        </div>

        {/* Right 6 Cols: Habitat Header + Tall Vertical Cutout Slot + Strongholds Footer */}
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-between min-h-[250px] gap-2">
          <div className="border-l-2 border-[#96B247] pl-2.5">
            <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.14em] text-[#6B736E]">
              Habitat &amp; Elevation
            </p>
            <p className="mt-0.5 font-sans text-[9.4px] leading-[1.4] text-[#2C332E]">
              {clampWords(bird.habitatSummary, 22)}
            </p>
          </div>

          <div className="relative flex-1 min-h-[240px] w-full">
            <CutoutSlot
              birdSlug={bird.slug}
              birdName={bird.commonName}
              role="hero"
              pose="perched"
              slotLabel={`${bird.commonName} · Vertical Hero Cutout`}
              ratioHint="Transparent PNG · Tall Perched / Wing-Spread"
              sizes="(max-width: 1024px) 80vw, 400px"
            />
          </div>

          <div className="border-t border-[#171A17]/12 pt-1.5">
            <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.14em] text-[#6B736E]">
              Nepal Strongholds
            </p>
            <p className="mt-0.5 font-sans text-[9.2px] leading-[1.36] text-[#2C332E]">
              {formatShortSites(bird, 3) || "Important Bird Areas across Nepal"}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function BookLeftPageInner({ bird }: BookLeftPageProps) {
  const template = getSpeciesTemplate(bird);

  switch (template) {
    case "photo-light":
      return <PhotoLightLeft bird={bird} />;
    case "flight-spread":
      return <FlightSpreadLeft bird={bird} />;
    case "male-female-pair":
      return <MaleFemalePairLeft bird={bird} />;
    case "bleed-cousin":
      return <BleedCousinLeft bird={bird} />;
    case "portrait-sisters":
    default:
      return <PortraitSistersLeft bird={bird} />;
  }
}

export const BookLeftPage = memo(BookLeftPageInner);
