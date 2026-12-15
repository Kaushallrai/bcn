"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { CATEGORY_MARKER_COLORS } from "@/components/birds/MapMarker";
import { BirdStats } from "@/components/birds/BirdStats";
import { MapViewToggle } from "@/components/birds/MapViewToggle";
import {
  RECORD_CATEGORIES,
  type BirdTimelineRecord,
  type ExplorerViewMode,
  type YearHistoricalContext,
} from "@/types/birds";

interface BirdDetailPanelProps {
  year: number;
  yearContext: YearHistoricalContext;
  selectedRecord: BirdTimelineRecord | null;
  featuredRecord: BirdTimelineRecord | null;
  counts: {
    seen: number;
    conservation: number;
    extinct: number;
  };
  viewMode: ExplorerViewMode;
  onChangeView: (mode: ExplorerViewMode) => void;
  onSelectRecord: (record: BirdTimelineRecord | null) => void;
}

export function BirdDetailPanel({
  year,
  yearContext,
  selectedRecord,
  featuredRecord,
  counts,
  viewMode,
  onChangeView,
  onSelectRecord,
}: BirdDetailPanelProps) {
  return (
    <section
      aria-label={
        selectedRecord
          ? `Selected bird: ${selectedRecord.commonName}`
          : `Overview for ${year}`
      }
      className="relative z-20 shrink-0 bg-gradient-to-t from-black/82 via-black/48 to-transparent pt-3 pb-4 sm:pb-5 px-5 sm:px-8 xl:px-12 text-white"
    >
      <div className="mx-auto max-w-[1440px] border-t border-white/12 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] items-end gap-5 lg:gap-8">
          {/* Bottom-Left: Map / List Toggle + Quiet Provenance Note */}
          <div className="flex flex-wrap lg:flex-col items-center lg:items-start justify-between gap-2.5">
            <MapViewToggle viewMode={viewMode} onChangeView={onChangeView} />
            <p className="text-[11px] text-white/42 max-w-[240px] leading-snug">
              Illustrative historical visualisation. Official BCN records are
              being incorporated.
            </p>
          </div>

          {/* Right Editorial Content: Selected Bird OR Selected Year */}
          {selectedRecord ? (
            <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] items-center gap-4 sm:gap-5">
              {/* Rounded Bird Portrait */}
              <div className="relative h-24 md:h-20 w-full md:w-[120px] shrink-0 overflow-hidden rounded-xl border border-white/14 bg-black/30">
                <Image
                  src={selectedRecord.image}
                  alt={selectedRecord.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 120px"
                  className="object-cover"
                />
              </div>

              {/* Clean Editorial Details */}
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-none text-white">
                    {selectedRecord.commonName}
                  </h2>
                  {selectedRecord.nepaliName && (
                    <span className="font-nepali text-sm text-ochre-light">
                      {selectedRecord.nepaliName}
                    </span>
                  )}
                  <span className="font-display italic text-sm text-white/60">
                    {selectedRecord.scientificName}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] leading-relaxed text-white/78 line-clamp-1 max-w-2xl">
                  {selectedRecord.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-white/55">
                  <span className="inline-flex items-center gap-1.5 text-white/80">
                    <span
                      className="size-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          CATEGORY_MARKER_COLORS[selectedRecord.category]
                            .dotColor,
                      }}
                      aria-hidden="true"
                    />
                    {RECORD_CATEGORIES[selectedRecord.category].shortLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedRecord.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{selectedRecord.location}</span>
                </div>
              </div>

              {/* Hero-Style Rounded CTA + Close */}
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href={`/birds/${selectedRecord.speciesSlug}`}
                  className="group inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-white/70 bg-transparent px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-white hover:border-white hover:text-[#0B1715] whitespace-nowrap"
                >
                  <span>Explore Species</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => onSelectRecord(null)}
                  aria-label="Return to year overview"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/18 text-white/70 hover:border-white/45 hover:text-white transition-colors"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_auto] items-end gap-4">
              {/* Quiet Editorial Year Summary */}
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="font-display text-3xl sm:text-4xl font-semibold leading-none text-ochre-light tabular-nums">
                    {year}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-medium leading-tight text-white">
                    {yearContext.headline}
                  </h2>
                </div>

                <BirdStats
                  seenCount={counts.seen}
                  conservationCount={counts.conservation}
                  extinctCount={counts.extinct}
                />
              </div>

              {/* Subtle Clickable Featured Bird */}
              {featuredRecord && (
                <button
                  type="button"
                  onClick={() => onSelectRecord(featuredRecord)}
                  className="group flex items-center gap-3 rounded-full border border-white/14 bg-white/[0.04] p-1.5 pr-4 text-left backdrop-blur-sm hover:border-white/32 hover:bg-white/[0.09] transition-all max-w-xs"
                >
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-full bg-black/30">
                    <Image
                      src={featuredRecord.image}
                      alt={featuredRecord.imageAlt}
                      fill
                      sizes="44px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-medium leading-tight text-white truncate">
                      {featuredRecord.commonName}
                    </p>
                    <p className="text-[11px] text-white/55 truncate">
                      {featuredRecord.location.split(",")[0]}
                    </p>
                  </div>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
