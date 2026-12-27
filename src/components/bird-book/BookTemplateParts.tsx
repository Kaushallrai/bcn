"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import {
  buildCutoutCallouts,
  cleanMetric,
  getReadyCutout,
  STATUS_META,
  type CutoutSlotRole,
  type SlotVisualMode,
} from "@/components/bird-book/bookTemplates";
import { cn } from "@/lib/utils";

export type SilhouettePose =
  | "standing"
  | "soaring"
  | "perched"
  | "wader"
  | "facing-left"
  | "nest";

function BirdSilhouetteSvg({
  pose,
  className,
}: {
  pose: SilhouettePose;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 100"
      className={cn(
        "pointer-events-none select-none text-[#171A17]",
        pose === "facing-left" && "-scale-x-100",
        className
      )}
    >
      {pose === "soaring" ? (
        <path
          d="M8 58 C26 42, 46 34, 62 42 C72 34, 84 26, 98 16 C110 8, 122 6, 132 10 C124 24, 112 38, 96 48 C102 56, 108 62, 114 68 C96 68, 82 60, 70 54 C60 62, 48 74, 34 84 C34 72, 38 62, 46 54 C30 52, 18 55, 8 58 Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
      ) : pose === "wader" ? (
        <path
          d="M66 10 C71 10, 75 13, 76 17 L89 18 L76 21 C74 28, 72 36, 75 44 C82 47, 92 52, 98 60 C90 62, 82 64, 73 63 L75 91 L82 94 L68 94 L70 90 L69 63 L64 63 L62 91 L68 94 L55 94 L59 90 L60 62 C52 57, 47 48, 52 38 C56 30, 62 24, 62 17 C62 13, 63 10, 66 10 Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
      ) : pose === "perched" ? (
        <path
          d="M28 84 L52 60 C55 42, 65 25, 79 20 C86 16, 94 14, 101 16 L116 20 L102 24 C103 36, 96 52, 82 64 L76 78 L86 82 L66 82 L71 76 L72 67 C58 72, 42 79, 28 84 Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
      ) : (
        <path
          d="M22 72 L46 54 C50 38, 62 22, 76 19 C83 15, 90 14, 97 17 L110 20 L99 25 C101 38, 92 54, 76 64 L78 86 L88 89 L64 89 L70 84 L70 67 C54 69, 38 71, 22 72 Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- *
 * MiniBirdIcon: Subtle inline bird glyph for eyebrow metadata (Mockups 1-4)
 * -------------------------------------------------------------------------- */
export function MiniBirdIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      className={cn("inline-block h-3.5 w-4 shrink-0 text-[#5C645E]", className)}
    >
      <path
        d="M2 16 L8 12 C9 8, 13 5, 17 4 C19 3, 21 3, 23 4 L26 5 L23 6 C23 10, 20 14, 15 16 L16 19 L12 19 L13 16 C9 16, 6 16, 2 16 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- *
 * CircularSpeciesStamp: Round archival seal badge (Mockup 5: stamp-cards)
 * -------------------------------------------------------------------------- */
export function CircularSpeciesStamp({ bird }: { bird: BirdBookEntry }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[54px] w-[54px] shrink-0 flex-col items-center justify-center rounded-full border border-[#171A17]/55 bg-[#F8F6F1] text-center select-none shadow-[inset_0_0_0_2px_rgba(23,26,23,0.08)]"
    >
      <span className="font-mono text-[6.5px] font-bold uppercase tracking-[0.12em] text-[#47504A] leading-none">
        NO. {bird.number}
      </span>
      <MiniBirdIcon className="my-0.5 h-3.5 w-4 text-[#171A17]" />
      <span
        lang="ne"
        className="font-nepali text-[7.5px] font-semibold text-[#171A17] leading-none max-w-[44px] truncate"
      >
        {bird.nepaliName}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * CutoutSlot: Renders Page #01 Monal studio cutouts (and future live images)
 * -------------------------------------------------------------------------- */
interface CutoutSlotProps {
  birdSlug: string;
  birdName: string;
  role: CutoutSlotRole;
  visual?: SlotVisualMode;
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
  imgClassName?: string;
}

export function CutoutSlot({
  birdSlug,
  birdName,
  role,
  visual = "plate",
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
  imgClassName,
}: CutoutSlotProps) {
  const readySrc = getReadyCutout(birdSlug, role, visual);

  if (readySrc) {
    const isPhotoPlate =
      visual === "plate" &&
      !readySrc.endsWith(".png") &&
      !readySrc.includes("/specimens/");

    return (
      <div
        className={cn(
          "relative h-full w-full overflow-hidden",
          isPhotoPlate &&
            (onOchre
              ? "rounded-[2px] ring-1 ring-[#171A17]/22 shadow-[0_6px_16px_rgba(24,18,6,0.18)]"
              : "rounded-[2px] ring-1 ring-[#171A17]/10 shadow-[0_8px_20px_rgba(20,18,14,0.10)]"),
          className
        )}
      >
        <Image
          src={readySrc}
          alt={decorative ? "" : `${birdName} ${slotLabel.toLowerCase()}`}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "select-none",
            isPhotoPlate
              ? "object-cover object-center"
              : cn(
                  "object-contain",
                  onOchre
                    ? "drop-shadow-[0_10px_14px_rgba(30,22,8,0.24)]"
                    : "drop-shadow-[0_12px_16px_rgba(24,20,14,0.16)]"
                ),
            mirrored && "-scale-x-100",
            imgClassName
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
        decorative ? undefined : `${birdName} placeholder: ${slotLabel}`
      }
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center border border-dashed border-[#171A17]/22 bg-[#F6F4EE]/80 text-center text-[#525B55] select-none",
        compact ? "px-1.5 py-1 gap-0.5" : "px-3 py-2 gap-1.5",
        className
      )}
    >
      <BirdSilhouetteSvg
        pose={pose}
        className={compact ? "h-8 w-10" : "h-16 w-20"}
      />
      <span
        className={cn(
          "font-mono uppercase tracking-[0.12em] leading-tight",
          compact ? "text-[6.8px]" : "text-[8px] font-semibold"
        )}
      >
        {slotLabel}
      </span>
      {!compact && ratioHint && (
        <span className="font-mono text-[7px] tracking-[0.08em] opacity-75">
          {ratioHint}
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * BoxyImageSlot: Clean compact print blueprint frame (no cluttered caption below)
 * -------------------------------------------------------------------------- */
export function BoxyImageSlot({
  bird,
  role = "vignette-1",
  slotTitle,
  wide = false,
  className,
}: {
  bird: BirdBookEntry;
  role?: CutoutSlotRole;
  slotTitle: string;
  wide?: boolean;
  className?: string;
}) {
  const readySrc = getReadyCutout(bird.slug, role, "plate");

  return (
    <div
      className={cn(
        "relative w-full shrink-0",
        wide ? "h-[136px] xl:h-[154px]" : "h-[144px] xl:h-[160px]",
        className
      )}
    >
      {readySrc ? (
        <div className="relative h-full w-full overflow-hidden rounded-[2px] ring-1 ring-[#171A17]/12 shadow-[0_6px_18px_rgba(20,18,14,0.10)]">
          <Image
            src={readySrc}
            alt={`${bird.commonName} ${slotTitle.toLowerCase()}`}
            fill
            sizes={wide ? "(max-width: 1024px) 92vw, 620px" : "(max-width: 1024px) 90vw, 420px"}
            className="object-cover object-center select-none"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`${bird.commonName} image slot: ${slotTitle}`}
          className="relative h-full w-full border border-[#171A17]/30 bg-[#F8F6F1]/70 select-none"
        >
          {/* Outer print crop ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 left-0 h-1.5 w-px bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -left-1.5 h-px w-1.5 bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 right-0 h-1.5 w-px bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-1.5 h-px w-1.5 bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 left-0 h-1.5 w-px bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-1.5 h-px w-1.5 bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 right-0 h-1.5 w-px bg-[#171A17]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -right-1.5 h-px w-1.5 bg-[#171A17]/32"
          />

          {/* Inner dashed safe-area frame */}
          <div className="pointer-events-none absolute inset-2 border border-dashed border-[#171A17]/26 flex items-center justify-center">
            {wide ? (
              <>
                <span className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-[#171A17]/20" />
                <span className="absolute inset-x-0 top-1/2 h-px border-t border-dashed border-[#171A17]/20" />
              </>
            ) : (
              <>
                <span className="absolute -top-2 left-1/2 h-1.5 w-px bg-[#171A17]/26" />
                <span className="absolute -bottom-2 left-1/2 h-1.5 w-px bg-[#171A17]/26" />
                <span className="absolute top-1/2 -left-2 h-px w-1.5 bg-[#171A17]/26" />
                <span className="absolute top-1/2 -right-2 h-px w-1.5 bg-[#171A17]/26" />
              </>
            )}
            <span className="relative z-10 bg-[#F8F6F1]/90 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#5C645E]">
              {slotTitle}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * CutoutBlueprintSlot: Compact cutout stage with readable callouts
 * -------------------------------------------------------------------------- */
export function CutoutBlueprintSlot({
  bird,
  role = "hero",
  pose = "standing",
  slotTitle = "HERO CUTOUT",
  className,
}: {
  bird: BirdBookEntry;
  role?: CutoutSlotRole;
  pose?: SilhouettePose;
  slotTitle?: string;
  className?: string;
}) {
  const readySrc = getReadyCutout(bird.slug, role, "cutout");
  const [c1, c2, c3, c4] = buildCutoutCallouts(bird);

  return (
    <div
      role={readySrc ? undefined : "img"}
      aria-label={
        readySrc
          ? undefined
          : `${bird.commonName} cutout image slot: ${slotTitle}`
      }
      className={cn(
        "relative flex h-full min-h-[145px] w-full items-center justify-center",
        className
      )}
    >
      {readySrc ? (
        <div className="relative h-full w-full p-1">
          <Image
            src={readySrc}
            alt={`${bird.commonName} ${slotTitle.toLowerCase()}`}
            fill
            sizes="(max-width: 1024px) 80vw, 320px"
            className="object-contain drop-shadow-[0_10px_14px_rgba(24,20,14,0.16)] select-none"
          />
        </div>
      ) : (
        <>
          <BirdSilhouetteSvg
            pose={pose}
            className="h-[94px] w-[120px] xl:h-[106px] xl:w-[136px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-0 max-w-[46%] flex items-center gap-1"
          >
            <span className="font-sans text-[10.2px] leading-[1.24] text-[#2C332E]">
              {c1}
            </span>
            <span className="h-px w-3 shrink-0 bg-[#171A17]/40" />
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#171A17]/65" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-0 max-w-[46%] flex items-center gap-1 text-right"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#171A17]/65" />
            <span className="h-px w-3 shrink-0 bg-[#171A17]/40" />
            <span className="font-sans text-[10.2px] leading-[1.24] text-[#2C332E]">
              {c2}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-0 max-w-[46%] flex items-center gap-1"
          >
            <span className="font-sans text-[10.2px] leading-[1.24] text-[#2C332E]">
              {c3}
            </span>
            <span className="h-px w-3 shrink-0 bg-[#171A17]/40" />
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#171A17]/65" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 right-0 max-w-[46%] flex items-center gap-1 text-right"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#171A17]/65" />
            <span className="h-px w-3 shrink-0 bg-[#171A17]/40" />
            <span className="font-sans text-[10.2px] leading-[1.24] text-[#2C332E]">
              {c4}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * ElevationBar: Clean minimalist Nepal altitude ridge profile (Mockups 1-5)
 * -------------------------------------------------------------------------- */
export function ElevationBar({
  minM,
  maxM,
  rangeLabel,
  accent = "#8E8A7E",
}: {
  minM: number;
  maxM: number;
  rangeLabel: string;
  accent?: string;
}) {
  const maxScale = 5200;
  const startPct = Math.max(0, Math.min(90, (minM / maxScale) * 100));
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
      <div className="flex items-baseline justify-between gap-2 font-sans text-[9px] leading-tight">
        <div className="space-y-0.5">
          <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#171A17]">
            Nepal Altitude
          </p>
          <p className="font-mono text-[9.2px] font-semibold text-[#171A17] tabular-nums">
            {cleanMetric(rangeLabel)}
          </p>
        </div>
        <span className="font-sans text-[8.5px] text-[#525B55]">
          Alpine 5,000m
        </span>
      </div>

      <div className="relative h-6 w-full overflow-hidden border-b border-[#171A17]/28">
        <svg
          aria-hidden="true"
          viewBox="0 0 220 34"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M 0 32 C 38 31, 64 26, 98 20 C 132 14, 152 6, 174 5 C 194 4, 206 11, 220 15 L 220 34 L 0 34 Z"
            fill="#171A17"
            fillOpacity="0.09"
          />
          <path
            d="M 0 32 C 38 31, 64 26, 98 20 C 132 14, 152 6, 174 5 C 194 4, 206 11, 220 15"
            fill="none"
            stroke="#4A524D"
            strokeWidth="1.05"
          />
        </svg>
        <div
          className="absolute inset-y-0 border-x"
          style={{
            left: `${startPct}%`,
            width: `${widthPct}%`,
            backgroundColor: `${accent}2E`,
            borderColor: accent,
          }}
        />
        <span className="pointer-events-none absolute bottom-0.5 left-0.5 font-sans text-[7px] text-[#4C554F]">
          Terai 75m
        </span>
        <span className="pointer-events-none absolute top-1 left-[44%] font-sans text-[7px] text-[#4C554F]">
          Mid-Hills
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * StatusLine: Horizontal dot status bar (Mockups 1-4)
 * -------------------------------------------------------------------------- */
export function StatusLine({ bird }: { bird: BirdBookEntry }) {
  const meta = STATUS_META[bird.conservationStatus] ?? STATUS_META.LC;
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[9.2px] font-bold uppercase tracking-[0.11em]">
      <span className="inline-flex items-center gap-1.5 text-[#171A17]">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: meta.dot }}
        />
        {bird.conservationStatus} · {meta.short}
      </span>
      <span aria-hidden="true" className="text-[#171A17]/25">
        |
      </span>
      <span className="inline-flex items-center gap-1.5 text-[#171A17]">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full shrink-0 bg-[#3F8456]"
        />
        {bird.endemicToNepal
          ? "Endemic to Nepal"
          : bird.protectedInNepal
            ? "NPWC Protected"
            : bird.residency}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * StatusPills: Stacked solid WCAG AA status badges (Mockup 5: stamp-cards)
 * -------------------------------------------------------------------------- */
export function StatusPills({ bird }: { bird: BirdBookEntry }) {
  const meta = STATUS_META[bird.conservationStatus] ?? STATUS_META.LC;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span
        className="inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[8.4px] font-bold uppercase tracking-[0.1em] text-[#FAF8F4]"
        style={{ backgroundColor: meta.pillBg }}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#FAF8F4]/90"
        />
        {bird.conservationStatus} · {meta.short}
      </span>
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#475E38] px-2.5 py-0.5 font-mono text-[8.4px] font-bold uppercase tracking-[0.1em] text-[#FAF8F4]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#FAF8F4]/90"
        />
        {bird.endemicToNepal
          ? "Endemic to Nepal"
          : bird.protectedInNepal
            ? "NPWC Protected"
            : bird.residency}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- *
 * MapLink: Exact original Distribution Map toggle link from previous version
 * -------------------------------------------------------------------------- */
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
        "cursor-pointer inline-flex w-fit whitespace-nowrap min-h-[36px] lg:min-h-0 items-center gap-1.5 border-b pb-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A17]",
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
