"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  CATEGORY_MARKER_COLORS,
  MapMarker,
} from "@/components/birds/MapMarker";
import { BirdPopover } from "@/components/birds/BirdPopover";
import { BirdPreviewCard } from "@/components/birds/BirdPreviewCard";
import {
  RECORD_CATEGORIES,
  type BirdTimelineRecord,
} from "@/types/birds";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

// Subtle warm sunlit provincial relief tints (bright sandstone-ivory palette)
const PROVINCE_FILLS: Record<string, string> = {
  NP01: "#F9F5EC",
  NP02: "#F4EFE3",
  NP03: "#FBF8F2",
  NP04: "#F6F1E6",
  NP05: "#F9F4EA",
  NP06: "#F5F0E4",
  NP07: "#FAF6EE",
};

interface NepalMapProps {
  selectionLabel: string;
  records: BirdTimelineRecord[];
  selectedRecord: BirdTimelineRecord | null;
  onSelectRecord: (record: BirdTimelineRecord | null) => void;
  zoom: number;
  minZoom: number;
  maxZoom: number;
  onZoomChange: (nextZoom: number) => void;
  resetCounter: number;
}

interface PositionedRecord {
  record: BirdTimelineRecord;
  x: number;
  y: number;
}

function computeNonOverlappingPositions(
  records: BirdTimelineRecord[]
): PositionedRecord[] {
  const placed: PositionedRecord[] = [];
  const minDist = records.length > 20 ? 16 : 24;

  for (const record of records) {
    const base = projectLatLon(record.coordinates.lat, record.coordinates.lon);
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
      const radius = 12 + Math.floor(attempts / 6) * 10;
      x = Math.round((base.x + Math.cos(angle) * radius) * 10) / 10;
      y = Math.round((base.y + Math.sin(angle) * radius) * 10) / 10;
    }

    placed.push({ record, x, y });
  }

  return placed;
}

const { viewBoxWidth: W, viewBoxHeight: H } = NEPAL_MAP_BOUNDS;

function clampPan(panX: number, panY: number, zoom: number) {
  const maxPanX = (W * (zoom - 1)) / (2 * zoom) + W * 0.22;
  const maxPanY = (H * (zoom - 1)) / (2 * zoom) + H * 0.22;
  return {
    x: Math.max(-maxPanX, Math.min(maxPanX, panX)),
    y: Math.max(-maxPanY, Math.min(maxPanY, panY)),
  };
}

export function NepalMap({
  selectionLabel,
  records,
  selectedRecord,
  onSelectRecord,
  zoom,
  minZoom,
  maxZoom,
  onZoomChange,
  resetCounter,
}: NepalMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgWrapperRef = useRef<HTMLDivElement>(null);

  const [hoveredRecord, setHoveredRecord] = useState<BirdTimelineRecord | null>(
    null
  );
  const [hoveredDistrict, setHoveredDistrict] =
    useState<NepalDistrictShape | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [camera, setCamera] = useState({ zoom, panX: 0, panY: 0 });
  const cameraRef = useRef({ zoom, panX: 0, panY: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startClientX: 0,
    startClientY: 0,
    startPanX: 0,
    startPanY: 0,
    moved: false,
  });

  const animateCameraTo = useCallback(
    (
      target: { zoom?: number; panX?: number; panY?: number },
      duration = 0.42
    ) => {
      tweenRef.current?.kill();
      const nextZoom = target.zoom ?? cameraRef.current.zoom;
      const clamped = clampPan(
        target.panX ?? cameraRef.current.panX,
        target.panY ?? cameraRef.current.panY,
        nextZoom
      );

      const proxy = { ...cameraRef.current };
      tweenRef.current = gsap.to(proxy, {
        zoom: nextZoom,
        panX: clamped.x,
        panY: clamped.y,
        duration,
        ease: "power3.out",
        onUpdate: () => {
          cameraRef.current = {
            zoom: proxy.zoom,
            panX: proxy.panX,
            panY: proxy.panY,
          };
          setCamera({ ...cameraRef.current });
        },
      });
    },
    []
  );

  useEffect(() => {
    if (Math.abs(zoom - cameraRef.current.zoom) > 0.005) {
      animateCameraTo({ zoom }, 0.36);
    }
  }, [zoom, animateCameraTo]);

  const prevResetRef = useRef(resetCounter);
  useEffect(() => {
    if (resetCounter !== prevResetRef.current) {
      prevResetRef.current = resetCounter;
      animateCameraTo({ zoom: minZoom, panX: 0, panY: 0 }, 0.48);
    }
  }, [resetCounter, minZoom, animateCameraTo]);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const positionedRecords = useMemo(
    () => computeNonOverlappingPositions(records),
    [records]
  );

  // Initial graceful map reveal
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

  // Staggered marker transition on year or filter change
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
            stagger: Math.min(0.035, 0.45 / Math.max(records.length, 1)),
            ease: "power2.out",
          }
        );
      });
    },
    { scope: containerRef, dependencies: [selectionLabel, records.length] }
  );

  const selectedPos = useMemo(
    () =>
      selectedRecord
        ? positionedRecords.find((p) => p.record.id === selectedRecord.id) ??
          null
        : null,
    [positionedRecords, selectedRecord]
  );

  const hoveredPos = useMemo(
    () =>
      hoveredRecord
        ? positionedRecords.find((p) => p.record.id === hoveredRecord.id) ??
          null
        : null,
    [positionedRecords, hoveredRecord]
  );

  // Only smoothly nudge the map if the horizontal popover would clip outside the viewport
  useEffect(() => {
    if (!selectedPos || !svgWrapperRef.current) return;

    const rect = svgWrapperRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const { zoom: z, panX, panY } = cameraRef.current;
    const vbW = W / z;
    const vbH = H / z;
    const vbX = W / 2 - vbW / 2 + panX;
    const vbY = H / 2 - vbH / 2 + panY;

    const px = rect.left + ((selectedPos.x - vbX) / vbW) * rect.width;
    const py = rect.top + ((selectedPos.y - vbY) / vbH) * rect.height;

    const anchorPctX = ((selectedPos.x - vbX) / vbW) * 100;
    const anchorPctY = ((selectedPos.y - vbY) / vbH) * 100;
    const openLeft = anchorPctX > 52;
    const openAbove = anchorPctY > 72;

    const popW = 460;
    const popH = 198;
    const offset = 20;

    const popLeft = openLeft ? px - offset - popW : px + offset;
    const popRight = popLeft + popW;
    const popTop = openAbove ? py - popH * 0.85 : py - popH * 0.5;
    const popBottom = popTop + popH;

    const minX = window.innerWidth >= 768 ? 170 : 16;
    const maxX = window.innerWidth - 24;
    const minY = 128;
    const maxY = window.innerHeight - 84;

    let shiftScreenX = 0;
    let shiftScreenY = 0;

    if (popLeft < minX) shiftScreenX = minX - popLeft;
    else if (popRight > maxX) shiftScreenX = maxX - popRight;

    if (popTop < minY) shiftScreenY = minY - popTop;
    else if (popBottom > maxY) shiftScreenY = maxY - popBottom;

    if (Math.abs(shiftScreenX) > 6 || Math.abs(shiftScreenY) > 6) {
      const unitsPerPxX = vbW / rect.width;
      const unitsPerPxY = vbH / rect.height;
      animateCameraTo(
        {
          panX: panX - shiftScreenX * unitsPerPxX,
          panY: panY - shiftScreenY * unitsPerPxY,
        },
        0.5
      );
    }
  }, [selectedPos, animateCameraTo]);

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      tweenRef.current?.kill();

      const { zoom: curZoom, panX: curPanX, panY: curPanY } = cameraRef.current;
      const factor = Math.exp(-e.deltaY * 0.0018);
      const nextZoom = Math.max(
        minZoom,
        Math.min(maxZoom, Math.round(curZoom * factor * 100) / 100)
      );

      if (Math.abs(nextZoom - curZoom) < 0.001) return;

      let nextPanX = curPanX;
      let nextPanY = curPanY;

      if (svgWrapperRef.current) {
        const rect = svgWrapperRef.current.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const oldVbW = W / curZoom;
        const oldVbH = H / curZoom;
        const newVbW = W / nextZoom;
        const newVbH = H / nextZoom;
        nextPanX = curPanX + relX * (oldVbW - newVbW);
        nextPanY = curPanY + relY * (oldVbH - newVbH);
      }

      const clamped = clampPan(nextPanX, nextPanY, nextZoom);
      cameraRef.current = { zoom: nextZoom, panX: clamped.x, panY: clamped.y };
      setCamera({ ...cameraRef.current });
      onZoomChange(nextZoom);
    },
    [minZoom, maxZoom, onZoomChange]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const target = e.target as Element | null;
    if (target?.closest("[data-map-marker], [role='dialog'], a, button")) {
      return;
    }

    tweenRef.current?.kill();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: cameraRef.current.panX,
      startPanY: cameraRef.current.panY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !svgWrapperRef.current) return;

    const dxPx = e.clientX - dragRef.current.startClientX;
    const dyPx = e.clientY - dragRef.current.startClientY;

    if (!dragRef.current.moved && Math.hypot(dxPx, dyPx) > 4) {
      dragRef.current.moved = true;
      setIsDragging(true);
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }

    if (!dragRef.current.moved) return;

    const rect = svgWrapperRef.current.getBoundingClientRect();
    const curZoom = cameraRef.current.zoom;
    const unitsPerPxX = W / curZoom / rect.width;
    const unitsPerPxY = H / curZoom / rect.height;

    const clamped = clampPan(
      dragRef.current.startPanX - dxPx * unitsPerPxX,
      dragRef.current.startPanY - dyPx * unitsPerPxY,
      curZoom
    );

    cameraRef.current = { zoom: curZoom, panX: clamped.x, panY: clamped.y };
    setCamera({ ...cameraRef.current });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const wasDragging = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!wasDragging) {
      const target = e.target as Element | null;
      if (!target?.closest("[data-map-marker], [role='dialog']")) {
        onSelectRecord(null);
      }
    }
  };

  const vbW = W / camera.zoom;
  const vbH = H / camera.zoom;
  const vbX = W / 2 - vbW / 2 + camera.panX;
  const vbY = H / 2 - vbH / 2 + camera.panY;

  const popoverAnchor = selectedPos
    ? {
        xPct: ((selectedPos.x - vbX) / vbW) * 100,
        yPct: ((selectedPos.y - vbY) / vbH) * 100,
      }
    : null;

  const hoverAnchor =
    hoveredPos &&
    !isDragging &&
    (!selectedRecord || hoveredRecord?.id !== selectedRecord.id)
      ? {
          xPct: ((hoveredPos.x - vbX) / vbW) * 100,
          yPct: ((hoveredPos.y - vbY) / vbH) * 100,
        }
      : null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none touch-none md:pl-[150px] md:pr-[240px] lg:pl-[170px] lg:pr-[280px]",
        isDragging ? "cursor-grabbing" : "cursor-grab"
      )}
    >
      {/* Whisper-quiet borderless district caption anchored cleanly at bottom-right */}
      <div
        aria-live="polite"
        className={cn(
          "pointer-events-none hidden md:flex fixed right-6 lg:right-10 bottom-6 z-20 items-baseline gap-2.5 transition-opacity duration-200",
          hoveredDistrict && !isDragging ? "opacity-100" : "opacity-0"
        )}
      >
        {hoveredDistrict && (
          <>
            <span className="font-display text-xl font-semibold text-[#171A1C]">
              {hoveredDistrict.name}
            </span>
            {hoveredDistrict.nepali && (
              <span className="font-nepali text-sm font-medium text-[#B45309]">
                {hoveredDistrict.nepali}
              </span>
            )}
            <span className="text-[13px] font-medium text-[#3D454B]">
              · {hoveredDistrict.provinceName}
            </span>
          </>
        )}
      </div>

      {/* Main Horizontal Official 77-District Nepal Map (MOFAGA 2020 Borders) */}
      <div
        ref={svgWrapperRef}
        data-nepal-map-stage
        className="relative z-10 w-full max-w-[1040px] aspect-[1000/580] max-h-[76vh] px-4 sm:px-6"
      >
        <svg
          viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
          role="img"
          aria-label={`Official 77-district map of Nepal for ${selectionLabel}`}
          className="h-full w-full overflow-visible"
        >
          <defs>
            <filter
              id="nepal-daylight-shadow"
              x="-8%"
              y="-8%"
              width="116%"
              height="116%"
            >
              <feDropShadow
                dx="0"
                dy="14"
                stdDeviation="18"
                floodColor="#2E3840"
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          {/* 77 Official Districts with subtle provincial tinting & hairline borders */}
          <g filter="url(#nepal-daylight-shadow)">
            {NEPAL_DISTRICTS.map((district) => {
              const isDistHovered = hoveredDistrict?.id === district.id;
              return (
                <path
                  key={district.id}
                  d={district.d}
                  fill={
                    isDistHovered
                      ? "#EFE6D5"
                      : (PROVINCE_FILLS[district.provinceCode] ?? "#FAF6EE")
                  }
                  stroke={isDistHovered ? "#9A8F7D" : "#D5CCBD"}
                  strokeWidth={(isDistHovered ? 1.15 : 0.65) / Math.sqrt(camera.zoom)}
                  strokeLinejoin="round"
                  onMouseEnter={() => setHoveredDistrict(district)}
                  onMouseLeave={() => setHoveredDistrict(null)}
                  className="transition-colors duration-150"
                />
              );
            })}
          </g>

          {/* Crisp Province Names */}
          <g pointerEvents="none" aria-hidden="true">
            {NEPAL_PROVINCES.map((province) => (
              <text
                key={`label-${province.code}`}
                x={province.labelX}
                y={province.labelY}
                textAnchor="middle"
                fill="#2A3136"
                fillOpacity={0.9}
                fontSize={13 / Math.pow(camera.zoom, 0.35)}
                letterSpacing="0.06em"
                className="font-display italic font-medium"
              >
                {province.name}
              </text>
            ))}
          </g>

          {/* Single-Color Borderless Pulsing Bird Markers */}
          <g>
            {positionedRecords.map(({ record, x, y }) => (
              <MapMarker
                key={record.id}
                record={record}
                x={x}
                y={y}
                zoom={camera.zoom}
                isSelected={selectedRecord?.id === record.id}
                isHovered={hoveredRecord?.id === record.id}
                onSelect={(rec) =>
                  onSelectRecord(selectedRecord?.id === rec.id ? null : rec)
                }
                onHover={setHoveredRecord}
              />
            ))}
          </g>
        </svg>

        {/* Frosted-glass rhombus pin hover popup */}
        {hoveredRecord && hoverAnchor && (
          <div
            aria-hidden="true"
            style={{
              left: `${Math.min(Math.max(hoverAnchor.xPct, 14), 86)}%`,
              top: `${Math.max(hoverAnchor.yPct - 3.5, 8)}%`,
            }}
            className="pointer-events-none hidden md:block absolute z-30 -translate-x-1/2 -translate-y-full pb-2.5"
          >
            <div
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.52) 0%, rgba(210, 226, 230, 0.44) 100%)",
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
                        CATEGORY_MARKER_COLORS[hoveredRecord.category].dotColor,
                    }}
                  />
                  <span className="font-display text-[19px] font-semibold text-[#171A1C] leading-none">
                    {hoveredRecord.commonName}
                  </span>
                </div>
                <span className="text-[12px] font-semibold text-[#2A3136] leading-tight">
                  {RECORD_CATEGORIES[hoveredRecord.category].shortLabel} ·{" "}
                  {hoveredRecord.year} ·{" "}
                  {hoveredRecord.location.split(",")[0]}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Horizontal Architectural Rectangle Bird Popover */}
        {selectedRecord && popoverAnchor && (
          <BirdPopover
            record={selectedRecord}
            anchorPercentX={popoverAnchor.xPct}
            anchorPercentY={popoverAnchor.yPct}
            onClose={() => onSelectRecord(null)}
          />
        )}
      </div>

      {/* Empty filter state */}
      {records.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6">
          <div className="border border-black/10 bg-white/95 px-6 py-4 text-center shadow-lg max-w-sm">
            <p className="font-display text-2xl font-semibold text-[#171A1C]">
              No matching records
            </p>
            <p className="mt-1 text-xs text-[#4A5359]">
              Try selecting another year on the left or clearing your filter.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Selected Bird Card */}
      {selectedRecord && (
        <div className="md:hidden fixed inset-x-4 bottom-20 z-40 flex justify-center">
          <BirdPreviewCard
            record={selectedRecord}
            isLocked
            onClose={() => onSelectRecord(null)}
          />
        </div>
      )}
    </div>
  );
}
