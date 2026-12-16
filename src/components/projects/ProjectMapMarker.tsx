"use client";

import type {
  ConservationProjectPin,
  ProjectCategory,
} from "@/types/projects";

export const PROJECT_MARKER_COLORS: Record<
  ProjectCategory,
  {
    fill: string;
    ring: string;
    dotColor: string;
    textClass: string;
  }
> = {
  programme: {
    fill: "#16A34A",
    ring: "rgba(22, 163, 74, 0.34)",
    dotColor: "#16A34A",
    textClass: "text-forest",
  },
  "species-recovery": {
    fill: "#D97706",
    ring: "rgba(217, 119, 6, 0.36)",
    dotColor: "#D97706",
    textClass: "text-[#B45309]",
  },
  milestone: {
    fill: "#C26D3A",
    ring: "rgba(194, 109, 58, 0.36)",
    dotColor: "#C26D3A",
    textClass: "text-[#9A4E24]",
  },
};

interface ProjectMapMarkerProps {
  project: ConservationProjectPin;
  x: number;
  y: number;
  zoom: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (project: ConservationProjectPin) => void;
  onHover: (project: ConservationProjectPin | null) => void;
}

export function ProjectMapMarker({
  project,
  x,
  y,
  zoom,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: ProjectMapMarkerProps) {
  const palette = PROJECT_MARKER_COLORS[project.category];
  const invScale = 1 / Math.pow(zoom, 0.55);
  const dotRadius = isSelected ? 6.4 : isHovered ? 5.8 : 4.8;

  return (
    <g
      data-map-marker
      transform={`translate(${x}, ${y}) scale(${invScale})`}
      role="button"
      tabIndex={0}
      aria-label={`${project.title}, ${project.location}, ${project.year}`}
      aria-pressed={isSelected}
      className="cursor-pointer outline-none"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(project);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onSelect(project);
        }
      }}
      onMouseEnter={() => onHover(project)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(project)}
      onBlur={() => onHover(null)}
    >
      {/* Generous touch & pointer hit zone */}
      <circle r={18} fill="transparent" />

      {/* Smooth continuous pulsating halo */}
      <circle
        r={isSelected ? 9.5 : 7.5}
        fill={palette.ring}
        className="animate-marker-pulse pointer-events-none"
      />

      {/* Subtle dark contrast ring behind pin */}
      <circle
        r={dotRadius + 1.8}
        fill="rgba(11, 25, 18, 0.38)"
        className="pointer-events-none"
      />

      {/* Solid circle dot with crisp ivory border */}
      <circle
        r={dotRadius}
        fill={palette.fill}
        stroke="#FAF8F3"
        strokeWidth={isSelected ? 2.2 : 1.7}
      />
    </g>
  );
}
