"use client";

import { memo, useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type IndexFilter = "all" | "protected" | "threatened" | "panoramic";

const STATUS_DOT: Record<string, string> = {
  CR: "bg-crimson",
  EN: "bg-[#B85428]",
  VU: "bg-ochre",
  NT: "bg-[#4A6B82]",
  LC: "bg-forest",
  RE: "bg-[#4A4A4A]",
};

const ROW_HEIGHT = 60;
const OVERSCAN_ROWS = 5;
const FALLBACK_VIEWPORT_HEIGHT = 760;

interface SpeciesIndexSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  species: BirdBookEntry[];
  activeNumber: number;
  onSelectSpecies: (index: number) => void;
}

function SpeciesIndexSheetInner({
  open,
  onOpenChange,
  species,
  activeNumber,
  onSelectSpecies,
}: SpeciesIndexSheetProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [indexFilter, setIndexFilter] = useState<IndexFilter>("all");
  const [scrollTop, setScrollTop] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    let protectedCount = 0;
    let threatenedCount = 0;
    let panoramicCount = 0;
    for (const s of species) {
      if (s.protectedInNepal) protectedCount++;
      if (
        s.conservationStatus === "CR" ||
        s.conservationStatus === "EN" ||
        s.conservationStatus === "VU"
      ) {
        threatenedCount++;
      }
      if (s.composition.layoutVariant === "panoramic-bleed") {
        panoramicCount++;
      }
    }
    return {
      all: species.length,
      protected: protectedCount,
      threatened: threatenedCount,
      panoramic: panoramicCount,
    };
  }, [species]);

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return species.filter((item) => {
      if (indexFilter === "protected" && !item.protectedInNepal) return false;
      if (
        indexFilter === "threatened" &&
        item.conservationStatus !== "CR" &&
        item.conservationStatus !== "EN" &&
        item.conservationStatus !== "VU"
      ) {
        return false;
      }
      if (
        indexFilter === "panoramic" &&
        item.composition.layoutVariant !== "panoramic-bleed"
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.commonName.toLowerCase().includes(q) ||
        item.scientificName.toLowerCase().includes(q) ||
        item.family.toLowerCase().includes(q) ||
        item.order.toLowerCase().includes(q) ||
        item.nepaliName.includes(q) ||
        String(item.number).padStart(2, "0").includes(q)
      );
    });
  }, [species, searchQuery, indexFilter]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const resetScroll = useCallback(() => {
    setScrollTop(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, []);

  // Virtualized window: only mount ~16 visible rows instead of all 101 images at once
  const totalHeight = filteredSpecies.length * ROW_HEIGHT;
  const visibleCount = Math.ceil(FALLBACK_VIEWPORT_HEIGHT / ROW_HEIGHT);
  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN_ROWS);
  const endIndex = Math.min(
    filteredSpecies.length,
    startIndex + visibleCount + OVERSCAN_ROWS * 2
  );
  const visibleItems = filteredSpecies.slice(startIndex, endIndex);
  const offsetY = startIndex * ROW_HEIGHT;

  const filterTabs: Array<{ id: IndexFilter; label: string; count: number }> = [
    { id: "all", label: "All", count: counts.all },
    { id: "protected", label: "Protected", count: counts.protected },
    { id: "threatened", label: "Threatened", count: counts.threatened },
    { id: "panoramic", label: "Wide", count: counts.panoramic },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        data-lenis-prevent
        className="w-full sm:max-w-[380px] bg-paper text-ink border-l border-ink/10 flex flex-col p-0 shadow-[-8px_0_24px_rgba(19,26,22,0.12)] [contain:layout_paint]"
      >
        {/* Slim Editorial Header */}
        <SheetHeader className="px-6 pt-6 pb-0 border-b border-ink/10 space-y-4 text-left shrink-0">
          <div className="pr-8">
            <SheetTitle className="font-display text-[26px] font-medium leading-[1.04] tracking-[-0.02em] text-ink">
              Species Index
            </SheetTitle>
            <SheetDescription className="mt-1 font-sans text-[12px] text-mist">
              {filteredSpecies.length} of {species.length} plates
            </SheetDescription>
          </div>

          {/* Minimal Bottom-Rule Search Field */}
          <div className="relative flex items-center border-b border-ink/16 focus-within:border-ink transition-colors pb-2">
            <Search
              className="h-3.5 w-3.5 text-mist shrink-0 mr-2.5"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                resetScroll();
              }}
              placeholder="Search species, Nepali, or family..."
              aria-label="Search bird species index"
              className="w-full bg-transparent font-sans text-[12.5px] text-ink placeholder:text-mist/70 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  resetScroll();
                }}
                aria-label="Clear search"
                className="ml-1.5 p-1 text-mist hover:text-ink transition-colors"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Minimal Architectural Underline Tabs */}
          <div
            role="tablist"
            aria-label="Filter bird index"
            className="flex items-center justify-between gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filterTabs.map((tab) => {
              const active = indexFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setIndexFilter(tab.id);
                    resetScroll();
                  }}
                  className={cn(
                    "relative pb-2.5 font-sans text-[11.5px] whitespace-nowrap transition-colors flex items-baseline gap-1",
                    active
                      ? "font-semibold text-ink"
                      : "font-normal text-mist hover:text-ink"
                  )}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[9px] tabular-nums opacity-55">
                    {tab.count}
                  </span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-forest"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </SheetHeader>

        {/* Virtualized Single-Column Species List (only ~16 rows in DOM at once) */}
        <div
          ref={scrollContainerRef}
          data-lenis-prevent
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-3"
        >
          {filteredSpecies.length === 0 ? (
            <div className="py-16 text-center space-y-3.5">
              <p className="font-display text-lg text-ink">
                No matching plates
              </p>
              <p className="font-sans text-xs text-mist max-w-[240px] mx-auto">
                Try another name or clear the active filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setIndexFilter("all");
                  resetScroll();
                }}
                className="inline-flex items-center rounded-full border border-ink/20 px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink hover:bg-canopy hover:text-paper hover:border-canopy transition-colors"
              >
                Reset
              </button>
            </div>
          ) : (
            <div className="relative w-full" style={{ height: `${totalHeight}px` }}>
              <ul
                className="absolute inset-x-0 top-0 flex flex-col"
                style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
              >
                {visibleItems.map((item) => {
                  const isActive = item.number === activeNumber;
                  return (
                    <li
                      key={item.slug}
                      style={{ height: `${ROW_HEIGHT}px` }}
                      className="py-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onOpenChange(false);
                          onSelectSpecies(item.number - 1);
                        }}
                        className={cn(
                          "group relative flex h-full w-full items-center gap-3 rounded-[4px] px-2.5 text-left transition-colors duration-150",
                          isActive
                            ? "bg-canopy text-paper"
                            : "text-ink hover:bg-parchment-deep/75"
                        )}
                      >
                        {/* Crisp Specimen Thumbnail (all 145 local authentic cutouts) */}
                        <div
                          className={cn(
                            "relative h-10 w-10 shrink-0 overflow-hidden rounded-[3px] border",
                            isActive
                              ? "bg-paper border-paper/30"
                              : "bg-parchment-deep/85 border-ink/8"
                          )}
                        >
                          <Image
                            src={`/images/birds/specimens/${item.slug}.webp`}
                            alt=""
                            fill
                            loading="lazy"
                            sizes="40px"
                            className="object-contain p-0.5"
                          />
                        </div>

                        {/* Single-Row Species Info */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2 min-w-0">
                            <span
                              className={cn(
                                "shrink-0 font-mono text-[9px] tracking-[0.14em] tabular-nums",
                                isActive ? "text-ochre-light" : "text-mist"
                              )}
                            >
                              {String(item.number).padStart(2, "0")}
                            </span>
                            <span className="font-display text-[16px] font-medium leading-tight truncate">
                              {item.commonName}
                            </span>
                          </div>

                          <div className="mt-0.5 flex items-baseline gap-1.5 pl-6 min-w-0">
                            <span
                              className={cn(
                                "font-display italic text-[11.5px] truncate",
                                isActive ? "text-paper/70" : "text-mist"
                              )}
                            >
                              {item.scientificName}
                            </span>
                            <span
                              className={cn(
                                "font-nepali text-[10.5px] shrink-0",
                                isActive ? "text-ochre-light/90" : "text-ink/55"
                              )}
                            >
                              {item.nepaliName}
                            </span>
                          </div>
                        </div>

                        {/* Subtle IUCN Indicator */}
                        <span
                          className={cn(
                            "shrink-0 inline-flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.12em]",
                            isActive ? "text-paper/75" : "text-mist"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              STATUS_DOT[item.conservationStatus] ?? STATUS_DOT.LC
                            )}
                          />
                          {item.conservationStatus}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export const SpeciesIndexSheet = memo(SpeciesIndexSheetInner);
