"use client";

import { memo } from "react";
import Image from "next/image";
import { Feather } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import {
  CircularSpeciesStamp,
  CutoutBlueprintSlot,
  MiniBirdIcon,
  type SilhouettePose,
} from "@/components/bird-book/BookTemplateParts";
import {
  buildAnatomyList,
  clampWords,
  cleanMetric,
  formatHabitatFooter,
  getSpeciesTemplate,
  STATUS_META,
  type BookTemplateId,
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
 * TEMPLATE 0: "photo-light" (Page #01 Himalayan Monal Opening Signature)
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

      <div className="relative z-20 sm:w-[48%] self-start bg-[#0B1912]/64 px-4 py-3 text-paper my-auto">
        <p className="font-sans text-[11.5px] xl:text-[12px] leading-[1.54] text-paper/95">
          <strong className="font-semibold text-paper">{introLead}</strong>
          {introRest ? ` ${introRest}` : ""}
        </p>
      </div>

      <div className="relative z-20 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 shrink-0">
        <div className="sm:max-w-[50%] bg-[#0B1912]/66 px-3.5 py-2.5 text-paper">
          <p className="font-sans text-[11px] leading-[1.48] text-paper/92">
            <strong className="font-semibold text-ochre-light">Habitat.</strong>{" "}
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
            {formatPhotoLightSites(bird)}
          </p>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATES 1-4 LEFT PAGE: Monumental Editorial Spec Sheet + Cutout Blueprint
 * Matches Mockups 1 (conservation-rail), 2 (cousin-rail),
 * 3 (nesting-rail), and 4 (sisters-rail).
 * ========================================================================== */
const MONUMENTAL_LEFT_CONFIG: Record<
  Exclude<BookTemplateId, "photo-light" | "stamp-cards">,
  {
    folioLeft: (bird: BirdBookEntry) => string;
    folioRight: (bird: BirdBookEntry) => string;
    sectionHeading: string;
    cutoutTitle: string;
    pose: SilhouettePose;
    poseHint: string;
    nepaliSuffix?: string;
  }
> = {
  "conservation-rail": {
    folioLeft: () => "Birds of Nepal · Flight & Form",
    folioRight: (b) => b.order,
    sectionHeading: "Field Marks & Flight Anatomy",
    cutoutTitle: "HERO CUTOUT",
    pose: "soaring",
    poseHint: "Wide Horizontal Soaring / Flight Profile",
  },
  "cousin-rail": {
    folioLeft: (b) => `Birds of Nepal · ${b.family}`,
    folioRight: () => "Field Comparison",
    sectionHeading: "Field Marks & Display Anatomy",
    cutoutTitle: "HERO CUTOUT",
    pose: "standing",
    poseHint: "Tall Perched / Display Profile",
  },
  "nesting-rail": {
    folioLeft: () => "Birds of Nepal · Male Plumage",
    folioRight: (b) => b.family,
    sectionHeading: "Field Marks & Anatomy",
    cutoutTitle: "HERO MALE CUTOUT",
    pose: "perched",
    poseHint: "Facing Right / Perching Profile",
    nepaliSuffix: " (भाले)",
  },
  "sisters-rail": {
    folioLeft: (b) => `Birds of Nepal · ${b.order}`,
    folioRight: (b) => b.family,
    sectionHeading: "Field Marks & Anatomy",
    cutoutTitle: "HERO CUTOUT",
    pose: "wader",
    poseHint: "Standing Profile / Field Silhouette",
  },
};

function MonumentalLeft({
  bird,
  template,
}: {
  bird: BirdBookEntry;
  template: Exclude<BookTemplateId, "photo-light" | "stamp-cards">;
}) {
  const cfg = MONUMENTAL_LEFT_CONFIG[template];
  const anatomy = buildAnatomyList(bird, template);

  return (
    <article
      aria-label={`Left page: ${bird.commonName}`}
      className="relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-6 pr-7 pt-5 pb-5 sm:pl-8 sm:pr-8 sm:pt-5 sm:pb-5"
    >
      {/* Top Running Folio */}
      <div className="shrink-0 flex items-center justify-between border-b border-[#171A17]/18 pb-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#4C554F]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-semibold text-[#171A17] tabular-nums">
            {bird.leftPageNumber}
          </span>
          <span className="truncate">{cfg.folioLeft(bird)}</span>
        </div>
        <span className="truncate pl-2">{cfg.folioRight(bird)}</span>
      </div>

      {/* Eyebrow + Monumental Uppercase Serif Title + Lead Paragraph */}
      <header className="shrink-0 space-y-1.5 pt-0.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#222724]">
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#171A17]">
            No. {bird.number}
          </span>
          <span aria-hidden="true" className="text-[#171A17]/40">
            ·
          </span>
          <span lang="ne" className="font-nepali text-[12.5px] font-semibold text-[#171A17]">
            {bird.nepaliName}
            {cfg.nepaliSuffix ?? ""}
          </span>
          <span aria-hidden="true" className="text-[#171A17]/40">
            ·
          </span>
          <i lang="la" className="font-display text-[14px] text-[#353C38]">
            {bird.scientificName}
          </i>
          <MiniBirdIcon />
        </div>

        <h1 className="font-display text-[32px] sm:text-[35px] xl:text-[39px] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#141715]">
          {bird.commonName}
        </h1>

        <p className="font-sans text-[13.5px] xl:text-[14.2px] leading-[1.48] text-[#222724]">
          {clampWords(bird.editorialIntro, 26)}
        </p>
      </header>

      {/* Main 12-Col Split: Field Marks & Anatomy (7 cols, comfortable 12-12.5px reading size) | Cutout Stage (5 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-stretch py-0.5">
        <section
          aria-label={cfg.sectionHeading}
          className="col-span-12 lg:col-span-7 flex flex-col justify-start gap-2 min-h-0"
        >
          <h2 className="shrink-0 font-sans text-[14.5px] xl:text-[15px] font-bold tracking-[-0.01em] text-[#141715]">
            {cfg.sectionHeading}
          </h2>
          <div className="flex flex-col gap-2">
            {anatomy.map((item) => (
              <p
                key={item.heading}
                className="font-sans text-[12px] xl:text-[12.5px] leading-[1.42] text-[#222724]"
              >
                <strong className="font-semibold text-[#141715]">
                  {item.heading}:
                </strong>{" "}
                {item.body}
              </p>
            ))}
          </div>
        </section>

        <div className="col-span-12 lg:col-span-5 flex flex-col justify-center min-h-[155px]">
          <CutoutBlueprintSlot
            bird={bird}
            role={template === "conservation-rail" ? "flight" : template === "nesting-rail" ? "male" : "hero"}
            pose={cfg.pose}
            slotTitle={cfg.cutoutTitle}
          />
        </div>
      </div>

      {/* Bottom Full-Width Habitat Summary Rule */}
      <footer className="shrink-0 border-y border-[#171A17]/16 py-1.5 text-center">
        <p className="font-sans text-[12px] xl:text-[12.4px] leading-[1.38] text-[#222724]">
          {formatHabitatFooter(bird)}
        </p>
      </footer>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 5 LEFT PAGE: "stamp-cards" (Mockup 5)
 * Circular Seal Stamp + Single-Line Title · Left Cutout & Biometrics Card |
 * Right 4 Rounded Anatomy Cards & Habitat Pill
 * ========================================================================== */
function StampCardsLeft({ bird }: BookLeftPageProps) {
  const anatomy = buildAnatomyList(bird, "stamp-cards");
  const statusMeta = STATUS_META[bird.conservationStatus] ?? STATUS_META.LC;

  return (
    <article
      aria-label={`Left page: ${bird.commonName}`}
      className="relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-6 pr-7 pt-5 pb-5 sm:pl-8 sm:pr-8 sm:pt-5 sm:pb-5"
    >
      {/* Top Running Folio */}
      <div className="shrink-0 flex items-center justify-between border-b border-[#171A17]/18 pb-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#4C554F]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-semibold text-[#171A17] tabular-nums">
            {bird.leftPageNumber}
          </span>
          <span className="truncate">Birds of Nepal · Flight &amp; Form</span>
        </div>
        <span className="truncate pl-2">{bird.order}</span>
      </div>

      {/* Circular Archival Seal + Single-Line Uppercase Title */}
      <header className="shrink-0 space-y-2">
        <div className="flex items-center gap-3 border-b border-[#171A17]/14 pb-2">
          <CircularSpeciesStamp bird={bird} />
          <div className="min-w-0">
            <h1 className="font-display text-[25px] sm:text-[28px] xl:text-[31px] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#141715]">
              {bird.commonName}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-[12px] text-[#4C554F]">
              <i lang="la" className="font-display text-[13.5px]">
                {bird.scientificName}
              </i>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em]">
                {bird.family}
              </span>
            </p>
          </div>
        </div>

        <p className="font-sans text-[13px] xl:text-[13.8px] leading-[1.46] text-[#222724]">
          {clampWords(bird.editorialIntro, 24)}
        </p>
      </header>

      {/* Main 12-Col Split: Left Cutout + Biometrics Card (5 cols) | Right Rounded Anatomy Cards (7 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-stretch">
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-2 min-h-0">
          <div className="flex-1 min-h-[135px]">
            <CutoutBlueprintSlot
              bird={bird}
              role="flight"
              pose="soaring"
              slotTitle="HERO CUTOUT"
            />
          </div>

          <dl className="shrink-0 rounded-[6px] bg-[#EFECE4] px-3 py-2 space-y-1 font-sans text-[11.5px] xl:text-[12px] leading-snug text-[#222724]">
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[#141715]">Length:</dt>
              <dd className="tabular-nums text-right">
                {cleanMetric(bird.physical.length)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[#141715]">Wingspan:</dt>
              <dd className="tabular-nums text-right">
                {cleanMetric(bird.physical.wingspan)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[#141715]">Mass:</dt>
              <dd className="tabular-nums text-right">
                {cleanMetric(bird.physical.weight)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[#141715]">Status:</dt>
              <dd className="text-right truncate">{statusMeta.short}</dd>
            </div>
          </dl>
        </div>

        <section
          aria-label="Field Marks and Flight Anatomy"
          className="col-span-12 lg:col-span-7 flex flex-col justify-start gap-1.5 min-h-0"
        >
          <h2 className="shrink-0 font-sans text-[14px] font-bold tracking-[-0.01em] text-[#141715]">
            Field Marks &amp; Flight Anatomy
          </h2>

          <div className="flex flex-col gap-1.5">
            {anatomy.map((item) => (
              <div
                key={item.heading}
                className="rounded-[6px] border border-[#171A17]/18 bg-[#FCFCFA] px-3 py-1.5"
              >
                <p className="font-sans text-[11.5px] xl:text-[12px] leading-[1.38] text-[#222724]">
                  <strong className="font-semibold text-[#141715]">
                    {item.heading}:
                  </strong>{" "}
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="shrink-0 rounded-[6px] bg-[#EFECE4] px-3 py-1.5">
            <p className="font-sans text-[11.4px] leading-[1.38] text-[#222724]">
              {formatHabitatFooter(bird)}
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}

function BookLeftPageInner({ bird }: BookLeftPageProps) {
  const template = getSpeciesTemplate(bird);

  switch (template) {
    case "photo-light":
      return <PhotoLightLeft bird={bird} />;
    case "stamp-cards":
      return <StampCardsLeft bird={bird} />;
    case "conservation-rail":
    case "cousin-rail":
    case "nesting-rail":
    case "sisters-rail":
    default:
      return <MonumentalLeft bird={bird} template={template} />;
  }
}

export const BookLeftPage = memo(BookLeftPageInner);
