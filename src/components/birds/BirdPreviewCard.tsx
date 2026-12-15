"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ChevronRight, X } from "lucide-react";
import { RECORD_CATEGORIES, type BirdTimelineRecord } from "@/types/birds";

interface BirdPreviewCardProps {
  record: BirdTimelineRecord;
  isLocked: boolean;
  onClose: () => void;
}

export function BirdPreviewCard({
  record,
  isLocked,
  onClose,
}: BirdPreviewCardProps) {
  useEffect(() => {
    if (!isLocked) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLocked, onClose]);

  const categoryMeta = RECORD_CATEGORIES[record.category];

  return (
    <aside
      aria-label={`${record.commonName} preview`}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-[380px] pt-5 pl-6"
    >
      {/* Protruding borderless square image */}
      <div className="absolute left-0 top-0 z-20 size-[108px] overflow-hidden bg-[#F2ECE2] shadow-[0_12px_28px_rgba(20,25,30,0.16)]">
        <Image
          src={record.image}
          alt={record.imageAlt}
          fill
          sizes="108px"
          className="object-cover"
        />
      </div>

      {/* Minimal horizontal card — visible tinted frosted glass */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.56) 0%, rgba(208, 225, 228, 0.46) 100%)",
          WebkitBackdropFilter: "blur(18px) saturate(180%)",
          backdropFilter: "blur(18px) saturate(180%)",
          boxShadow:
            "0 20px 50px rgba(15, 28, 34, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1px rgba(255, 255, 255, 0.65)",
        }}
        className="relative z-10 min-h-[126px] pl-[98px] pr-11 py-5 text-[#171A1C]"
      >
        {isLocked && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bird preview"
            className="absolute top-2.5 right-2.5 inline-flex size-6 items-center justify-center text-[#5A6660] hover:text-[#171A1C]"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        )}

        <Link
          href={`/birds/${record.speciesSlug}`}
          className="group block space-y-1.5"
        >
          <p className="text-xs text-[#4E5A55] truncate">
            {record.location.split(",")[0]}
          </p>
          <h3 className="font-display text-2xl font-normal leading-tight text-[#171A1C]">
            {record.commonName}
          </h3>
          <p className="font-display text-base font-semibold text-[#171A1C]">
            {categoryMeta.shortLabel} · {record.year}
          </p>
          <span
            aria-hidden="true"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#3D4B45]"
          >
            <ChevronRight className="size-5 stroke-[1.5]" />
          </span>
        </Link>
      </div>
    </aside>
  );
}
