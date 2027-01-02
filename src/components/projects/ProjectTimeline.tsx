"use client";

import { useEffect, useRef } from "react";
import { PROJECT_TIMELINE_YEARS } from "@/data/projectMapData";
import { cn } from "@/lib/utils";

export type ProjectTimelineSelection = "all" | number;

const ORDERED_ITEMS: ProjectTimelineSelection[] = [
  "all",
  ...[...PROJECT_TIMELINE_YEARS].reverse(),
];

interface ProjectTimelineProps {
  selected: ProjectTimelineSelection;
  onSelect: (value: ProjectTimelineSelection) => void;
}

export function ProjectTimeline({ selected, onSelect }: ProjectTimelineProps) {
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

  const stepSelectionRef = useRef(stepSelection);

  useEffect(() => {
    stepSelectionRef.current = stepSelection;
  }, [stepSelection]);

  useEffect(() => {
    const el = desktopListRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - lastWheelStepRef.current < 105) return;

      wheelAccumRef.current += e.deltaY;
      if (Math.abs(wheelAccumRef.current) >= 30) {
        const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastWheelStepRef.current = now;
        stepSelectionRef.current(dir);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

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
      {/* Desktop Left Vertical Rail */}
      <aside
        aria-label="Conservation project timeline"
        className="hidden md:flex absolute left-0 top-[132px] bottom-[20px] w-[132px] lg:w-[156px] z-30 select-none overflow-hidden"
      >
        <div
          ref={desktopListRef}
          data-lenis-prevent
          onKeyDown={handleKeyDown}
          role="listbox"
          aria-label="Filter projects by year"
          tabIndex={0}
          className="flex-1 overflow-y-auto py-4 px-3 space-y-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)] focus-visible:outline-none"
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
                  "flex w-full items-center justify-center py-0.5 lg:py-1 transition-all duration-200 font-display tabular-nums leading-none",
                  isSelected
                    ? "text-[30px] lg:text-[34px] font-semibold text-forest"
                    : distance === 1
                      ? "text-[21px] lg:text-[23px] font-medium text-[#171A1C] hover:text-forest"
                      : distance === 2
                        ? "text-[18px] lg:text-[20px] font-medium text-[#3D454B] hover:text-[#171A1C]"
                        : "text-[16px] lg:text-[18px] font-normal text-[#4E575E] hover:text-[#171A1C]"
                )}
              >
                {item === "all" ? "All" : item}
              </button>
            );
          })}
        </div>

        {/* Hairline vertical scroll indicator */}
        <div
          aria-hidden="true"
          className="relative my-4 w-px bg-black/12 shrink-0"
        >
          <span
            className="absolute -left-[2.5px] h-7 w-[6px] rounded-full bg-forest transition-all duration-200"
            style={{ top: `calc(${progressPct}% - 14px)` }}
          />
        </div>
      </aside>

      {/* Mobile Compact Horizontal Year Strip */}
      <div
        aria-label="Select project year"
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
                    ? "border-forest bg-forest text-white font-semibold"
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
