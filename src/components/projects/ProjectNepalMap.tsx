"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  NEPAL_DISTRICTS,
  NEPAL_MAP_BOUNDS,
  NEPAL_PROVINCES,
  projectLatLon,
  type NepalDistrictShape,
} from "@/data/nepalMapGeometry";
import {
  PROJECT_MARKER_COLORS,
  ProjectMapMarker,
} from "@/components/projects/ProjectMapMarker";
import { ProjectPopover } from "@/components/projects/ProjectPopover";
import { ProjectPreviewCard } from "@/components/projects/ProjectPreviewCard";
import type { ConservationProjectPin } from "@/types/projects";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

// Exact SVG bounds for full-canvas geo-aligned EPSG:4326 satellite imagery (covers x: -500..1500, y: -300..880)
const FULL_SAT_X = -500;
const FULL_SAT_Y = -300;
const FULL_SAT_W = 2000;
const FULL_SAT_H = 1180;

interface ProjectNepalMapProps {
  selectionLabel: string;
  projects: ConservationProjectPin[];
  allProjects: ConservationProjectPin[];
  selectedProject: ConservationProjectPin | null;
  onSelectProject: (project: ConservationProjectPin | null) => void;
  zoom: number;
}

interface PositionedProject {
  project: ConservationProjectPin;
  x: number;
  y: number;
}

function computeNonOverlappingPositions(
  projects: ConservationProjectPin[]
): PositionedProject[] {
  const placed: PositionedProject[] = [];
  const minDist = projects.length > 18 ? 18 : 26;

  for (const project of projects) {
    const base = projectLatLon(project.coordinates.lat, project.coordinates.lon);
    let x = base.x;
    let y = base.y;

    let attempts = 0;
    while (attempts < 14) {
      const collision = placed.find(
        (p) => Math.hypot(p.x - x, p.y - y) < minDist
      );
      if (!collision) break;
      attempts += 1;
      const angle = (attempts * 52 * Math.PI) / 180;
      const radius = 14 + Math.floor(attempts / 6) * 10;
      x = Math.round((base.x + Math.cos(angle) * radius) * 10) / 10;
      y = Math.round((base.y + Math.sin(angle) * radius) * 10) / 10;
    }

    placed.push({ project, x, y });
  }

  return placed;
}

const { viewBoxWidth: W, viewBoxHeight: H } = NEPAL_MAP_BOUNDS;

export function ProjectNepalMap({
  selectionLabel,
  projects,
  allProjects,
  selectedProject,
  onSelectProject,
  zoom,
}: ProjectNepalMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredProject, setHoveredProject] =
    useState<ConservationProjectPin | null>(null);
  const [hoveredDistrict, setHoveredDistrict] =
    useState<NepalDistrictShape | null>(null);

  // Stable camera: zoom-only (controlled exclusively by +/-/reset buttons), zero dragging/panning
  const [animatedZoom, setAnimatedZoom] = useState(zoom);
  const zoomRef = useRef(zoom);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (Math.abs(zoom - zoomRef.current) > 0.005) {
      tweenRef.current?.kill();
      const proxy = { zoom: zoomRef.current };
      tweenRef.current = gsap.to(proxy, {
        zoom,
        duration: 0.36,
        ease: "power3.out",
        onUpdate: () => {
          zoomRef.current = proxy.zoom;
          setAnimatedZoom(proxy.zoom);
        },
      });
    }
  }, [zoom]);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const positionedProjects = useMemo(
    () => computeNonOverlappingPositions(projects),
    [projects]
  );

  // Graceful initial map reveal
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-nepal-map-stage]", {
          opacity: 0,
          scale: 0.97,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: containerRef }
  );

  // Staggered marker transition when timeline or filters change
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-map-marker]",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.38,
            stagger: Math.min(0.04, 0.45 / Math.max(projects.length, 1)),
            ease: "power2.out",
          }
        );
      });
    },
    { scope: containerRef, dependencies: [selectionLabel, projects.length] }
  );

  const selectedPos = useMemo(
    () =>
      selectedProject
        ? positionedProjects.find(
            (p) => p.project.id === selectedProject.id
          ) ?? null
        : null,
    [positionedProjects, selectedProject]
  );

  const hoveredPos = useMemo(
    () =>
      hoveredProject
        ? positionedProjects.find((p) => p.project.id === hoveredProject.id) ??
          null
        : null,
    [positionedProjects, hoveredProject]
  );

  const vbW = W / animatedZoom;
  const vbH = H / animatedZoom;
  const vbX = W / 2 - vbW / 2;
  const vbY = H / 2 - vbH / 2;

  const popoverAnchor = selectedPos
    ? {
        xPct: ((selectedPos.x - vbX) / vbW) * 100,
        yPct: ((selectedPos.y - vbY) / vbH) * 100,
      }
    : null;

  const hoverAnchor =
    hoveredPos &&
    (!selectedProject || hoveredProject?.id !== selectedProject.id)
      ? {
          xPct: ((hoveredPos.x - vbX) / vbW) * 100,
          yPct: ((hoveredPos.y - vbY) / vbH) * 100,
        }
      : null;

  return (
    <div
      ref={containerRef}
      onClick={() => {
        if (selectedProject) onSelectProject(null);
      }}
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none pt-[120px] md:pl-[140px] md:pr-[230px] lg:pl-[160px] lg:pr-[270px]"
    >
      {/* Minimal Editorial District Readout anchored above right-hand stats (clear of zoom controls) */}
      <div
        aria-live="polite"
        className={cn(
          "pointer-events-none hidden md:flex flex-col items-end absolute right-6 lg:right-10 top-[21%] z-30 border-r-2 border-forest/65 pr-3 text-right transition-opacity duration-200 [text-shadow:0_1px_12px_rgba(245,242,235,0.95)]",
          hoveredDistrict ? "opacity-100" : "opacity-0"
        )}
      >
        {hoveredDistrict && (
          <>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[22px] font-semibold leading-none text-[#131A16]">
                {hoveredDistrict.name}
              </span>
              {hoveredDistrict.nepali && (
                <span className="font-nepali text-sm font-medium text-[#9A5828]">
                  {hoveredDistrict.nepali}
                </span>
              )}
            </div>
            <span className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#2F3833]">
              {hoveredDistrict.provinceName} Province
            </span>
          </>
        )}
      </div>

      {/* Main Horizontal Official 77-District Nepal Satellite Map */}
      <div
        data-nepal-map-stage
        className="relative z-10 w-full max-w-[1160px] aspect-[1000/580] max-h-[84vh]"
      >
        <svg
          viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
          role="img"
          aria-label={`Official 77-district satellite conservation map of Nepal for ${selectionLabel}`}
          className="h-full w-full overflow-visible"
        >
          <defs>
            {/* Inverse mask: white everywhere OUTSIDE Nepal, black INSIDE Nepal */}
            <mask id="nepal-outside-mask">
              <rect
                x={FULL_SAT_X}
                y={FULL_SAT_Y}
                width={FULL_SAT_W}
                height={FULL_SAT_H}
                fill="#FFFFFF"
              />
              {NEPAL_DISTRICTS.map((district) => (
                <path key={`mask-${district.id}`} d={district.d} fill="#000000" />
              ))}
            </mask>
          </defs>

          {/* Full Continuous Geo-Aligned Satellite Map (Exact EPSG:4326 Match, Edge-to-Edge) */}
          <g pointerEvents="none">
            <image
              href="/images/maps/nepal-satellite-full.jpg"
              x={FULL_SAT_X}
              y={FULL_SAT_Y}
              width={FULL_SAT_W}
              height={FULL_SAT_H}
              opacity={0.78}
              preserveAspectRatio="none"
            />

            {/* Soft warm-parchment veil over neighboring regions outside Nepal */}
            <rect
              x={FULL_SAT_X}
              y={FULL_SAT_Y}
              width={FULL_SAT_W}
              height={FULL_SAT_H}
              fill="#F5F2EB"
              fillOpacity={0.72}
              mask="url(#nepal-outside-mask)"
            />
          </g>

          {/* Interactive Official 77-District Boundary Cut Lines */}
          <g>
            {NEPAL_DISTRICTS.map((district) => {
              const isDistHovered = hoveredDistrict?.id === district.id;
              return (
                <path
                  key={district.id}
                  d={district.d}
                  fill={isDistHovered ? "#FAF8F3" : "transparent"}
                  fillOpacity={isDistHovered ? 0.22 : 0}
                  stroke="#FAF8F3"
                  strokeOpacity={isDistHovered ? 0.95 : 0.42}
                  strokeWidth={
                    (isDistHovered ? 1.3 : 0.6) / Math.sqrt(animatedZoom)
                  }
                  strokeLinejoin="round"
                  onMouseEnter={() => setHoveredDistrict(district)}
                  onMouseLeave={() => setHoveredDistrict(null)}
                  className="transition-all duration-150"
                />
              );
            })}
          </g>

          {/* Province Names (High-Contrast Editorial Halo over Satellite Terrain) */}
          <g pointerEvents="none" aria-hidden="true">
            {NEPAL_PROVINCES.map((province) => (
              <text
                key={`label-${province.code}`}
                x={province.labelX}
                y={province.labelY}
                textAnchor="middle"
                fill="#FAF8F3"
                fillOpacity={0.95}
                stroke="#0B1912"
                strokeOpacity={0.55}
                strokeWidth={2.6 / Math.pow(animatedZoom, 0.35)}
                paintOrder="stroke"
                fontSize={12.5 / Math.pow(animatedZoom, 0.35)}
                letterSpacing="0.08em"
                className="font-display italic font-medium"
              >
                {province.name}
              </text>
            ))}
          </g>

          {/* Pulsing Conservation Project Markers */}
          <g>
            {positionedProjects.map(({ project, x, y }) => (
              <ProjectMapMarker
                key={project.id}
                project={project}
                x={x}
                y={y}
                zoom={animatedZoom}
                isSelected={selectedProject?.id === project.id}
                isHovered={hoveredProject?.id === project.id}
                onSelect={(proj) =>
                  onSelectProject(
                    selectedProject?.id === proj.id ? null : proj
                  )
                }
                onHover={setHoveredProject}
              />
            ))}
          </g>
        </svg>

        {/* Minimal Frosted-Glass Hover Tooltip */}
        {hoveredProject && hoverAnchor && (
          <div
            aria-hidden="true"
            style={{
              left: `${Math.min(Math.max(hoverAnchor.xPct, 16), 84)}%`,
              top: `${Math.max(hoverAnchor.yPct - 3.5, 8)}%`,
            }}
            className="pointer-events-none hidden md:block absolute z-30 -translate-x-1/2 -translate-y-full pb-2.5"
          >
            <div
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.58) 0%, rgba(210, 226, 230, 0.48) 100%)",
                WebkitBackdropFilter: "blur(16px) saturate(180%)",
                backdropFilter: "blur(16px) saturate(180%)",
                boxShadow:
                  "0 14px 36px rgba(15, 28, 34, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 0 0 1px rgba(255, 255, 255, 0.65)",
              }}
              className="-skew-x-12 px-5 py-2"
            >
              <div className="skew-x-12 flex flex-col items-center gap-0.5 whitespace-nowrap text-center">
                <div className="flex items-center gap-1.5">
                  <span
                    className="size-2 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        PROJECT_MARKER_COLORS[hoveredProject.category].dotColor,
                    }}
                  />
                  <span className="font-display text-[18px] font-semibold text-[#171A1C] leading-none">
                    {hoveredProject.title}
                  </span>
                </div>
                <span className="text-[11.5px] font-medium text-[#2A3136] leading-tight">
                  {hoveredProject.targetBirds.slice(0, 2).join(", ")}
                  {hoveredProject.targetBirds.length > 2
                    ? ` +${hoveredProject.targetBirds.length - 2}`
                    : ""}{" "}
                  · {hoveredProject.year}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Minimal Conservation Work Popover Card (Morphs into Modal) */}
        {selectedProject && popoverAnchor && (
          <ProjectPopover
            project={selectedProject}
            allProjects={allProjects}
            anchorPercentX={popoverAnchor.xPct}
            anchorPercentY={popoverAnchor.yPct}
            onClose={() => onSelectProject(null)}
            onSwitchProject={(next) => onSelectProject(next)}
          />
        )}
      </div>

      {/* Empty filter state */}
      {projects.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6">
          <div className="border border-black/10 bg-white/95 px-6 py-4 text-center shadow-lg max-w-sm">
            <p className="font-display text-2xl font-semibold text-[#171A1C]">
              No matching projects
            </p>
            <p className="mt-1 text-xs text-[#4A5359]">
              Try selecting All on the timeline or clearing your filter.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Selected Project Card (Morphs into Modal) */}
      {selectedProject && (
        <div className="md:hidden fixed inset-x-4 bottom-6 z-40 flex justify-center">
          <ProjectPreviewCard
            project={selectedProject}
            allProjects={allProjects}
            isLocked
            onClose={() => onSelectProject(null)}
            onSwitchProject={(next) => onSelectProject(next)}
          />
        </div>
      )}
    </div>
  );
}
