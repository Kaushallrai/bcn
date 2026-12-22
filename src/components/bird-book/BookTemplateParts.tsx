"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import {
  cleanMetric,
  getReadyCutout,
  STATUS_META,
  type CutoutSlotRole,
} from "@/components/bird-book/bookTemplates";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- *
 * CutoutSlot: Renders a real transparent PNG when registered, or a clean
 * archival blueprint frame showing the exact pose & safe cutout box to fill.
 * -------------------------------------------------------------------------- */
export type SilhouettePose =
  | "standing"
  | "soaring"
  | "perched"
  | "facing-left"
  | "nest";

interface CutoutSlotProps {
  birdSlug: string;
  birdName: string;
  role: CutoutSlotRole;
  pose: SilhouettePose;
  slotLabel: string;
  ratioHint?: string;
  sizes: string;
  priority?: boolean;
  onOchre?: boolean;
  compact?: boolean;
  mirrored?: boolean;
  decorative?: boolean;
  className?: string;
}

function SilhouetteWatermark({
  pose,
  onOchre,
  compact,
}: {
  pose: SilhouettePose;
  onOchre?: boolean;
  compact?: boolean;
}) {
  const stroke = onOchre ? "rgba(23,26,23,0.34)" : "rgba(23,26,23,0.18)";
  const fill = onOchre ? "rgba(23,26,23,0.11)" : "rgba(23,26,23,0.06)";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 90"
      className={cn(
        "pointer-events-none select-none",
        compact ? "h-8 w-10" : "h-16 w-20 xl:h-20 xl:w-24",
        pose === "facing-left" && "-scale-x-100"
      )}
    >
      {pose === "soaring" ? (
        <path
          d="M8 48 C28 30, 44 26, 58 34 C66 28, 76 28, 84 34 C96 22, 108 18, 114 20 C108 32, 98 42, 86 48 C90 54, 96 60, 102 64 C88 64, 76 58, 66 52 C58 58, 48 68, 38 74 C38 64, 42 54, 48 48 C34 46, 20 48, 8 48 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.2"
        />
      ) : pose === "nest" ? (
        <g>
          <path
            d="M22 54 C26 70, 44 76, 60 76 C76 76, 94 70, 98 54 C84 60, 36 60, 22 54 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <ellipse
            cx="50"
            cy="52"
            rx="8"
            ry="6"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.1"
          />
          <ellipse
            cx="68"
            cy="51"
            rx="8"
            ry="6"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.1"
          />
        </g>
      ) : (
        <path
          d="M16 68 L38 52 C42 36, 54 22, 68 20 C75 16, 82 15, 88 18 L99 20 L90 25 C92 37, 84 52, 68 61 L70 74 L80 77 L54 77 L60 72 L60 63 C46 65, 32 67, 16 68 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.2"
        />
      )}
    </svg>
  );
}

export function CutoutSlot({
  birdSlug,
  birdName,
  role,
  pose,
  slotLabel,
  ratioHint,
  sizes,
  priority = false,
  onOchre = false,
  compact = false,
  mirrored = false,
  decorative = false,
  className,
}: CutoutSlotProps) {
  const readySrc = getReadyCutout(birdSlug, role);

  if (readySrc) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden", className)}>
        <Image
          src={readySrc}
          alt={decorative ? "" : `${birdName} ${slotLabel.toLowerCase()}`}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-contain select-none",
            mirrored && "-scale-x-100",
            onOchre
              ? "drop-shadow-[0_10px_14px_rgba(30,22,8,0.2)]"
              : "drop-shadow-[0_12px_16px_rgba(24,20,14,0.14)]"
          )}
        />
      </div>
    );
  }

  return (
    <div
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? "true" : undefined}
      aria-label={
        decorative ? undefined : `${birdName} cutout placeholder: ${slotLabel}`
      }
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-dashed text-center select-none",
        onOchre
          ? "border-[#171A17]/28 bg-[#171A17]/[0.05] text-[#171A17]/80"
          : "border-[#171A17]/16 bg-[#F3F1EA]/70 text-[#525B55]",
        compact ? "px-1.5 py-1 gap-0.5" : "px-3 py-2 gap-1.5",
        className
      )}
    >
      <SilhouetteWatermark pose={pose} onOchre={onOchre} compact={compact} />
      <span
        className={cn(
          "font-sans uppercase tracking-[0.14em] leading-tight",
          compact ? "text-[6.8px]" : "text-[8px] font-semibold"
        )}
      >
        {slotLabel}
      </span>
      {!compact && ratioHint && (
        <span className="font-sans text-[7px] tracking-[0.1em] opacity-75">
          {ratioHint}
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * CrossGutterCutoutSlot: Synchronized center-spine hero cutout (Templates 1 & 2)
 * Strictly bounded inside safe non-overlapping vertical & horizontal zones.
 * -------------------------------------------------------------------------- */
interface CrossGutterCutoutSlotProps {
  bird: BirdBookEntry;
  pageSide: "left" | "right";
  mode: "portrait" | "flight";
}

export function CrossGutterCutoutSlot({
  bird,
  pageSide,
  mode,
}: CrossGutterCutoutSlotProps) {
  const isFlight = mode === "flight";
  const role: CutoutSlotRole = isFlight ? "flight" : "hero";
  const readySrc = getReadyCutout(bird.slug, role);

  return (
    <div
      aria-hidden={pageSide === "right"}
      className="hidden lg:block pointer-events-none absolute inset-0 z-[15] overflow-hidden select-none"
    >
      <div
        className="absolute inset-y-0 w-[200%]"
        style={{ left: pageSide === "left" ? "0%" : "-100%" }}
      >
        {readySrc && (
          <div
            aria-hidden="true"
            className={
              isFlight
                ? "absolute top-[64%] left-[24%] h-[5%] w-[52%] rounded-full blur-md opacity-22"
                : "absolute bottom-[13%] left-[29%] h-[6%] w-[38%] rounded-full blur-sm opacity-26"
            }
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(48,40,30,0.34) 0%, rgba(48,40,30,0.06) 62%, transparent 100%)",
            }}
          />
        )}

        <div
          className={
            isFlight
              ? "absolute top-[23.5%] left-[18%] h-[42%] w-[64%]"
              : "absolute top-[22%] left-[27%] h-[62%] w-[42%]"
          }
        >
          <CutoutSlot
            birdSlug={bird.slug}
            birdName={bird.commonName}
            role={role}
            pose={isFlight ? "soaring" : "standing"}
            slotLabel={
              isFlight
                ? `${bird.commonName} · Wingspan Cutout`
                : `${bird.commonName} · Hero Cutout`
            }
            ratioHint={
              isFlight
                ? "Transparent PNG · Wide Horizontal Soaring"
                : "Transparent PNG · Standing Profile Across Spine"
            }
            sizes="(max-width: 1280px) 64vw, 760px"
            decorative={pageSide === "right"}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * BirdBadge: Colored bird silhouette tag matching references (ochre/olive/rose/green)
 * -------------------------------------------------------------------------- */
interface BirdBadgeProps {
  label: string | number;
  color: string;
  textColor?: string;
  variant?: "perched" | "flying" | "mirrored";
}

export function BirdBadge({
  label,
  color,
  textColor = "#171A17",
  variant = "perched",
}: BirdBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-[40px] w-[44px] shrink-0 items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 56 48"
        className={cn("h-full w-full", variant === "mirrored" && "-scale-x-100")}
      >
        {variant === "flying" ? (
          <path
            d="M4 34 L19 25 C22 14 27 6 33 5 C35 12 34 19 36 22 C41 18 47 16 52 17 L43 24 C45 27 42 32 36 33 L28 43 C24 39 22 35 20 32 L4 34 Z"
            fill={color}
          />
        ) : (
          <path
            d="M4 38 L17 29 C19 20 26 14 34 13 C37 11 40 9 43 11 L49 12 L44 15 C45 21 41 29 33 34 L34 40 L39 42 L26 42 L29 39 L29 35 C23 36 16 37 4 38 Z"
            fill={color}
          />
        )}
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center pt-0.5 font-sans text-[10.5px] font-bold tracking-tight tabular-nums"
        style={{ color: textColor }}
      >
        {label}
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- *
 * LeaderNote: Crisp 1px leader line + dot aligned cleanly to text (zero overlap)
 * -------------------------------------------------------------------------- */
export function LeaderNote({
  label,
  detail,
  direction,
  className,
}: {
  label: string;
  detail?: string;
  direction: "right" | "left";
  className?: string;
}) {
  const toRight = direction === "right";
  return (
    <div className={cn("space-y-0.5", !toRight && "text-right", className)}>
      <div
        className={cn(
          "flex items-center gap-1.5",
          !toRight && "flex-row-reverse"
        )}
      >
        <p className="font-display italic text-[13px] font-semibold leading-tight text-[#171A17] shrink-0 max-w-[82%]">
          {label}
        </p>
        <span
          aria-hidden="true"
          className={cn(
            "hidden lg:flex flex-1 min-w-[14px] items-center",
            !toRight && "flex-row-reverse"
          )}
        >
          <span className="h-px flex-1 bg-[#6A726D]" />
          <span className="h-[4.5px] w-[4.5px] shrink-0 rounded-full bg-[#171A17]" />
        </span>
      </div>
      {detail && (
        <p className="font-sans text-[9.4px] leading-[1.38] text-[#3F4742]">
          {detail}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * ElevationBar: Clean minimalist Nepal altitude band chart
 * -------------------------------------------------------------------------- */
export function ElevationBar({
  minM,
  maxM,
  rangeLabel,
  accent = "#C88636",
}: {
  minM: number;
  maxM: number;
  rangeLabel: string;
  accent?: string;
}) {
  const maxScale = 5200;
  const startPct = Math.max(0, Math.min(92, (minM / maxScale) * 100));
  const widthPct = Math.max(
    10,
    Math.min(100 - startPct, ((maxM - minM) / maxScale) * 100)
  );

  return (
    <div
      role="img"
      aria-label={`Nepal altitude band: ${rangeLabel}`}
      className="space-y-1"
    >
      <div className="flex items-baseline justify-between gap-2 font-sans text-[8px] uppercase tracking-[0.14em]">
        <span className="text-[#6B736E]">Nepal Altitude</span>
        <span className="font-semibold text-[#171A17] tabular-nums">
          {cleanMetric(rangeLabel)}
        </span>
      </div>
      <div className="relative h-4 w-full overflow-hidden bg-[#F1EFE9] border-b border-[#171A17]/20">
        <svg
          aria-hidden="true"
          viewBox="0 0 200 22"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M 0 21 L 48 19 L 96 13 L 144 5 L 178 2 L 200 6 L 200 22 L 0 22 Z"
            fill="#171A17"
            fillOpacity="0.08"
          />
          <path
            d="M 0 21 L 48 19 L 96 13 L 144 5 L 178 2 L 200 6"
            fill="none"
            stroke="#5C645E"
            strokeWidth="0.9"
          />
        </svg>
        <div
          className="absolute inset-y-0 border-x"
          style={{
            left: `${startPct}%`,
            width: `${widthPct}%`,
            backgroundColor: `${accent}33`,
            borderColor: accent,
          }}
        />
      </div>
      <div className="flex justify-between font-sans text-[7px] uppercase tracking-[0.12em] text-[#6B736E]">
        <span>Terai 75m</span>
        <span>Mid-hills</span>
        <span>Alpine 5,000m</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * StatusLine & MapLink
 * -------------------------------------------------------------------------- */
export function StatusLine({ bird }: { bird: BirdBookEntry }) {
  const meta = STATUS_META[bird.conservationStatus] ?? STATUS_META.LC;
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-[8px] font-semibold uppercase tracking-[0.14em]">
      <span className="inline-flex items-center gap-1.5" style={{ color: meta.text }}>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: meta.dot }}
        />
        {bird.conservationStatus} · {meta.short}
      </span>
      {(bird.protectedInNepal || bird.endemicToNepal) && (
        <span className="text-[#1E4733]">
          · {bird.endemicToNepal ? "Endemic to Nepal" : "NPWC Protected"}
        </span>
      )}
    </div>
  );
}

export function MapLink({
  isMapOpen,
  onToggleMap,
}: {
  isMapOpen: boolean;
  onToggleMap: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggleMap}
      aria-expanded={isMapOpen}
      aria-controls="nepal-distribution-map-insert"
      className={cn(
        "cursor-pointer inline-flex w-fit min-h-[36px] lg:min-h-0 items-center gap-1.5 border-b pb-0.5 font-sans text-[8px] font-semibold uppercase tracking-[0.15em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]",
        isMapOpen
          ? "border-[#9A5828] text-[#9A5828]"
          : "border-[#171A17]/50 text-[#171A17] hover:border-[#9A5828] hover:text-[#9A5828]"
      )}
    >
      <MapPin className="h-2.5 w-2.5 shrink-0 stroke-[1.75]" aria-hidden="true" />
      <span>{isMapOpen ? "Close Distribution Map" : "View Distribution Map"}</span>
    </button>
  );
}
