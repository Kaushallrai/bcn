"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface ProjectSummaryMetricsProps {
  selectionLabel: string;
  headline: string;
  searchQuery?: string;
  matchedYears?: number[];
  onSelectYear?: (year: number) => void;
  programmeCount: number;
  speciesRecoveryCount: number;
  milestoneCount: number;
}

export function ProjectSummaryMetrics({
  selectionLabel,
  headline,
  searchQuery,
  matchedYears = [],
  onSelectYear,
  programmeCount,
  speciesRecoveryCount,
  milestoneCount,
}: ProjectSummaryMetricsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [displayCounts, setDisplayCounts] = useState({
    programme: programmeCount,
    speciesRecovery: speciesRecoveryCount,
    milestone: milestoneCount,
  });
  const countRef = useRef({
    programme: programmeCount,
    speciesRecovery: speciesRecoveryCount,
    milestone: milestoneCount,
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(countRef.current, {
          programme: programmeCount,
          speciesRecovery: speciesRecoveryCount,
          milestone: milestoneCount,
          duration: 0.45,
          ease: "power2.out",
          onUpdate: () => {
            setDisplayCounts({
              programme: Math.round(countRef.current.programme),
              speciesRecovery: Math.round(countRef.current.speciesRecovery),
              milestone: Math.round(countRef.current.milestone),
            });
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        countRef.current = {
          programme: programmeCount,
          speciesRecovery: speciesRecoveryCount,
          milestone: milestoneCount,
        };
        setDisplayCounts(countRef.current);
      });
    },
    {
      scope: containerRef,
      dependencies: [programmeCount, speciesRecoveryCount, milestoneCount],
    }
  );

  const metrics = [
    {
      label: "Active Programmes",
      value: String(displayCounts.programme),
      ringColor: "#16A34A",
    },
    {
      label: "Species Recovery",
      value: String(displayCounts.speciesRecovery),
      ringColor: "#D97706",
    },
    {
      label: "Research & Checklists",
      value: String(displayCounts.milestone),
      ringColor: "#C26D3A",
    },
  ];

  return (
    <aside
      ref={containerRef}
      data-projects-animate="metrics"
      aria-label={`Conservation work summary for ${selectionLabel}`}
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

      <div className="w-full pt-2 space-y-2 border-t border-black/10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A646B]">
          {selectionLabel}
        </p>
        <p className="text-xs leading-relaxed text-[#2A3136]">{headline}</p>

        {searchQuery && matchedYears.length > 0 && onSelectYear && (
          <div className="flex flex-wrap justify-end gap-1 pt-1">
            {matchedYears.slice(0, 5).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => onSelectYear(yr)}
                className="rounded-full border border-black/10 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-[#171A1C] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
              >
                {yr}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
