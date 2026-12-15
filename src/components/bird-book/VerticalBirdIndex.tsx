"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { BirdBookEntry } from "@/data/birdBookData";
import { cn } from "@/lib/utils";

interface VerticalBirdIndexProps {
  species: BirdBookEntry[];
  activeIndex: number;
  onSelect: (index: number) => void;
  dimmed?: boolean;
}

export function VerticalBirdIndex({
  species,
  activeIndex,
  onSelect,
  dimmed = false,
}: VerticalBirdIndexProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Keep the active bird smoothly centered in the vertical rail
  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    const container = containerRef.current;
    if (!activeEl || !container) return;

    const targetScrollTop =
      activeEl.offsetTop -
      container.clientHeight / 2 +
      activeEl.clientHeight / 2;

    container.scrollTo({
      top: Math.max(0, targetScrollTop),
      behavior: "smooth",
    });
  }, [activeIndex]);

  return (
    <aside
      aria-label="Vertical bird species index"
      className={cn(
        "relative hidden lg:flex h-full w-[215px] xl:w-[245px] shrink-0 flex-col justify-center transition-opacity duration-300",
        dimmed ? "opacity-25 pointer-events-none" : "opacity-100"
      )}
    >
      {/* Top & bottom subtle fade masks for timeline-rail feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#4E4F4C] via-[#4E4F4C]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#434441] via-[#434441]/70 to-transparent"
      />

      {/* Hairline vertical guide track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[13px] inset-y-8 w-px bg-white/14"
      />

      {/* Scrollable synchronized rail (no visible scrollbar) */}
      <div
        ref={containerRef}
        data-lenis-prevent
        className="relative h-full overflow-y-auto py-24 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="space-y-1.5">
          {species.map((bird, idx) => {
            const isActive = idx === activeIndex;
            const seq = String(bird.number).padStart(2, "0");

            return (
              <li key={bird.slug}>
                <button
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelect(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative flex w-full items-center gap-2.5 py-1.5 pl-1 pr-2 text-left transition-all duration-300",
                    isActive
                      ? "opacity-100"
                      : "opacity-55 hover:opacity-95"
                  )}
                >
                  {/* Timeline node dot on hairline track */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center"
                    )}
                  >
                    <span
                      className={cn(
                        "rounded-full transition-all duration-300",
                        isActive
                          ? "h-2.5 w-2.5 bg-[#DFB55B] ring-4 ring-[#DFB55B]/25"
                          : "h-1.5 w-1.5 bg-white/40 group-hover:bg-white/80"
                      )}
                    />
                  </span>

                  {/* Small circular thumbnail */}
                  <span
                    className={cn(
                      "relative shrink-0 overflow-hidden rounded-full transition-all duration-300",
                      isActive
                        ? "h-9 w-9 ring-[1.5px] ring-[#DFB55B] shadow-[0_4px_14px_rgba(0,0,0,0.4)]"
                        : "h-7 w-7 ring-1 ring-white/20 grayscale-[0.35] group-hover:grayscale-0"
                    )}
                  >
                    <Image
                      src={bird.composition.leftHeroImage}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>

                  {/* Sequential number + Common name + Scientific name (on hover or active) */}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          "font-mono text-[9px] tracking-[0.12em] tabular-nums transition-colors",
                          isActive
                            ? "text-[#DFB55B] font-semibold"
                            : "text-white/55 group-hover:text-white/85"
                        )}
                      >
                        {seq}
                      </span>
                      <span
                        className={cn(
                          "truncate font-display leading-tight transition-all",
                          isActive
                            ? "text-[16px] font-semibold text-[#FAF8F4]"
                            : "text-[13.5px] font-medium text-[#FAF8F4]/85"
                        )}
                      >
                        {bird.commonName}
                      </span>
                    </span>

                    <span
                      className={cn(
                        "block truncate font-display italic text-[11px] text-[#E6E2D8]/75 transition-all duration-200",
                        isActive
                          ? "max-h-4 opacity-100 mt-0.5"
                          : "max-h-0 opacity-0 group-hover:max-h-4 group-hover:opacity-90"
                      )}
                    >
                      {bird.scientificName}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
