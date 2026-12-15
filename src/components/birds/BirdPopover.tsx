"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronRight, X } from "lucide-react";
import { RECORD_CATEGORIES, type BirdTimelineRecord } from "@/types/birds";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface BirdPopoverProps {
  record: BirdTimelineRecord;
  anchorPercentX: number;
  anchorPercentY: number;
  onClose: () => void;
}

export function BirdPopover({
  record,
  anchorPercentX,
  anchorPercentY,
  onClose,
}: BirdPopoverProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const openLeft = anchorPercentX > 52;
  const openAbove = anchorPercentY > 72;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, x: openLeft ? 12 : -12 },
          { opacity: 1, x: 0, duration: 0.34, ease: "power3.out" }
        );
      });
    },
    { scope: cardRef, dependencies: [record.id] }
  );

  const categoryMeta = RECORD_CATEGORIES[record.category];

  return (
    <div
      role="dialog"
      aria-label={`${record.commonName} details`}
      style={{
        left: `${anchorPercentX}%`,
        top: `${anchorPercentY}%`,
      }}
      className={cn(
        "hidden md:block absolute z-40 w-[420px]",
        openLeft ? "-translate-x-[calc(100%+20px)]" : "translate-x-[20px]",
        openAbove ? "-translate-y-[85%]" : "-translate-y-1/2"
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <div ref={cardRef} className="relative pt-6 pl-8">
        {/* Protruding square bird image — ZERO border, ZERO frame */}
        <div className="absolute left-0 top-0 z-20 size-[132px] overflow-hidden bg-[#F2ECE2] shadow-[0_14px_32px_rgba(20,25,30,0.16)]">
          <Image
            src={record.image}
            alt={record.imageAlt}
            fill
            sizes="132px"
            className="object-cover"
          />
        </div>

        {/* Minimal horizontal rectangle card body — visible tinted frosted glass */}
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.56) 0%, rgba(208, 225, 228, 0.46) 100%)",
            WebkitBackdropFilter: "blur(18px) saturate(180%)",
            backdropFilter: "blur(18px) saturate(180%)",
            boxShadow:
              "0 22px 54px rgba(15, 28, 34, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1px rgba(255, 255, 255, 0.65)",
          }}
          className="relative z-10 min-h-[154px] pl-[118px] pr-12 py-6 text-[#171A1C]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bird popover"
            className="absolute top-3 right-3 inline-flex size-6 items-center justify-center text-[#5A6660] hover:text-[#171A1C] transition-colors"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>

          <Link
            href={`/birds/${record.speciesSlug}`}
            className="group block space-y-2"
          >
            {/* 1. Crisp location line */}
            <p className="text-sm font-medium text-[#2E3A35] truncate">
              {record.location.split(",")[0]}
            </p>

            {/* 2. Large graceful Cormorant Garamond species name */}
            <h3 className="font-display text-[30px] font-semibold leading-[1.06] text-[#171A1C] group-hover:text-[#15803D] transition-colors">
              {record.commonName}
            </h3>

            {/* 3. Highlighted status / year line */}
            <p className="font-display text-[20px] font-semibold leading-tight text-[#15803D]">
              {categoryMeta.shortLabel} ·{" "}
              <span className="text-[#171A1C]">{record.year}</span>
            </p>

            <span
              aria-hidden="true"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3D4B45] group-hover:text-[#15803D] group-hover:translate-x-0.5 transition-all"
            >
              <ChevronRight className="size-5 stroke-[1.5]" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
