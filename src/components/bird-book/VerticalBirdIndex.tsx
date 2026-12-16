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
        "relative hidden lg:flex h-full w-[220px] xl:w-[250px] shrink-0 flex-col justify-center transition-opacity duration-400",
        dimmed ? "opacity-15 pointer-events-none" : "opacity-100"
      )}
    >
      {/* Smooth top & bottom gallery fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#131916] via-[#131916]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#0E1311] via-[#0E1311]/80 to-transparent"
      />

      {/* Ultra-fine Swiss vertical guide rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[11px] inset-y-10 w-px bg-[#F5F2EB]/10"
      />

      <div
        ref={containerRef}
        data-lenis-prevent
        className="relative h-full overflow-y-auto py-28 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    "group relative flex w-full items-center gap-2.5 py-1.5 pl-0.5 pr-2 text-left transition-all duration-300",
                    isActive ? "opacity-100" : "opacity-45 hover:opacity-90"
                  )}
                >
                  {/* Precision node indicator */}
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center"
                  >
                    <span
                      className={cn(
                        "rounded-full transition-all duration-300",
                        isActive
                          ? "h-2 w-2 bg-[#DFB55B] ring-4 ring-[#DFB55B]/20"
                          : "h-1 w-1 bg-[#F5F2EB]/35 group-hover:bg-[#F5F2EB]/80"
                      )}
                    />
                  </span>

                  {/* Circular specimen portrait thumbnail */}
                  <span
                    className={cn(
                      "relative shrink-0 overflow-hidden rounded-full bg-[#1C2620] transition-all duration-300",
                      isActive
                        ? "h-9 w-9 ring-[1.5px] ring-[#DFB55B]/90 shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
                        : "h-7 w-7 ring-1 ring-[#F5F2EB]/15 grayscale-[0.4] group-hover:grayscale-0"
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

                  {/* Number + Common Name + Italic Scientific Name (on active/hover) */}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          "font-mono text-[8.5px] tracking-[0.14em] tabular-nums transition-colors",
                          isActive
                            ? "text-[#DFB55B]"
                            : "text-[#F5F2EB]/50 group-hover:text-[#F5F2EB]/80"
                        )}
                      >
                        {seq}
                      </span>
                      <span
                        className={cn(
                          "truncate font-display leading-tight transition-all",
                          isActive
                            ? "text-[16.5px] font-medium text-[#FAF8F4]"
                            : "text-[13.5px] font-normal text-[#FAF8F4]/80"
                        )}
                      >
                        {bird.commonName}
                      </span>
                    </span>

                    <span
                      className={cn(
                        "block truncate font-display italic text-[11px] text-[#E6E2D8]/65 transition-all duration-200",
                        isActive
                          ? "max-h-4 opacity-100 mt-0.5"
                          : "max-h-0 opacity-0 group-hover:max-h-4 group-hover:opacity-85"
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
