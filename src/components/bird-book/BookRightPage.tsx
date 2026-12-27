"use client";

import { memo } from "react";
import { MapPin } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import { BirdCallPlayer } from "@/components/bird-book/BirdCallPlayer";
import { cn } from "@/lib/utils";
import {
  BoxyImageSlot,
  CutoutSlot,
  ElevationBar,
  MapLink,
  StatusLine,
  StatusPills,
} from "@/components/bird-book/BookTemplateParts";
import {
  clampWords,
  cleanMetric,
  formatShortSites,
  getRelatedSpecies,
  getSpeciesTemplate,
  STATUS_META,
  type BookTemplateId,
} from "@/components/bird-book/bookTemplates";

interface BookRightPageProps {
  bird: BirdBookEntry;
  isMapOpen: boolean;
  onToggleMap: () => void;
  onSelectSpecies?: (index: number) => void;
}

/* ============================================================================
 * TEMPLATE 0: "photo-light" Right Page (Page #01 Himalayan Monal Signature)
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
      <div className="relative z-20 flex items-center justify-between border-b border-ink/10 pb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-mist shrink-0">
        <span>Birds of Nepal · {bird.scientificName}</span>
        <span className="tabular-nums font-semibold text-ink/85">
          {pageNum}
        </span>
      </div>

      <div className="relative flex-1 min-h-0 flex flex-col justify-between gap-2 py-0.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -right-6 z-10 h-[50%] w-[58%]"
        >
          <CutoutSlot
            birdSlug={bird.slug}
            birdName={bird.commonName}
            role="flight"
            visual="cutout"
            pose="soaring"
            slotLabel="Flight Study"
            compact
            decorative
            sizes="360px"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-2 z-10 h-[42%] w-[24%]"
        >
          <CutoutSlot
            birdSlug={bird.slug}
            birdName={bird.commonName}
            role="vignette-2"
            visual="cutout"
            pose="standing"
            slotLabel="Perched"
            compact
            decorative
            sizes="160px"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 -right-2 z-10 h-[26%] w-[20%]"
        >
          <CutoutSlot
            birdSlug={bird.slug}
            birdName={bird.commonName}
            role="vignette-1"
            visual="cutout"
            pose="perched"
            slotLabel="Rear View"
            compact
            decorative
            sizes="140px"
          />
        </div>

        <div className="hidden sm:block pointer-events-none absolute left-0 top-[35%] z-20 max-w-[180px]">
          <p className="font-display italic text-[11px] leading-[1.28] text-ink/75">
            {bird.number === 1
              ? "Broad rounded primaries power rapid downhill glides across steep ravines."
              : clampWords(bird.fieldMarks || bird.physical.plumage, 12)}
          </p>
          <svg
            width="92"
            height="14"
            viewBox="0 0 92 14"
            fill="none"
            aria-hidden="true"
            className="mt-0.5 text-ink/40"
          >
            <path d="M2 3 L66 3 L86 11" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="86" cy="11" r="2.2" fill="currentColor" />
          </svg>
        </div>

        <div className="relative z-20 sm:w-[54%] self-start pr-2">
          <p className="font-sans text-[11px] xl:text-[11.4px] leading-[1.48] text-ink">
            <strong className="font-semibold text-forest">
              Ecology &amp; Flight.
            </strong>{" "}
            {bird.detailedDescription}
          </p>
        </div>

        <div className="relative z-20 sm:w-[56%] self-end bg-[#0B1912]/84 px-4 py-2.5 text-paper">
          <p className="font-sans text-[10.8px] leading-[1.46] text-paper/95">
            <strong className="font-semibold text-ochre-light">Foraging.</strong>{" "}
            {bird.dietBehaviour}
          </p>
        </div>

        <div className="relative z-20 sm:w-[60%] self-center sm:ml-8 space-y-2 pb-1">
          <p className="font-sans text-[10.6px] leading-[1.45] text-ink">
            <strong className="font-semibold text-forest">Breeding.</strong>{" "}
            {bird.breedingSeason}
          </p>
          <p className="font-sans text-[10.6px] leading-[1.45] text-ink">
            <strong className="font-semibold text-forest">Conservation.</strong>{" "}
            {bird.conservationNotes}
          </p>
        </div>
      </div>

      <div className="relative z-20 space-y-1 shrink-0 bg-paper/95">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-2.5 gap-y-1 border-y border-ink/12 py-1.5 tabular-nums">
          {stats.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-mono text-[7.8px] uppercase tracking-[0.14em] text-mist">
                {item.label}
              </p>
              <p className="font-sans text-[10.5px] font-medium text-ink truncate">
                {item.value}
              </p>
            </div>
          ))}
          <div className="min-w-0">
            <p className="font-mono text-[7.8px] uppercase tracking-[0.14em] text-mist">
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
              "cursor-pointer inline-flex min-h-[36px] lg:min-h-0 items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors underline-offset-4 hover:underline shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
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
 * TEMPLATES 1-4 RIGHT PAGE: 3:2 Boxy Slot + Ecology + Distinct Tinted Sidebar
 * + Unified Bottom Status, Altitude, Audio, and Distribution Map Bar
 * ========================================================================== */
const RAIL_META: Record<
  Exclude<BookTemplateId, "photo-light" | "stamp-cards">,
  {
    folioLabel: (bird: BirdBookEntry) => string;
    boxyTitle: string;
    secondSectionTitle: string;
    sidebarBg: string;
    sidebarInk: string;
    sidebarSubtle: string;
    altitudeAccent: string;
  }
> = {
  "conservation-rail": {
    folioLabel: (b) => `${b.family} · Nepal Field Study`,
    boxyTitle: "HABITAT & FIELD STUDY",
    secondSectionTitle: "Behaviour & Breeding",
    sidebarBg: "bg-[#EAE6DC]",
    sidebarInk: "text-[#171A17]",
    sidebarSubtle: "text-[#353C38]",
    altitudeAccent: "#8B8678",
  },
  "cousin-rail": {
    folioLabel: (b) => `${b.family} · Field Comparison`,
    boxyTitle: "HABITAT & ELEVATION",
    secondSectionTitle: "Behaviour & Breeding",
    sidebarBg: "bg-[#EFE1C0]",
    sidebarInk: "text-[#171A17]",
    sidebarSubtle: "text-[#2E2A1E]",
    altitudeAccent: "#C28E36",
  },
  "nesting-rail": {
    folioLabel: (b) => `${b.order} · Female & Nesting`,
    boxyTitle: "HABITAT & NESTING CANOPY",
    secondSectionTitle: "Habitat & Scrub",
    sidebarBg: "bg-[#D1877E]",
    sidebarInk: "text-[#1A1413]",
    sidebarSubtle: "text-[#241B1A]",
    altitudeAccent: "#A8443A",
  },
  "sisters-rail": {
    folioLabel: (b) => `${b.family} · Field Study`,
    boxyTitle: "HABITAT & BREEDING VIGNETTE",
    secondSectionTitle: "Behaviour & Nesting",
    sidebarBg: "bg-[#EFE0BE]",
    sidebarInk: "text-[#171A17]",
    sidebarSubtle: "text-[#2E2A1E]",
    altitudeAccent: "#C28E36",
  },
};

function BoxyRailRight({
  bird,
  isMapOpen,
  onToggleMap,
  onSelectSpecies,
  template,
}: BookRightPageProps & {
  template: Exclude<BookTemplateId, "photo-light" | "stamp-cards">;
}) {
  const cfg = RAIL_META[template];
  const related = getRelatedSpecies(bird);
  const cousin = related[0];

  return (
    <article
      aria-label={`Right page: ${bird.commonName} field study and conservation`}
      className="relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-7 pr-6 pt-5 pb-5 sm:pl-8 sm:pr-8 sm:pt-5 sm:pb-5"
    >
      {/* Top Running Folio */}
      <div className="shrink-0 flex items-center justify-between border-b border-[#171A17]/18 pb-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#4C554F]">
        <span className="truncate">{cfg.folioLabel(bird)}</span>
        <span className="font-semibold text-[#171A17] tabular-nums">
          {bird.rightPageNumber}
        </span>
      </div>

      {/* Upper 2-Column Body: Strictly bounded above bottom status & altitude footer */}
      <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-1 sm:grid-cols-[1fr_38%] gap-4 items-stretch pt-0.5">
        {/* Main Column (~62%): Tight top-down flow (zero dead gap below image, zero overlap) */}
        <div className="flex flex-col justify-start gap-3 min-w-0 min-h-0 overflow-hidden">
          <BoxyImageSlot
            bird={bird}
            role="vignette-1"
            slotTitle={cfg.boxyTitle}
          />

          <div className="space-y-2.5 min-h-0">
            <section className="space-y-0.5">
              <h2 className="font-sans text-[14px] xl:text-[14.5px] font-bold tracking-[-0.01em] text-[#141715]">
                Diet &amp; Foraging
              </h2>
              <p className="font-sans text-[11.8px] xl:text-[12.2px] leading-[1.42] text-[#222724]">
                {clampWords(bird.dietBehaviour, 20)}
              </p>
            </section>

            <section className="space-y-0.5">
              <h2 className="font-sans text-[14px] xl:text-[14.5px] font-bold tracking-[-0.01em] text-[#141715]">
                {cfg.secondSectionTitle}
              </h2>
              <p className="font-sans text-[11.8px] xl:text-[12.2px] leading-[1.42] text-[#222724]">
                {template === "nesting-rail"
                  ? clampWords(
                      `${bird.habitatSummary} ${bird.conservationNotes}`,
                      20
                    )
                  : clampWords(
                      bird.breedingSeason || bird.detailedDescription,
                      20
                    )}
              </p>
            </section>
          </div>
        </div>

        {/* Distinct Tinted Vertical Sidebar (~38%, Quick reference removed, clean fit) */}
        <aside
          aria-label={
            template === "cousin-rail"
              ? "Meet the Cousin"
              : template === "nesting-rail"
                ? "The Female and Nesting"
                : template === "sisters-rail"
                  ? "Related Species"
                  : "Conservation"
          }
          className={cn(
            "flex flex-col justify-start gap-2.5 min-h-0 overflow-hidden px-3.5 py-3.5",
            cfg.sidebarBg,
            cfg.sidebarInk
          )}
        >
          {template === "conservation-rail" && (
            <>
              <h2 className="font-sans text-[14.5px] xl:text-[15px] font-bold leading-tight">
                Nepal Conservation
              </h2>
              <p className={cn("font-sans text-[11.8px] xl:text-[12.2px] leading-[1.45]", cfg.sidebarSubtle)}>
                <strong className={cfg.sidebarInk}>BCN Priority:</strong>{" "}
                {clampWords(bird.conservationNotes, 26)}
              </p>
              <div className="space-y-0.5">
                <p className="font-sans text-[11.8px] font-bold leading-snug">
                  Key strongholds:
                </p>
                <p className={cn("font-sans text-[11.8px] leading-[1.42]", cfg.sidebarSubtle)}>
                  {formatShortSites(bird, 3)}.
                </p>
              </div>
            </>
          )}

          {template === "cousin-rail" && cousin && (
            <>
              <h2 className="font-sans text-[14.5px] xl:text-[15px] font-bold leading-tight">
                Meet the Cousin
              </h2>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => onSelectSpecies?.(cousin.number - 1)}
                  className="cursor-pointer text-left font-sans text-[12.2px] font-bold leading-snug hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
                >
                  {cousin.commonName}{" "}
                  <span lang="ne" className="font-nepali font-normal">
                    ({cousin.nepaliName})
                  </span>
                </button>
                <i lang="la" className={cn("block font-display text-[13px]", cfg.sidebarSubtle)}>
                  {cousin.scientificName}
                </i>
              </div>
              <p className={cn("font-sans text-[11.8px] xl:text-[12.2px] leading-[1.44]", cfg.sidebarSubtle)}>
                {clampWords(cousin.editorialIntro, 24)}
              </p>
              <p className="font-sans text-[11.6px] leading-[1.4] tabular-nums">
                <strong>Elevation:</strong> {cleanMetric(cousin.elevationRange)}{" "}
                · <strong>Length:</strong> {cleanMetric(cousin.physical.length)}
              </p>
              <div className="space-y-0.5">
                <p className="font-sans text-[11.8px] font-bold leading-snug">
                  Key strongholds:
                </p>
                <p className={cn("font-sans text-[11.6px] leading-[1.4]", cfg.sidebarSubtle)}>
                  {formatShortSites(cousin, 2)}.
                </p>
              </div>
            </>
          )}

          {template === "nesting-rail" && (
            <>
              <h2 className="font-sans text-[14.5px] xl:text-[15px] font-bold leading-tight">
                The Female &amp; Nesting
              </h2>
              <p className={cn("font-sans text-[11.8px] xl:text-[12.2px] leading-[1.45]", cfg.sidebarSubtle)}>
                {clampWords(bird.detailedDescription, 26)}
              </p>
              <p className={cn("font-sans text-[11.8px] leading-[1.42]", cfg.sidebarSubtle)}>
                <strong className={cfg.sidebarInk}>Nesting:</strong>{" "}
                {clampWords(bird.breedingSeason, 16)}
              </p>
              <div className="space-y-0.5">
                <p className="font-sans text-[11.8px] font-bold leading-snug">
                  Strongholds:
                </p>
                <p className={cn("font-sans text-[11.8px] leading-[1.4]", cfg.sidebarSubtle)}>
                  {formatShortSites(bird, 2)}.
                </p>
              </div>
            </>
          )}

          {template === "sisters-rail" && (
            <>
              <h2 className="font-sans text-[14.5px] xl:text-[15px] font-bold leading-tight">
                Related Species
              </h2>
              <p className={cn("font-sans text-[11.8px] leading-[1.4]", cfg.sidebarSubtle)}>
                Close Nepal relatives sharing {bird.family} habitats:
              </p>
              <ul className="space-y-2">
                {related.map((rel) => {
                  const st =
                    STATUS_META[rel.conservationStatus] ?? STATUS_META.LC;
                  return (
                    <li key={rel.slug} className="flex items-start gap-1.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: st.dot }}
                      />
                      <button
                        type="button"
                        onClick={() => onSelectSpecies?.(rel.number - 1)}
                        className="cursor-pointer text-left leading-[1.35] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]"
                      >
                        <span className="block font-sans text-[11.8px] font-bold">
                          {rel.commonName}{" "}
                          <span lang="ne" className="font-nepali font-normal">
                            ({rel.nepaliName})
                          </span>
                        </span>
                        <span className={cn("block font-sans text-[10.8px]", cfg.sidebarSubtle)}>
                          <i lang="la" className="font-display text-[11.8px]">
                            {rel.scientificName}
                          </i>{" "}
                          · {cleanMetric(rel.elevationRange)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="space-y-0.5">
                <p className="font-sans text-[11.8px] font-bold leading-snug">
                  Key strongholds:
                </p>
                <p className={cn("font-sans text-[11.6px] leading-[1.4]", cfg.sidebarSubtle)}>
                  {formatShortSites(bird, 2)}.
                </p>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* Bottom Status Strip + Altitude + Audio + Original Distribution Map Link */}
      <div className="shrink-0 border-t border-[#171A17]/16 pt-2 space-y-2">
        <div className="border-b border-[#171A17]/12 pb-1.5">
          <StatusLine bird={bird} />
        </div>

        <div className="grid grid-cols-12 gap-4 items-end">
          <div className="col-span-12 sm:col-span-6">
            <ElevationBar
              minM={bird.minElevationM}
              maxM={bird.maxElevationM}
              rangeLabel={bird.elevationRange}
              accent={cfg.altitudeAccent}
            />
          </div>

          <div className="col-span-12 sm:col-span-6 flex flex-col justify-between gap-2 sm:border-l sm:border-[#171A17]/12 sm:pl-3.5">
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
      </div>
    </article>
  );
}

/* ============================================================================
 * TEMPLATE 5 RIGHT PAGE: "stamp-cards" (Mockup 5)
 * Full-Width Wide Boxy Slot · 2-Col Ecology · Full-Width Conservation Band ·
 * 3-Col Bottom Interactive Deck (Status Pills + Audio | Altitude | Map + Related)
 * ========================================================================== */
function StampCardsRight({
  bird,
  isMapOpen,
  onToggleMap,
}: BookRightPageProps) {
  return (
    <article
      aria-label={`Right page: ${bird.commonName} ecosystem and conservation`}
      className="relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden bg-[#FCFCFA] text-[#171A17] pl-7 pr-6 pt-5 pb-5 sm:pl-8 sm:pr-8 sm:pt-5 sm:pb-5"
    >
      {/* Top Running Folio */}
      <div className="shrink-0 flex items-center justify-between border-b border-[#171A17]/18 pb-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#4C554F]">
        <span className="truncate">{bird.family} · Nepal Field Study</span>
        <span className="font-semibold text-[#171A17] tabular-nums">
          {bird.rightPageNumber}
        </span>
      </div>

      {/* Compact Wide Boxy Image Slot (no cluttered caption below) */}
      <div className="shrink-0 pt-0.5">
        <BoxyImageSlot
          bird={bird}
          role="vignette-2"
          wide
          slotTitle="HABITAT & ECOSYSTEM STUDY"
        />
      </div>

      {/* 2-Column Diet & Behaviour Row */}
      <div className="grid grid-cols-12 gap-4 items-start">
        <section className="col-span-12 sm:col-span-6 space-y-0.5">
          <p className="font-sans text-[12px] xl:text-[12.5px] leading-[1.42] text-[#222724]">
            <strong className="font-bold text-[#141715]">
              Diet &amp; Foraging:
            </strong>{" "}
            {clampWords(bird.dietBehaviour, 18)}
          </p>
        </section>
        <section className="col-span-12 sm:col-span-6 space-y-0.5 sm:border-l sm:border-[#171A17]/12 sm:pl-3.5">
          <p className="font-sans text-[12px] xl:text-[12.5px] leading-[1.42] text-[#222724]">
            <strong className="font-bold text-[#141715]">
              Behaviour &amp; Breeding:
            </strong>{" "}
            {clampWords(bird.breedingSeason || bird.detailedDescription, 18)}
          </p>
        </section>
      </div>

      {/* Full-Width Soft Tinted Conservation Band */}
      <aside
        aria-label="Conservation and strongholds"
        className="shrink-0 rounded-[6px] bg-[#EFECE4] px-3.5 py-2.5 space-y-1"
      >
        <p className="font-sans text-[11.8px] xl:text-[12.2px] leading-[1.42] text-[#222724]">
          <strong className="font-bold text-[#141715]">Conservation:</strong>{" "}
          {clampWords(bird.conservationNotes, 22)}
        </p>
        <p className="font-sans text-[11px] leading-[1.38] text-[#353C38]">
          <strong className="font-bold text-[#141715]">Key strongholds:</strong>{" "}
          {formatShortSites(bird, 3)}.
        </p>
      </aside>

      {/* Bottom 2-Column Interactive Deck: Status Pills & Audio Left | Wide Altitude Graph & Map Link Right */}
      <div className="shrink-0 grid grid-cols-12 gap-4 items-end border-t border-[#171A17]/14 pt-2.5">
        <div className="col-span-12 sm:col-span-6 flex flex-col justify-between gap-2.5 min-w-0">
          <StatusPills bird={bird} />
          <BirdCallPlayer
            key={bird.slug}
            birdSlug={bird.slug}
            birdName={bird.commonName}
            callProfile={bird.callProfile}
            tone="light"
          />
        </div>

        <div className="col-span-12 sm:col-span-6 flex flex-col justify-between gap-2 sm:border-l sm:border-[#171A17]/12 sm:pl-4">
          <ElevationBar
            minM={bird.minElevationM}
            maxM={bird.maxElevationM}
            rangeLabel={bird.elevationRange}
            accent="#8B8678"
          />
          <MapLink isMapOpen={isMapOpen} onToggleMap={onToggleMap} />
        </div>
      </div>
    </article>
  );
}

function BookRightPageInner(props: BookRightPageProps) {
  const template = getSpeciesTemplate(props.bird);

  switch (template) {
    case "photo-light":
      return <PhotoLightRight {...props} />;
    case "stamp-cards":
      return <StampCardsRight {...props} />;
    case "conservation-rail":
    case "cousin-rail":
    case "nesting-rail":
    case "sisters-rail":
    default:
      return <BoxyRailRight {...props} template={template} />;
  }
}

export const BookRightPage = memo(BookRightPageInner);
