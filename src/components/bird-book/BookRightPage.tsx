"use client";

import Image from "next/image";
import {
  Leaf,
  MapPin,
  Mountain,
  MoveHorizontal,
  Ruler,
  Scale,
  Trees,
} from "lucide-react";
import type { BirdBookEntry } from "@/data/birdBookData";
import { BirdCallPlayer } from "@/components/bird-book/BirdCallPlayer";
import { cn } from "@/lib/utils";

interface BookRightPageProps {
  bird: BirdBookEntry;
  isMapOpen: boolean;
  onToggleMap: () => void;
}

const STATUS_DOT: Record<string, string> = {
  CR: "bg-[#9E3B2B]",
  EN: "bg-[#B85428]",
  VU: "bg-[#C87D32]",
  NT: "bg-[#4A6B82]",
  LC: "bg-[#1E4733]",
  RE: "bg-[#4A4A4A]",
};

export function BookRightPage({
  bird,
  isMapOpen,
  onToggleMap,
}: BookRightPageProps) {
  const { composition } = bird;

  return (
    <article
      aria-label={`Right page: ${bird.commonName} documentation`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FCFCFA] text-[#161917] pl-8 pr-6 pt-7 pb-6 sm:pl-10 sm:pr-8 sm:pt-8 sm:pb-7 xl:pl-11 xl:pr-9 xl:pt-9 xl:pb-8"
    >
      {/* Realistic 3D cylindrical paper curvature light + deep left spine gutter shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.17) 0%, rgba(0,0,0,0.065) 5%, rgba(0,0,0,0.015) 16%, rgba(255,255,255,0) 52%, rgba(255,255,255,0.42) 86%, rgba(0,0,0,0.035) 100%)",
        }}
      />

      {/* TOP HALF: Pure White Paper + Clean Transparent Bird Portrait + Huge Rotated Bird Name on Right */}
      <div className="relative z-10 flex-1 min-h-0 flex items-stretch justify-between gap-4">
        {/* Clean Bird Portrait (NO blue background box, NO text behind the bird) */}
        <div className="relative flex-1 min-h-[210px] flex items-center justify-center">
          {composition.hasTransparentCutouts && composition.rightCutoutImage ? (
            <div className="relative h-full w-full max-w-[360px]">
              <Image
                src={composition.rightCutoutImage}
                alt={`${bird.commonName} side-profile portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 42vw, 340px"
                className="object-contain object-center drop-shadow-[0_14px_26px_rgba(18,22,20,0.16)]"
              />
            </div>
          ) : (
            <div className="relative h-[92%] w-[86%] overflow-hidden shadow-[0_14px_30px_rgba(18,22,20,0.12)]">
              <Image
                src={composition.rightHeroImage}
                alt={`${bird.commonName} field study`}
                fill
                sizes="(max-width: 1024px) 40vw, 320px"
                className="object-cover"
                style={{
                  objectPosition: composition.rightHeroPosition ?? "center 30%",
                }}
              />
            </div>
          )}
        </div>

        {/* Huge Vertically Rotated Bird Name (reads normally sideways when tilting head — NOT stacked letters) */}
        <div className="shrink-0 flex flex-col items-center justify-center py-1 pl-2 select-none">
          <h2
            className="font-display text-[32px] sm:text-[38px] xl:text-[44px] font-semibold leading-none tracking-[-0.02em] text-[#151816] whitespace-nowrap"
            style={{ writingMode: "vertical-rl" }}
          >
            {bird.commonName}
          </h2>
        </div>
      </div>

      {/* LOWER HALF: Minimal, Premium, Scannable Editorial Details + Icon Stats + Sound & Map */}
      <div className="relative z-10 mt-4 shrink-0 space-y-3.5">
        {/* Concise editorial description */}
        <p className="font-sans text-[11px] xl:text-[11.5px] leading-[1.64] text-[#262B28] max-w-[54ch]">
          {bird.detailedDescription}
        </p>

        {/* Minimal Hairline Icon Stat Strip (Length · Wingspan · Weight · Elevation) */}
        <div className="grid grid-cols-4 gap-2 border-y border-[#161917]/12 py-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-[#68716B]">
              <Ruler className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.14em]">
                Len
              </span>
            </div>
            <p className="mt-0.5 truncate font-mono text-[10px] font-medium text-[#151816]">
              {bird.physical.length.replace(" to ", "–")}
            </p>
          </div>

          <div className="min-w-0 border-l border-[#161917]/10 pl-2">
            <div className="flex items-center gap-1 text-[#68716B]">
              <MoveHorizontal className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.14em]">
                Span
              </span>
            </div>
            <p className="mt-0.5 truncate font-mono text-[10px] font-medium text-[#151816]">
              {bird.physical.wingspan.replace(" to ", "–")}
            </p>
          </div>

          <div className="min-w-0 border-l border-[#161917]/10 pl-2">
            <div className="flex items-center gap-1 text-[#68716B]">
              <Scale className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.14em]">
                Mass
              </span>
            </div>
            <p className="mt-0.5 truncate font-mono text-[10px] font-medium text-[#151816]">
              {bird.physical.weight.replace(" to ", "–")}
            </p>
          </div>

          <div className="min-w-0 border-l border-[#161917]/10 pl-2">
            <div className="flex items-center gap-1 text-[#68716B]">
              <Mountain className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.14em]">
                Elev
              </span>
            </div>
            <p className="mt-0.5 truncate font-mono text-[10px] font-medium text-[#151816]">
              {bird.elevationRange.replace(" to ", "–")}
            </p>
          </div>
        </div>

        {/* Bottom Micro-Ledger: Habitat & Diet on Left | Status, Sound & Map Link on Right */}
        <div className="grid grid-cols-12 gap-x-5 items-end">
          <div className="col-span-7 space-y-1.5">
            <div className="flex items-start gap-2">
              <Trees
                className="mt-0.5 h-3 w-3 shrink-0 text-[#1E4733]"
                aria-hidden="true"
              />
              <p className="font-sans text-[10px] leading-[1.48] text-[#353C38] line-clamp-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#151816] mr-1.5">
                  Habitat
                </span>
                {bird.habitatSummary}
              </p>
            </div>

            <div className="flex items-start gap-2">
              <Leaf
                className="mt-0.5 h-3 w-3 shrink-0 text-[#8E5326]"
                aria-hidden="true"
              />
              <p className="font-sans text-[10px] leading-[1.48] text-[#353C38] line-clamp-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#151816] mr-1.5">
                  Diet
                </span>
                {bird.dietBehaviour}
              </p>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-1.5 border-l border-[#161917]/10 pl-4">
            {/* Minimal Status Indicator */}
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full shrink-0",
                  STATUS_DOT[bird.conservationStatus] ?? STATUS_DOT.LC
                )}
              />
              <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#151816]">
                {bird.conservationStatus}
              </span>
              <span className="truncate font-sans text-[9.5px] text-[#535C56]">
                {bird.conservationStatusLabel}
              </span>
            </div>

            {/* Minimal Inline Bird-Call Audio Player */}
            <BirdCallPlayer
              key={bird.slug}
              birdSlug={bird.slug}
              birdName={bird.commonName}
              callProfile={bird.callProfile}
            />

            {/* Minimal VIEW DISTRIBUTION MAP Link */}
            <button
              type="button"
              onClick={onToggleMap}
              aria-expanded={isMapOpen}
              aria-controls="nepal-distribution-map-insert"
              className={cn(
                "mt-0.5 inline-flex w-fit items-center gap-1.5 border-b pb-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.15em] transition-colors",
                isMapOpen
                  ? "border-[#9C5221] text-[#9C5221]"
                  : "border-[#161917]/65 text-[#161917] hover:border-[#9C5221] hover:text-[#9C5221]"
              )}
            >
              <MapPin className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
              <span>
                {isMapOpen ? "Close Distribution Map" : "View Distribution Map"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
