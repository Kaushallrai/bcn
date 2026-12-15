"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { NATIONAL_CHECKLIST_STATS } from "@/types/birds";

gsap.registerPlugin(useGSAP);

interface BirdSummaryMetricsProps {
  selectionLabel: string;
  headline: string;
  searchQuery?: string;
  matchedYears?: number[];
  onSelectYear?: (year: number) => void;
  seenCount: number;
  conservationCount: number;
  extinctCount: number;
}

export function BirdSummaryMetrics({
  selectionLabel,
  headline,
  searchQuery,
  matchedYears = [],
  onSelectYear,
  seenCount,
  conservationCount,
  extinctCount,
}: BirdSummaryMetricsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [displayCounts, setDisplayCounts] = useState({
    seen: seenCount,
    conservation: conservationCount,
    extinct: extinctCount,
  });
  const countRef = useRef({
    seen: seenCount,
    conservation: conservationCount,
    extinct: extinctCount,
  });

  // Smooth GSAP animated number transition whenever year or filters change
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(countRef.current, {
          seen: seenCount,
          conservation: conservationCount,
          extinct: extinctCount,
          duration: 0.48,
          ease: "power2.out",
          onUpdate: () => {
            setDisplayCounts({
              seen: Math.round(countRef.current.seen),
              conservation: Math.round(countRef.current.conservation),
              extinct: Math.round(countRef.current.extinct),
            });
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        countRef.current = {
          seen: seenCount,
          conservation: conservationCount,
          extinct: extinctCount,
        };
        setDisplayCounts(countRef.current);
      });
    },
    {
      scope: containerRef,
      dependencies: [seenCount, conservationCount, extinctCount],
    }
  );

  const metrics = [
    {
      label: "Seen / Recorded",
      value: String(displayCounts.seen),
      ringColor: "#16A34A",
    },
    {
      label: "Conservation Actions",
      value: String(displayCounts.conservation),
      ringColor: "#EAB308",
    },
    {
      label: "Regionally Extinct",
      value: String(displayCounts.extinct),
      ringColor: "#BE123C",
    },
  ];

  return (
    <aside
      ref={containerRef}
      data-birds-animate="metrics"
      aria-label={`Summary statistics for ${selectionLabel}`}
      className="hidden md:flex flex-col items-end text-right w-[224px] lg:w-[252px] space-y-6 select-none"
    >
      {metrics.map((metric) => (
        <div key={metric.label} className="w-full space-y-1.5">
          <p className="font-display text-[21px] font-semibold text-[#171A1C] leading-tight">
            {metric.label}
          </p>

          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-px flex-1 bg-black/22" />
            <span
              className="size-2.5 rounded-full border-2 bg-[#FCF9F4]"
              style={{ borderColor: metric.ringColor }}
            />
            <span className="h-px flex-1 bg-black/22" />
          </div>

          <p className="font-display text-[42px] lg:text-[46px] font-semibold leading-none tracking-[-0.01em] text-[#171A1C] tabular-nums">
            {metric.value}
          </p>
        </div>
      ))}

      <div className="pt-1.5 space-y-2 max-w-[260px]">
        <p className="text-sm font-semibold text-[#171A1C] leading-snug">
          {headline}
        </p>

        {/* When searching (especially in All mode), show the exact years matched */}
        {searchQuery && matchedYears.length > 0 && (
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#15803D]">
              Recorded Years ({matchedYears.length})
            </p>
            <div className="flex flex-wrap justify-end gap-1">
              {matchedYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => onSelectYear?.(yr)}
                  className="rounded-full bg-[#E9F5EE] px-2 py-0.5 font-display text-xs font-semibold text-[#14532D] hover:bg-[#DCF0E4] transition-colors tabular-nums"
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-[12.5px] font-medium text-[#3D454B] leading-snug">
          <strong className="font-semibold text-[#171A1C]">
            {NATIONAL_CHECKLIST_STATS.totalSpeciesRecorded} species
          </strong>{" "}
          recorded in Nepal ·{" "}
          <strong className="font-semibold text-[#BE123C]">
            {NATIONAL_CHECKLIST_STATS.regionallyExtinctCount} regionally extinct
          </strong>{" "}
          ({NATIONAL_CHECKLIST_STATS.checklistYear} checklist)
        </p>
      </div>
    </aside>
  );
}
