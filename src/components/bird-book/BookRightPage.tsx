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
      aria-label={`Right page: ${bird.commonName} field profile`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F9F7F2] text-[#151816] pl-8 pr-6 pt-8 pb-7 sm:pl-10 sm:pr-8 sm:pt-9 sm:pb-8 xl:pl-12 xl:pr-10 xl:pt-10 xl:pb-9"
    >
      {/* Cotton-rag paper micro-grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Realistic 3D cylindrical page-arch lighting + deep left spine ambient occlusion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background:
            "linear-gradient(90deg, rgba(16,18,16,0.2) 0%, rgba(16,18,16,0.08) 5%, rgba(16,18,16,0.018) 16%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.48) 84%, rgba(16,18,16,0.045) 100%)",
        }}
      />

      {/* TOP ~56% REGION: Pure Cotton Paper + Sculptural Transparent Bird Portrait + Sideways Huge Species Name */}
      <div className="relative z-20 flex-1 min-h-0 flex items-stretch justify-between gap-4">
        {/* Clean Museum-Plate Bird Portrait (NO colored box, NO text behind the bird) */}
        <div className="relative flex-1 min-h-[210px] flex items-center justify-center">
          {composition.hasTransparentCutouts && composition.rightCutoutImage ? (
            <div className="relative h-full w-full max-w-[370px]">
              <Image
                src={composition.rightCutoutImage}
                alt={`${bird.commonName} side-profile museum plate`}
                fill
                priority
                sizes="(max-width: 1024px) 42vw, 350px"
                className="object-contain object-center drop-shadow-[0_18px_28px_rgba(16,20,18,0.18)]"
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

        {/* Huge Sideways Rotated Bird Name (readable normally when tilting head) */}
        <div className="shrink-0 flex flex-col items-center justify-center pl-3 border-l border-[#151816]/8 select-none">
          <h2
            className="font-display text-[34px] sm:text-[40px] xl:text-[48px] font-light leading-none tracking-[-0.02em] text-[#141715] whitespace-nowrap"
            style={{ writingMode: "vertical-rl" }}
          >
            {bird.commonName}
          </h2>
        </div>
      </div>

      {/* LOWER ~42% REGION: Minimal Swiss Monograph Documentation + Icon Biometrics + Sound & Map */}
      <div className="relative z-20 mt-4 shrink-0 space-y-4">
        {/* Quiet, beautifully paced editorial prose */}
        <p className="font-sans text-[11px] xl:text-[11.5px] leading-[1.68] text-[#262B28]/90 max-w-[54ch]">
          {bird.detailedDescription}
        </p>

        {/* Minimal 4-Column Hairline Biometric Strip */}
        <div className="grid grid-cols-4 gap-3 border-y border-[#151816]/12 py-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[#7A827C]">
              <Ruler className="h-3 w-3 shrink-0 stroke-[1.5]" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.16em]">
                Len
              </span>
            </div>
            <p className="mt-1 truncate font-mono text-[10px] font-medium text-[#141715] tabular-nums">
              {bird.physical.length.replace(" to ", "–")}
            </p>
          </div>

          <div className="min-w-0 border-l border-[#151816]/10 pl-3">
            <div className="flex items-center gap-1.5 text-[#7A827C]">
              <MoveHorizontal
                className="h-3 w-3 shrink-0 stroke-[1.5]"
                aria-hidden="true"
              />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.16em]">
                Span
              </span>
            </div>
            <p className="mt-1 truncate font-mono text-[10px] font-medium text-[#141715] tabular-nums">
              {bird.physical.wingspan.replace(" to ", "–")}
            </p>
          </div>

          <div className="min-w-0 border-l border-[#151816]/10 pl-3">
            <div className="flex items-center gap-1.5 text-[#7A827C]">
              <Scale className="h-3 w-3 shrink-0 stroke-[1.5]" aria-hidden="true" />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.16em]">
                Mass
              </span>
            </div>
            <p className="mt-1 truncate font-mono text-[10px] font-medium text-[#141715] tabular-nums">
              {bird.physical.weight.replace(" to ", "–")}
            </p>
          </div>

          <div className="min-w-0 border-l border-[#151816]/10 pl-3">
            <div className="flex items-center gap-1.5 text-[#7A827C]">
              <Mountain
                className="h-3 w-3 shrink-0 stroke-[1.5]"
                aria-hidden="true"
              />
              <span className="font-mono text-[7.5px] uppercase tracking-[0.16em]">
                Elev
              </span>
            </div>
            <p className="mt-1 truncate font-mono text-[10px] font-medium text-[#141715] tabular-nums">
              {bird.elevationRange.replace(" to ", "–")}
            </p>
          </div>
        </div>

        {/* Bottom Micro-Ledger: Habitat & Diet on Left | Status, Sound & Map Trigger on Right */}
        <div className="grid grid-cols-12 gap-x-5 items-end">
          <div className="col-span-7 space-y-2">
            <div className="flex items-start gap-2">
              <Trees
                className="mt-0.5 h-3 w-3 shrink-0 text-[#1E4733] stroke-[1.6]"
                aria-hidden="true"
              />
              <p className="font-sans text-[10px] leading-[1.52] text-[#353C38] line-clamp-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#7A827C] mr-1.5">
                  Habitat
                </span>
                {bird.habitatSummary}
              </p>
            </div>

            <div className="flex items-start gap-2">
              <Leaf
                className="mt-0.5 h-3 w-3 shrink-0 text-[#9A5828] stroke-[1.6]"
                aria-hidden="true"
              />
              <p className="font-sans text-[10px] leading-[1.52] text-[#353C38] line-clamp-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#7A827C] mr-1.5">
                  Diet
                </span>
                {bird.dietBehaviour}
              </p>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-2 border-l border-[#151816]/10 pl-4">
            {/* Minimal Status Dot + Label */}
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full shrink-0",
                  STATUS_DOT[bird.conservationStatus] ?? STATUS_DOT.LC
                )}
              />
              <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#141715]">
                {bird.conservationStatus}
              </span>
              <span className="truncate font-sans text-[9.5px] text-[#5B645E]">
                {bird.conservationStatusLabel}
              </span>
            </div>

            {/* Minimal Inline Bird Call Player */}
            <BirdCallPlayer
              key={bird.slug}
              birdSlug={bird.slug}
              birdName={bird.commonName}
              callProfile={bird.callProfile}
            />

            {/* Editorial VIEW DISTRIBUTION MAP Link */}
            <button
              type="button"
              onClick={onToggleMap}
              aria-expanded={isMapOpen}
              aria-controls="nepal-distribution-map-insert"
              className={cn(
                "group mt-0.5 inline-flex w-fit items-center gap-1.5 border-b pb-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] transition-colors",
                isMapOpen
                  ? "border-[#9A5828] text-[#9A5828]"
                  : "border-[#151816]/60 text-[#151816] hover:border-[#9A5828] hover:text-[#9A5828]"
              )}
            >
              <MapPin
                className="h-2.5 w-2.5 shrink-0 stroke-[1.75]"
                aria-hidden="true"
              />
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
