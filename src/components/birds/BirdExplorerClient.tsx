"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Info, Search, SlidersHorizontal, X } from "lucide-react";
import {
  BIRD_TIMELINE_RECORDS,
  getRecordsForYear,
  getYearCounts,
  YEAR_CONTEXTS,
} from "@/data/birdExplorerData";
import { NEPAL_PROVINCES } from "@/data/nepalMapGeometry";
import {
  BirdTimeline,
  type TimelineSelection,
} from "@/components/birds/BirdTimeline";
import { CATEGORY_MARKER_COLORS } from "@/components/birds/MapMarker";
import { MapViewToggle } from "@/components/birds/MapViewToggle";
import { MapZoomControls } from "@/components/birds/MapZoomControls";
import { NepalMap } from "@/components/birds/NepalMap";
import dynamic from "next/dynamic";
import { BirdSummaryMetrics } from "@/components/birds/BirdSummaryMetrics";

const BirdListView = dynamic(
  () => import("@/components/birds/BirdListView").then((m) => m.BirdListView),
  {
    ssr: false,
    loading: () => <div className="min-h-[85vh]" aria-hidden="true" />,
  }
);
import {
  RECORD_CATEGORIES,
  type BirdTimelineRecord,
  type ExplorerViewMode,
  type RecordCategory,
} from "@/types/birds";
import { cn } from "@/lib/utils";

const ALL_CATEGORIES: RecordCategory[] = ["seen", "conservation", "extinct"];
const MIN_ZOOM = 1;
const MAX_ZOOM = 3.2;
const ZOOM_STEP = 0.4;

gsap.registerPlugin(useGSAP);

export function BirdExplorerClient() {
  const pageRef = useRef<HTMLElement>(null);
  const [selectedTimeline, setSelectedTimeline] = useState<TimelineSelection>("all");
  const [activeCategories, setActiveCategories] =
    useState<RecordCategory[]>(ALL_CATEGORIES);
  const [selectedProvince, setSelectedProvince] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [infoOpen, setInfoOpen] = useState<boolean>(false);
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ExplorerViewMode>("map");
  const [zoom, setZoom] = useState<number>(MIN_ZOOM);
  const [resetCounter, setResetCounter] = useState<number>(0);

  const filterMenuRef = useRef<HTMLDivElement>(null);

  // Orchestrated GSAP entrance choreography (respects prefers-reduced-motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-birds-animate='header']", {
          y: -14,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-birds-animate='metrics']",
            {
              x: 20,
              opacity: 0,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            0.16
          )
          .from(
            "[data-birds-animate='controls']",
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.22
          );
      });
    },
    { scope: pageRef }
  );

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (
        filterMenuRef.current &&
        !filterMenuRef.current.contains(e.target as Node)
      ) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const baseRecords = useMemo(() => {
    if (selectedTimeline === "all") return BIRD_TIMELINE_RECORDS;
    return getRecordsForYear(selectedTimeline);
  }, [selectedTimeline]);

  const visibleRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    return baseRecords.filter((record) => {
      if (!activeCategories.includes(record.category)) return false;
      if (selectedProvince !== "all" && record.province !== selectedProvince) {
        return false;
      }
      if (query) {
        const hay = [
          record.commonName,
          record.nepaliName ?? "",
          record.scientificName,
          record.location,
          record.province,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [baseRecords, activeCategories, selectedProvince, search]);

  const counts = useMemo(() => getYearCounts(visibleRecords), [visibleRecords]);

  const selectedRecord: BirdTimelineRecord | null = useMemo(() => {
    if (!selectedRecordId) return null;
    return visibleRecords.find((r) => r.id === selectedRecordId) ?? null;
  }, [selectedRecordId, visibleRecords]);

  const selectionLabel =
    selectedTimeline === "all" ? "2000–2026" : String(selectedTimeline);

  const matchedYears = useMemo(() => {
    const years = Array.from(new Set(visibleRecords.map((r) => r.year)));
    return years.sort((a, b) => b - a);
  }, [visibleRecords]);

  const trimmedSearch = search.trim();

  const headline = trimmedSearch
    ? `"${trimmedSearch}" · ${visibleRecords.length} ${visibleRecords.length === 1 ? "record" : "records"} (${selectionLabel})`
    : selectedTimeline === "all"
      ? "27-year Nepal Bird Conservation Archive"
      : (YEAR_CONTEXTS[selectedTimeline]?.headline ??
        `Nepal bird conservation atlas (${selectedTimeline})`);

  const activeFilterCount =
    (activeCategories.length < 3 ? 1 : 0) +
    (selectedProvince !== "all" ? 1 : 0);

  const handleSelectTimeline = useCallback((value: TimelineSelection) => {
    setSelectedTimeline(value);
    setSelectedRecordId(null);
  }, []);

  const handleToggleCategory = useCallback((category: RecordCategory) => {
    setActiveCategories((prev) => {
      const exists = prev.includes(category);
      if (exists) {
        const next = prev.filter((c) => c !== category);
        return next.length === 0 ? ALL_CATEGORIES : next;
      }
      return [...prev, category];
    });
  }, []);

  const handleSelectRecord = useCallback(
    (record: BirdTimelineRecord | null) => {
      setSelectedRecordId(record ? record.id : null);
    },
    []
  );

  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 10) / 10));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 10) / 10));
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
    setResetCounter((c) => c + 1);
  }, []);

  return (
    <main
      ref={pageRef}
      className="relative flex min-h-svh md:h-svh w-full flex-col bg-gradient-to-br from-[#FCF9F4] via-[#F5EFE6] to-[#E6F2F6] text-[#171A1C] pt-[74px] lg:pt-[84px] md:overflow-hidden"
    >
      {/* Bright Painterly Himalayan Sunrise & Sky Ambient Gradient Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[#F5D4B2]/42 blur-[120px]" />
        <div className="absolute -bottom-32 -right-20 h-[560px] w-[560px] rounded-full bg-[#B9DFEC]/42 blur-[130px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-white/55 blur-[100px]" />
      </div>

      {/* Top Floating Header Row */}
      <div
        data-birds-animate="header"
        className="relative z-40 shrink-0 px-5 sm:px-8 lg:px-10 pt-3 pb-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Top-Left Title + Info Tooltip */}
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-3xl sm:text-[34px] font-semibold tracking-[0.02em] leading-none text-[#171A1C]">
              Birds of Nepal
            </h1>
            <span className="font-nepali text-sm sm:text-base text-[#C26D3A]">
              नेपालका चराहरू
            </span>

            <div className="relative">
              <button
                type="button"
                aria-label="About this historical bird visualisation"
                aria-expanded={infoOpen}
                onClick={() => setInfoOpen((v) => !v)}
                onMouseEnter={() => setInfoOpen(true)}
                onMouseLeave={() => setInfoOpen(false)}
                className="inline-flex size-6 items-center justify-center rounded-full text-[#5A646B] hover:text-[#C26D3A] transition-colors"
              >
                <Info className="size-4" aria-hidden="true" />
              </button>

              {infoOpen && (
                <div
                  role="tooltip"
                  className="absolute left-0 top-full mt-2 z-50 w-72 border border-black/10 bg-white p-4 text-xs leading-relaxed text-[#2A3136] shadow-[0_18px_40px_rgba(20,25,30,0.14)]"
                >
                  <p className="font-semibold text-[#171A1C] mb-1">
                    Interactive Conservation Archive
                  </p>
                  <p>
                    Illustrative historical visualisation for demonstration
                    (2000 to 2026). Official Bird Conservation Nepal (BCN) and
                    DNPWC records are being incorporated alongside the 2025
                    Official Checklist (902 species, 8 Regionally Extinct).
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Top-Right: Minimal Underlined Search Input + Rounded Filter Pill */}
          <div className="flex items-center gap-4">
            {/* Simple underlined search input with ghost icon */}
            <div className="relative w-44 sm:w-56">
              <Search
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 size-4 text-[#6B747B]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search birds"
                placeholder="Search species..."
                className="w-full border-0 border-b border-black/28 bg-transparent py-1.5 pl-6 pr-6 text-sm font-medium text-[#171A1C] placeholder:text-[#4A5359] focus:border-forest focus:outline-none transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#6B747B] hover:text-[#171A1C]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Rounded Pill Filter Dropdown (soft bright hover/active — no harsh black) */}
            <div ref={filterMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={filterOpen}
                onClick={() => setFilterOpen((v) => !v)}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 font-display text-[17px] font-medium shadow-[0_4px_16px_rgba(20,25,30,0.06)] backdrop-blur-md transition-colors",
                  filterOpen || activeFilterCount > 0
                    ? "border-forest/35 bg-forest/10 text-forest hover:bg-forest/15"
                    : "border-black/10 bg-white/90 text-[#171A1C] hover:bg-[#F4EFE6] hover:text-[#171A1C]"
                )}
              >
                <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                <span>
                  Filter
                  {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                </span>
              </button>

              {filterOpen && (
                <div
                  data-lenis-prevent
                  className="absolute right-0 top-full mt-2 z-50 w-64 border border-black/12 bg-white p-4 shadow-[0_20px_50px_rgba(20,25,30,0.16)] space-y-4 text-[#171A1C]"
                >
                  {/* Category toggles */}
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A646B]">
                      Record Category
                    </p>
                    <div className="space-y-1.5">
                      {ALL_CATEGORIES.map((cat) => {
                        const isActive = activeCategories.includes(cat);
                        const palette = CATEGORY_MARKER_COLORS[cat];
                        return (
                          <button
                            key={cat}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => handleToggleCategory(cat)}
                            className={cn(
                              "flex w-full items-center justify-between px-2.5 py-1.5 text-xs transition-colors border",
                              isActive
                                ? "border-black/12 bg-[#FAF7F2] text-[#171A1C] font-medium"
                                : "border-transparent text-[#6B747B] hover:text-[#171A1C]"
                            )}
                          >
                            <span className="inline-flex items-center gap-2">
                              <span
                                className="size-2 rounded-full"
                                style={{
                                  backgroundColor: palette.dotColor,
                                  opacity: isActive ? 1 : 0.3,
                                }}
                                aria-hidden="true"
                              />
                              <span>{RECORD_CATEGORIES[cat].label}</span>
                            </span>
                            <span className="text-[11px] text-[#5A646B]">
                              {isActive ? "On" : "Off"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Province selector */}
                  <div className="space-y-1.5 border-t border-black/10 pt-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A646B]">
                      Province
                    </p>
                    <div className="max-h-44 overflow-y-auto space-y-0.5 pr-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProvince("all")}
                        className={cn(
                          "block w-full px-2.5 py-1.5 text-left text-xs transition-colors",
                          selectedProvince === "all"
                            ? "bg-[#C26D3A]/12 font-semibold text-[#C26D3A]"
                            : "text-[#2A3136] hover:bg-[#FAF7F2]"
                        )}
                      >
                        All Provinces
                      </button>
                      {NEPAL_PROVINCES.map((prov) => (
                        <button
                          key={prov.code}
                          type="button"
                          onClick={() => setSelectedProvince(prov.name)}
                          className={cn(
                            "block w-full px-2.5 py-1.5 text-left text-xs transition-colors",
                            selectedProvince === prov.name
                              ? "bg-[#C26D3A]/12 font-semibold text-[#C26D3A]"
                              : "text-[#2A3136] hover:bg-[#FAF7F2]"
                          )}
                        >
                          {prov.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategories(ALL_CATEGORIES);
                        setSelectedProvince("all");
                      }}
                      className="w-full border-t border-black/10 pt-2.5 text-center text-xs font-semibold text-[#C26D3A] hover:text-[#171A1C] transition-colors"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Left Vertical Year Timeline Rail (Statskog 155px fixed left column) */}
      <BirdTimeline
        selected={selectedTimeline}
        onSelect={handleSelectTimeline}
      />

      {/* Full-Bleed Map or List View Stage */}
      <div className="relative z-10 flex-1 min-h-[420px] md:min-h-0 overflow-hidden">
        {viewMode === "map" ? (
          <NepalMap
            selectionLabel={selectionLabel}
            records={visibleRecords}
            selectedRecord={selectedRecord}
            onSelectRecord={handleSelectRecord}
            zoom={zoom}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            onZoomChange={setZoom}
            resetCounter={resetCounter}
          />
        ) : (
          <BirdListView
            selectionLabel={selectionLabel}
            records={visibleRecords}
          />
        )}
      </div>

      {/* Right-Middle Vertical Summary Metrics (Map view only, exact Statskog right column) */}
      {viewMode === "map" && (
        <div className="pointer-events-none fixed right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20">
          <div className="pointer-events-auto">
            <BirdSummaryMetrics
              selectionLabel={selectionLabel}
              headline={headline}
              searchQuery={trimmedSearch}
              matchedYears={matchedYears}
              onSelectYear={(yr) => handleSelectTimeline(yr)}
              seenCount={counts.seen}
              conservationCount={counts.conservation}
              extinctCount={counts.extinct}
            />
          </div>
        </div>
      )}

      {/* Lower-Right Floating Zoom Capsule (Map view only) */}
      {viewMode === "map" && (
        <div
          data-birds-animate="controls"
          className="fixed right-6 lg:right-10 bottom-[84px] z-30"
        >
          <MapZoomControls
            zoom={zoom}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetZoom={handleResetZoom}
          />
        </div>
      )}

      {/* Bottom-Left Map | List Toggle */}
      <div
        data-birds-animate="controls"
        className="fixed left-5 sm:left-8 lg:left-10 bottom-5 z-30"
      >
        <MapViewToggle viewMode={viewMode} onChangeView={setViewMode} />
      </div>
    </main>
  );
}
