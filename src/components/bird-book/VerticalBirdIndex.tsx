"use client";

import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import type { BirdBookEntry } from "@/data/birdBookData";
import { cn } from "@/lib/utils";

interface VerticalBirdIndexProps {
  species: BirdBookEntry[];
  activeIndex: number;
  onSelect: (index: number) => void;
  dimmed?: boolean;
  fastSync?: boolean;
}

function VerticalBirdIndexInner({
  species,
  activeIndex,
  onSelect,
  dimmed = false,
  fastSync = false,
}: VerticalBirdIndexProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasCenteredOnceRef = useRef(false);

  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    const container = containerRef.current;
    if (!activeEl || !container) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const deltaToCenter =
      activeRect.top -
      containerRect.top -
      containerRect.height / 2 +
      activeRect.height / 2;

    const targetTop = Math.max(0, container.scrollTop + deltaToCenter);

    if (!hasCenteredOnceRef.current) {
      container.scrollTop = targetTop;
      hasCenteredOnceRef.current = true;
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      container.scrollTop = targetTop;
      return;
    }

    gsap.to(container, {
      scrollTop: targetTop,
      duration: fastSync ? 0.11 : 0.34,
      ease: fastSync ? "power1.out" : "power2.out",
      overwrite: "auto",
    });
  }, [activeIndex, fastSync]);

  return (
    <aside
      data-bird-rail
      aria-label="Scrollable species list"
      className={cn(
        "relative z-10 hidden xl:flex h-full w-[272px] shrink-0 flex-col transition-opacity duration-300",
        dimmed ? "opacity-15 pointer-events-none" : "opacity-100"
      )}
    >
      {/* Subtle center guide hairlines framing the active middle slot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#E5DFD2] via-[#E5DFD2]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#DDD5C5] via-[#DDD5C5]/80 to-transparent"
      />

      <div
        ref={containerRef}
        data-lenis-prevent
        onWheel={() => {
          if (containerRef.current) gsap.killTweensOf(containerRef.current);
        }}
        className="relative h-full overflow-y-auto overscroll-contain pr-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Generous vertical spacer padding so Plate 01 and Plate 101 both center cleanly in the middle */}
        <ul className="space-y-1 py-[38vh]">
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
                    "group relative flex w-full items-start gap-3 rounded-[4px] px-3 py-2 text-left transition-colors duration-150",
                    isActive
                      ? "bg-paper border border-ink/12 shadow-[0_4px_14px_rgba(19,26,22,0.06)]"
                      : "border border-transparent hover:bg-paper/55"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-2.5 bottom-2.5 w-[2px] rounded-full transition-opacity duration-150",
                      isActive ? "bg-forest opacity-100" : "opacity-0"
                    )}
                  />

                  <span
                    className={cn(
                      "mt-[3px] shrink-0 font-mono text-[9px] tracking-[0.14em] tabular-nums transition-colors",
                      isActive
                        ? "text-ochre font-medium"
                        : "text-ink/40 group-hover:text-ink/70"
                    )}
                  >
                    {seq}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block truncate font-display leading-snug transition-colors",
                        isActive
                          ? "text-[16px] font-semibold text-ink"
                          : "text-[14.5px] font-normal text-ink/72 group-hover:text-ink"
                      )}
                    >
                      {bird.commonName}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 flex items-baseline gap-1.5 transition-opacity duration-150",
                        isActive
                          ? "opacity-100"
                          : "opacity-50 group-hover:opacity-85"
                      )}
                    >
                      <span className="truncate font-display italic text-[11px] text-mist">
                        {bird.scientificName}
                      </span>
                      <span className="shrink-0 font-nepali text-[10px] text-ochre/85">
                        {bird.nepaliName}
                      </span>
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

export const VerticalBirdIndex = memo(VerticalBirdIndexInner);
