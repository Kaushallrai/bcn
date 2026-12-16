"use client";

import { memo, useEffect } from "react";
import { X } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import {
  buildRiverPath,
  NEPAL_DISTRICTS,
  NEPAL_MAP_BOUNDS,
  NEPAL_RIVERS,
  projectLatLon,
} from "@/data/nepalMapGeometry";
import { cn } from "@/lib/utils";

interface DistributionMapInsertProps {
  bird: BirdBookEntry;
  isOpen: boolean;
  onClose: () => void;
}

const ELEVATION_MAX_SCALE = 6000;

const StaticNepalBaseMap = memo(function StaticNepalBaseMap() {
  return (
    <>
      <g>
        {NEPAL_DISTRICTS.map((district) => (
          <path
            key={district.id}
            d={district.d}
            fill="#DDD6C7"
            stroke="#F5F2EB"
            strokeWidth={0.9}
          />
        ))}
      </g>
      <g fill="none" stroke="#899EA8" strokeWidth={1.1} strokeOpacity={0.45}>
        {NEPAL_RIVERS.map((river) => (
          <path key={river.id} d={buildRiverPath(river.points)} />
        ))}
      </g>
    </>
  );
});

function DistributionMapInsertInner({
  bird,
  isOpen,
  onClose,
}: DistributionMapInsertProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const projectedSites = bird.sites.map((site) => ({
    ...site,
    ...projectLatLon(site.lat, site.lon),
  }));

  const minPct = Math.max(
    0,
    Math.min(100, (bird.minElevationM / ELEVATION_MAX_SCALE) * 100)
  );
  const maxPct = Math.max(
    minPct + 6,
    Math.min(100, (bird.maxElevationM / ELEVATION_MAX_SCALE) * 100)
  );

  return (
    <div
      aria-hidden={!isOpen}
      className={cn(
        "fixed inset-y-[74px] right-0 z-50 w-[min(92vw,340px)] lg:absolute lg:inset-y-0 lg:left-[calc(100%-1px)] lg:right-auto lg:w-[292px] xl:w-[306px] [perspective:2200px]",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      {/* Seamless Edge-On Paper Gatefold: hinges cleanly from -90deg (0px edge-on) to 0deg (flat) */}
      <aside
        id="nepal-distribution-map-insert"
        aria-label={`Nepal distribution plate for ${bird.commonName}`}
        className={cn(
          "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[4px] bg-paper text-ink border-y border-r border-ink/12 px-6 pt-6 pb-5 origin-left will-change-transform [backface-visibility:hidden] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen
            ? "shadow-[14px_18px_36px_-8px_rgba(19,26,22,0.22)] [transform:rotateY(0deg)]"
            : "shadow-none [transform:rotateY(-90deg)]"
        )}
      >
        {/* Soft continuous paper fold crease blending seamlessly with the right page edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-9"
          style={{
            background:
              "linear-gradient(90deg, rgba(19,26,22,0.16) 0%, rgba(19,26,22,0.06) 28%, rgba(19,26,22,0) 100%)",
          }}
        />

        {/* Quiet Editorial Header */}
        <div className="relative z-10 flex items-start justify-between gap-3 border-b border-ink/10 pb-3">
          <div>
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-mist">
              Distribution Plate
            </p>
            <h3 className="mt-0.5 font-display text-[22px] font-normal leading-tight text-ink">
              {bird.commonName}
            </h3>
            <p className="font-display italic text-[13px] text-mist">
              {bird.scientificName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Close distribution map"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/18 bg-paper text-ink transition-colors hover:border-canopy hover:bg-canopy hover:text-paper"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Clean Minimal Nepal Silhouette Map */}
        <div className="relative z-10 my-4 py-2">
          <svg
            viewBox={`0 0 ${NEPAL_MAP_BOUNDS.viewBoxWidth} ${NEPAL_MAP_BOUNDS.viewBoxHeight}`}
            role="img"
            aria-label={`Map of Nepal showing range for ${bird.commonName}`}
            className="w-full h-auto"
          >
            <StaticNepalBaseMap />

            <g>
              {projectedSites.map((site) => (
                <g key={`plate-${site.name}`}>
                  <circle
                    cx={site.x}
                    cy={site.y}
                    r={54}
                    fill="#C87D32"
                    fillOpacity={0.22}
                  />
                  <circle
                    cx={site.x}
                    cy={site.y}
                    r={9}
                    fill="#2E6B4E"
                    stroke="#FAF8F3"
                    strokeWidth={2.5}
                  />
                </g>
              ))}
            </g>
          </svg>

          <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.12em] text-mist">
            <span>{bird.residency}</span>
            <span>{bird.elevationRange.replace(" to ", "–")}</span>
          </div>
        </div>

        {/* Elevation Band & Documented Localities */}
        <div className="relative z-10 flex-1 min-h-0 space-y-5 overflow-hidden">
          <div>
            <div className="h-[3px] w-full bg-ink/10 relative overflow-hidden rounded-full">
              <div
                className="absolute inset-y-0 bg-forest rounded-full"
                style={{
                  left: `${minPct}%`,
                  width: `${maxPct - minPct}%`,
                }}
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[8px] text-mist">
              <span>Terai</span>
              <span>Mid-Hills</span>
              <span>High Himalaya</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-mist mb-2">
              Recorded Localities
            </p>
            <ul className="space-y-1.5">
              {bird.sites.slice(0, 5).map((site) => (
                <li
                  key={site.name}
                  className="flex items-baseline justify-between gap-3 border-b border-ink/8 pb-1.5 font-sans text-[11.5px] text-ink"
                >
                  <span className="truncate">{site.name}</span>
                  <span className="shrink-0 font-mono text-[9px] text-mist">
                    {site.province}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="relative z-10 mt-3 pt-2 border-t border-ink/10 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.14em] text-mist">
          <span>Nepal Range</span>
          <span>Esc to close</span>
        </div>
      </aside>
    </div>
  );
}

export const DistributionMapInsert = memo(DistributionMapInsertInner);
