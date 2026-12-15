"use client";

import { useEffect } from "react";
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

export function DistributionMapInsert({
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

  // Compute tight camera-focus bounding box (4 L-brackets) around this bird's Nepal range
  const xs = projectedSites.map((s) => s.x);
  const ys = projectedSites.map((s) => s.y);
  const rawMinX = Math.min(...xs);
  const rawMaxX = Math.max(...xs);
  const rawMinY = Math.min(...ys);
  const rawMaxY = Math.max(...ys);

  const padX = Math.max(70, (rawMaxX - rawMinX) * 0.16);
  const padY = Math.max(60, (rawMaxY - rawMinY) * 0.22);

  const fx1 = Math.max(24, rawMinX - padX);
  const fx2 = Math.min(NEPAL_MAP_BOUNDS.viewBoxWidth - 24, rawMaxX + padX);
  const fy1 = Math.max(24, rawMinY - padY);
  const fy2 = Math.min(NEPAL_MAP_BOUNDS.viewBoxHeight - 24, rawMaxY + padY);
  const cornerLen = 34;

  const avgLat = (
    bird.sites.reduce((sum, s) => sum + s.lat, 0) / Math.max(1, bird.sites.length)
  ).toFixed(2);
  const avgLon = (
    bird.sites.reduce((sum, s) => sum + s.lon, 0) / Math.max(1, bird.sites.length)
  ).toFixed(2);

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
        "fixed inset-y-[74px] right-0 z-40 w-[min(92vw,370px)] lg:absolute lg:inset-y-0 lg:left-full lg:right-auto lg:w-[330px] xl:w-[355px] [perspective:1800px]",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <aside
        id="nepal-distribution-map-insert"
        aria-label={`Fold-out Nepal distribution map for ${bird.commonName}`}
        className={cn(
          "relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4F0E7] text-[#172128] border-y border-r border-[#172128]/25 px-5 pt-5 pb-4 shadow-[14px_20px_48px_rgba(0,0,0,0.42)] origin-left transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isOpen
            ? "opacity-100 [transform:rotateY(0deg)]"
            : "opacity-0 [transform:rotateY(-88deg)]"
        )}
      >
        {/* Paper crease fold shadow along the left hinge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/[0.15] via-black/[0.04] to-transparent"
        />

        {/* Secondary archival gatefold vertical crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-black/[0.07] to-transparent"
        />

        {/* Header */}
        <div className="relative z-10 flex items-start justify-between gap-3 border-b border-[#172128]/15 pb-2.5">
          <div>
            <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#8B5A2B]">
              Fold-Out Plate {String(bird.number).padStart(2, "0")}
            </p>
            <h3 className="mt-0.5 font-display text-[21px] font-semibold leading-tight text-[#152028]">
              Nepal Distribution
            </h3>
            <p className="font-display italic text-[12.5px] text-[#4A5863]">
              {bird.scientificName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Close distribution map insert"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#172128]/20 bg-[#FAF8F4] text-[#172128] transition-colors hover:bg-[#1A334A] hover:text-[#FAF8F4]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Official 77-District Nepal Map with Camera-Focus 4-L Corner Reticle */}
        <div className="relative z-10 my-2.5 border border-[#172128]/18 bg-[#EAE4D7]/80 p-2.5">
          <div className="mb-1 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.14em] text-[#4C5860]">
            <span>FOCUS {avgLat}°N {avgLon}°E</span>
            <span>{bird.residency}</span>
          </div>

          <svg
            viewBox={`0 0 ${NEPAL_MAP_BOUNDS.viewBoxWidth} ${NEPAL_MAP_BOUNDS.viewBoxHeight}`}
            role="img"
            aria-label={`Map of Nepal showing distribution range for ${bird.commonName}`}
            className="w-full h-auto"
          >
            {/* 77 Nepal Districts */}
            <g>
              {NEPAL_DISTRICTS.map((district) => (
                <path
                  key={district.id}
                  d={district.d}
                  fill="#DCD5C4"
                  stroke="#FAF8F4"
                  strokeWidth={0.9}
                />
              ))}
            </g>

            {/* River Systems */}
            <g fill="none" stroke="#6E8CA3" strokeWidth={1.4} strokeOpacity={0.55}>
              {NEPAL_RIVERS.map((river) => (
                <path key={river.id} d={buildRiverPath(river.points)} />
              ))}
            </g>

            {/* Soft Range Halos */}
            <g>
              {projectedSites.map((site) => (
                <circle
                  key={`halo-${site.name}`}
                  cx={site.x}
                  cy={site.y}
                  r={52}
                  fill="#C87D32"
                  fillOpacity={0.2}
                />
              ))}
            </g>

            {/* Documented Site Pins */}
            <g>
              {projectedSites.map((site) => (
                <g key={`pin-${site.name}`}>
                  <circle
                    cx={site.x}
                    cy={site.y}
                    r={12}
                    fill="#9E3B2B"
                    fillOpacity={0.24}
                  />
                  <circle
                    cx={site.x}
                    cy={site.y}
                    r={6.5}
                    fill="#9E3B2B"
                    stroke="#FAF8F4"
                    strokeWidth={2}
                  />
                </g>
              ))}
            </g>

            {/* CAMERA VIEWFINDER 4-L FOCUS FRAME around the species' active distribution zone */}
            <g
              fill="none"
              stroke="#1A334A"
              strokeWidth={5.5}
              strokeLinecap="square"
            >
              {/* Top-Left L */}
              <path d={`M ${fx1} ${fy1 + cornerLen} L ${fx1} ${fy1} L ${fx1 + cornerLen} ${fy1}`} />
              {/* Top-Right L */}
              <path d={`M ${fx2 - cornerLen} ${fy1} L ${fx2} ${fy1} L ${fx2} ${fy1 + cornerLen}`} />
              {/* Bottom-Left L */}
              <path d={`M ${fx1} ${fy2 - cornerLen} L ${fx1} ${fy2} L ${fx1 + cornerLen} ${fy2}`} />
              {/* Bottom-Right L */}
              <path d={`M ${fx2 - cornerLen} ${fy2} L ${fx2} ${fy2} L ${fx2} ${fy2 - cornerLen}`} />
            </g>

            {/* Subtle dashed inner sightline + center tick */}
            <rect
              x={fx1}
              y={fy1}
              width={fx2 - fx1}
              height={fy2 - fy1}
              fill="none"
              stroke="#1A334A"
              strokeWidth={1.2}
              strokeDasharray="6 6"
              strokeOpacity={0.45}
            />
          </svg>

          <div className="mt-1.5 flex items-center justify-between border-t border-[#172128]/10 pt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#4C5860]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#9E3B2B]" />
              Active Range ({bird.sites.length} Sites)
            </span>
            <span>77 Districts</span>
          </div>
        </div>

        {/* Elevation Band & Habitat Information */}
        <div className="relative z-10 space-y-2.5 flex-1 min-h-0 overflow-hidden">
          <div>
            <div className="flex items-baseline justify-between">
              <h4 className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#1A334A]">
                Elevation Band
              </h4>
              <span className="font-mono text-[9.5px] font-semibold text-[#8B5A2B]">
                {bird.elevationRange}
              </span>
            </div>
            <div className="mt-1 h-2 w-full bg-[#DDD6C6] relative overflow-hidden">
              <div
                className="absolute inset-y-0 bg-[#1E4733]"
                style={{
                  left: `${minPct}%`,
                  width: `${maxPct - minPct}%`,
                }}
              />
            </div>
            <div className="mt-0.5 flex justify-between font-mono text-[7.5px] uppercase tracking-[0.08em] text-[#55616A]">
              <span>75 m Terai</span>
              <span>2,000 m Hills</span>
              <span>4,500 m+ Himalaya</span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#1A334A]">
              Habitat Summary
            </h4>
            <p className="mt-0.5 font-sans text-[10.5px] leading-[1.45] text-[#26323B] line-clamp-3">
              {bird.habitatSummary}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#1A334A]">
              Documented Sites
            </h4>
            <ul className="mt-1 space-y-0.5">
              {bird.sites.slice(0, 4).map((site) => (
                <li
                  key={site.name}
                  className="flex items-baseline justify-between gap-2 font-mono text-[9px] text-[#22303A] border-b border-[#172128]/8 pb-0.5"
                >
                  <span className="truncate font-medium">{site.name}</span>
                  <span className="shrink-0 text-[8px] text-[#58656E]">
                    {site.province}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-2 pt-1.5 border-t border-[#172128]/12 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.14em] text-[#58656E]">
          <span>Cartographic Insert</span>
          <span>Esc to fold</span>
        </div>
      </aside>
    </div>
  );
}
