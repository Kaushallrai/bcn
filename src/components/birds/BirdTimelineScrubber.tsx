"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TIMELINE_YEARS, YEAR_CONTEXTS } from "@/data/birdExplorerData";
import type { YearHistoricalContext } from "@/types/birds";
import { cn } from "@/lib/utils";

interface BirdTimelineScrubberProps {
  selectedYear: number;
  yearContext: YearHistoricalContext;
  onSelectYear: (year: number) => void;
  counts: {
    seen: number;
    conservation: number;
    extinct: number;
  };
}

const LABELED_TICKS = new Set([2000, 2006, 2010, 2014, 2018, 2022, 2025, 2026]);

export function BirdTimelineScrubber({
  selectedYear,
  yearContext,
  onSelectYear,
  counts,
}: BirdTimelineScrubberProps) {
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);

  const minYear = TIMELINE_YEARS[0];
  const maxYear = TIMELINE_YEARS[TIMELINE_YEARS.length - 1];
  const progressPct = ((selectedYear - minYear) / (maxYear - minYear)) * 100;

  const stepYear = (dir: 1 | -1) => {
    const next = Math.max(minYear, Math.min(maxYear, selectedYear + dir));
    if (next !== selectedYear) onSelectYear(next);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const now = performance.now();
    if (now - lastWheelStepRef.current < 100) return;

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    wheelAccumRef.current += delta;
    if (Math.abs(wheelAccumRef.current) >= 28) {
      const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      lastWheelStepRef.current = now;
      stepYear(dir);
    }
  };

  return (
    <section
      aria-label="Conservation timeline scrubber from 2000 to 2026"
      data-lenis-prevent
      onWheel={handleWheel}
      className="relative z-20 shrink-0 border-t border-black/[0.06] bg-white/75 backdrop-blur-md transform-gpu px-5 sm:px-8 xl:px-12 py-3.5"
    >
      <div className="mx-auto max-w-[1380px] space-y-2.5">
        {/* Clean single-line milestone readout + subtle counts */}
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
            <span className="font-display text-2xl sm:text-[30px] font-semibold leading-none text-[#C26D3A] tabular-nums">
              {selectedYear}
            </span>
            <span aria-hidden="true" className="text-black/20">
              ·
            </span>
            <h2 className="font-display text-lg sm:text-xl font-medium leading-tight text-[#171A1C] truncate">
              {yearContext.headline}
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#6B747B] shrink-0">
            <span>
              <strong className="font-semibold text-[#1A7592] tabular-nums">
                {counts.seen}
              </strong>{" "}
              seen
            </span>
            <span aria-hidden="true" className="text-black/15">
              ·
            </span>
            <span>
              <strong className="font-semibold text-[#C26D3A] tabular-nums">
                {counts.conservation}
              </strong>{" "}
              conservation
            </span>
            <span aria-hidden="true" className="text-black/15">
              ·
            </span>
            <span>
              <strong className="font-semibold text-[#C2493D] tabular-nums">
                {counts.extinct}
              </strong>{" "}
              extinct
            </span>
          </div>
        </div>

        {/* Horizontal Year Scrubber Track */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => stepYear(-1)}
            disabled={selectedYear <= minYear}
            aria-label="Previous year"
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#5A646B] hover:border-[#C26D3A] hover:text-[#171A1C] disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
          </button>

          <div className="relative flex-1 pt-1 pb-5">
            <div className="relative h-1 w-full rounded-full bg-black/[0.08]">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-[#1A7592] via-[#C26D3A] to-[#D68449] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <input
              type="range"
              min={minYear}
              max={maxYear}
              step={1}
              value={selectedYear}
              onChange={(e) => onSelectYear(Number(e.target.value))}
              aria-label="Scrub conservation timeline year from 2000 to 2026"
              className="absolute inset-x-0 top-0 h-5 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#C26D3A] [&::-webkit-slider-thumb]:shadow-[0_2px_10px_rgba(194,109,58,0.45)] [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#C26D3A]"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between">
              {TIMELINE_YEARS.map((year) => {
                const isSelected = year === selectedYear;
                const isMilestone = Boolean(YEAR_CONTEXTS[year]?.isMilestone);
                const showLabel = LABELED_TICKS.has(year) || isSelected;

                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => onSelectYear(year)}
                    aria-label={`Select year ${year}`}
                    aria-pressed={isSelected}
                    className="pointer-events-auto group relative flex flex-col items-center py-0.5 focus-visible:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mb-1 rounded-full transition-all",
                        isSelected
                          ? "size-1.5 bg-[#C26D3A]"
                          : isMilestone
                            ? "size-1 bg-[#1A7592]/60 group-hover:bg-[#C26D3A]"
                            : "h-1 w-px bg-black/15 group-hover:bg-black/40"
                      )}
                    />
                    <span
                      className={cn(
                        "font-display text-xs tabular-nums leading-none transition-colors",
                        isSelected
                          ? "font-semibold text-[#171A1C]"
                          : showLabel
                            ? "text-[#7B848B] group-hover:text-[#171A1C]"
                            : "hidden sm:inline text-transparent group-hover:text-[#7B848B]"
                      )}
                    >
                      {year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => stepYear(1)}
            disabled={selectedYear >= maxYear}
            aria-label="Next year"
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#5A646B] hover:border-[#C26D3A] hover:text-[#171A1C] disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
