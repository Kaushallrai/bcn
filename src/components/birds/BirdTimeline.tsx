"use client";

import { useEffect, useRef } from "react";
import { TIMELINE_YEARS } from "@/data/birdExplorerData";
import { cn } from "@/lib/utils";

export type TimelineSelection = "all" | number;

const ORDERED_ITEMS: TimelineSelection[] = [
  "all",
  ...[...TIMELINE_YEARS].reverse(),
];

interface BirdTimelineProps {
  selected: TimelineSelection;
  onSelect: (value: TimelineSelection) => void;
}

export function BirdTimeline({ selected, onSelect }: BirdTimelineProps) {
  const desktopListRef = useRef<HTMLDivElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);

  const activeIndex = ORDERED_ITEMS.indexOf(selected);

  useEffect(() => {
    const key = String(selected);
    const desktopBtn = desktopListRef.current?.querySelector<HTMLButtonElement>(
      `[data-year-key="${key}"]`
    );
    desktopBtn?.scrollIntoView({ block: "center", behavior: "smooth" });

    const mobileBtn = mobileListRef.current?.querySelector<HTMLButtonElement>(
      `[data-year-key="${key}"]`
    );
    mobileBtn?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, [selected]);

  const stepSelection = (direction: 1 | -1) => {
    const nextIndex = Math.max(
      0,
      Math.min(ORDERED_ITEMS.length - 1, activeIndex + direction)
    );
    if (nextIndex !== activeIndex) {
      onSelect(ORDERED_ITEMS[nextIndex]);
    }
  };

  const handleDesktopWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const now = performance.now();
    if (now - lastWheelStepRef.current < 105) return;

    wheelAccumRef.current += e.deltaY;
    if (Math.abs(wheelAccumRef.current) >= 30) {
      const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      lastWheelStepRef.current = now;
      stepSelection(dir);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      stepSelection(1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      stepSelection(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      onSelect(ORDERED_ITEMS[0]);
    } else if (e.key === "End") {
      e.preventDefault();
      onSelect(ORDERED_ITEMS[ORDERED_ITEMS.length - 1]);
    }
  };

  const progressPct =
    ORDERED_ITEMS.length > 1
      ? (activeIndex / (ORDERED_ITEMS.length - 1)) * 100
      : 0;

  return (
    <>
      {/* Desktop Left Vertical Rail (Statskog 155px layout with hairline scroll rail) */}
      <aside
        aria-label="Year timeline from 2026 to 2000"
        className="hidden md:flex fixed left-0 top-[146px] bottom-[92px] w-[142px] lg:w-[162px] z-30 select-none"
      >
        <div
          ref={desktopListRef}
          data-lenis-prevent
          onWheel={handleDesktopWheel}
          onKeyDown={handleKeyDown}
          role="listbox"
          aria-label="Filter by year"
          tabIndex={0}
          className="flex-1 overflow-y-auto py-8 px-4 space-y-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] focus-visible:outline-none"
        >
          {ORDERED_ITEMS.map((item, idx) => {
            const isSelected = item === selected;
            const distance = Math.abs(idx - activeIndex);

            return (
              <button
                key={String(item)}
                data-year-key={String(item)}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => onSelect(item)}
                className={cn(
                  "flex w-full items-center justify-center py-1 transition-all duration-200 font-display tabular-nums leading-none",
                  isSelected
                    ? "text-[36px] font-semibold text-[#15803D]"
                    : distance === 1
                      ? "text-[24px] font-medium text-[#171A1C] hover:text-[#15803D]"
                      : distance === 2
                        ? "text-[20px] font-medium text-[#3D454B] hover:text-[#171A1C]"
                        : "text-[18px] font-normal text-[#4E575E] hover:text-[#171A1C]"
                )}
              >
                {item === "all" ? "All" : item}
              </button>
            );
          })}
        </div>

        {/* Hairline vertical scroll indicator on the right edge of the rail */}
        <div
          aria-hidden="true"
          className="relative my-8 w-px bg-black/12 shrink-0"
        >
          <span
            className="absolute -left-[2.5px] h-7 w-[6px] rounded-full bg-[#15803D] transition-all duration-200"
            style={{ top: `calc(${progressPct}% - 14px)` }}
          />
        </div>
      </aside>

      {/* Mobile Compact Horizontal Year Strip */}
      <div
        aria-label="Select year"
        className="md:hidden relative z-30 px-4 pt-1 pb-2"
      >
        <div
          ref={mobileListRef}
          data-lenis-prevent
          onKeyDown={handleKeyDown}
          role="listbox"
          aria-orientation="horizontal"
          className="flex items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ORDERED_ITEMS.map((item) => {
            const isSelected = item === selected;
            return (
              <button
                key={String(item)}
                data-year-key={String(item)}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => onSelect(item)}
                className={cn(
                  "shrink-0 min-h-[36px] rounded-full px-3.5 py-1 font-display text-base tabular-nums transition-colors border",
                  isSelected
                    ? "border-[#C26D3A] bg-[#C26D3A] text-white font-semibold"
                    : "border-black/10 bg-white/80 text-[#3D454B] hover:text-[#171A1C]"
                )}
              >
                {item === "all" ? "All" : item}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
