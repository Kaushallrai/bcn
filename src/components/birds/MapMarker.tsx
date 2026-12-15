"use client";

import type { BirdTimelineRecord, RecordCategory } from "@/types/birds";

export const CATEGORY_MARKER_COLORS: Record<
  RecordCategory,
  {
    fill: string;
    ring: string;
    dotColor: string;
    textClass: string;
  }
> = {
  seen: {
    fill: "#16A34A",
    ring: "rgba(22, 163, 74, 0.34)",
    dotColor: "#16A34A",
    textClass: "text-[#15803D]",
  },
  conservation: {
    fill: "#EAB308",
    ring: "rgba(234, 179, 8, 0.38)",
    dotColor: "#EAB308",
    textClass: "text-[#CA8A04]",
  },
  extinct: {
    fill: "#BE123C",
    ring: "rgba(190, 18, 60, 0.34)",
    dotColor: "#BE123C",
    textClass: "text-[#BE123C]",
  },
};

interface MapMarkerProps {
  record: BirdTimelineRecord;
  x: number;
  y: number;
  zoom: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (record: BirdTimelineRecord) => void;
  onHover: (record: BirdTimelineRecord | null) => void;
}

export function MapMarker({
  record,
  x,
  y,
  zoom,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: MapMarkerProps) {
  const palette = CATEGORY_MARKER_COLORS[record.category];
  const invScale = 1 / Math.pow(zoom, 0.55);
  const dotRadius = isSelected ? 6.2 : isHovered ? 5.6 : 4.6;

  return (
    <g
      data-map-marker
      transform={`translate(${x}, ${y}) scale(${invScale})`}
      role="button"
      tabIndex={0}
      aria-label={`${record.commonName}, ${record.location}, ${record.year}`}
      aria-pressed={isSelected}
      className="cursor-pointer outline-none"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(record);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onSelect(record);
        }
      }}
      onMouseEnter={() => onHover(record)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(record)}
      onBlur={() => onHover(null)}
    >
      {/* Generous touch & pointer hit zone */}
      <circle r={18} fill="transparent" />

      {/* Single-color soft pulsating halo (zero border) */}
      <circle
        r={isSelected ? 9.5 : 7.5}
        fill={palette.ring}
        className="animate-marker-pulse pointer-events-none"
      />

      {/* Single-color solid circle dot (zero border) */}
      <circle r={dotRadius} fill={palette.fill} />
    </g>
  );
}
