"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CATEGORY_MARKER_COLORS } from "@/components/birds/MapMarker";
import { RECORD_CATEGORIES, type BirdTimelineRecord } from "@/types/birds";

interface BirdListViewProps {
  selectionLabel: string;
  records: BirdTimelineRecord[];
}

export function BirdListView({ selectionLabel, records }: BirdListViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center p-8 md:pl-[180px] text-center">
        <div className="max-w-sm border border-black/10 bg-white/95 p-6 shadow-md">
          <h3 className="font-display text-3xl font-semibold text-[#171A1C]">
            No records in {selectionLabel}
          </h3>
          <p className="mt-2 text-xs text-[#4A5359]">
            Select another year on the left or broaden your category filter.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-lenis-prevent
      className="h-full w-full overflow-y-auto px-5 sm:px-8 md:pl-[190px] md:pr-10 pt-6 pb-28"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex items-baseline justify-between border-b border-black/10 pb-3 mb-6">
          <h2 className="font-display text-3xl font-semibold text-[#171A1C]">
            {selectionLabel} Archive
          </h2>
          <span className="text-xs font-medium text-[#4A5359]">
            {records.length} {records.length === 1 ? "record" : "records"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {records.map((record) => {
            const palette = CATEGORY_MARKER_COLORS[record.category];
            const categoryMeta = RECORD_CATEGORIES[record.category];

            return (
              <Link
                key={record.id}
                href={`/birds/${record.speciesSlug}`}
                className="group flex flex-col overflow-hidden border border-black/[0.08] bg-white/92 shadow-[0_8px_24px_rgba(20,25,30,0.06)] hover:shadow-[0_16px_38px_rgba(20,25,30,0.12)] hover:border-[#C26D3A]/45 transition-all"
              >
                <div className="relative h-44 w-full overflow-hidden bg-[#F2ECE2]">
                  <Image
                    src={record.image}
                    alt={record.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 space-y-3 text-[#171A1C]">
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#5A646B]">
                      <span
                        className="size-2 rounded-full shrink-0"
                        style={{ backgroundColor: palette.dotColor }}
                        aria-hidden="true"
                      />
                      <span>
                        {categoryMeta.shortLabel} · {record.year}
                      </span>
                    </p>

                    <h3 className="font-display text-2xl font-semibold leading-tight text-[#171A1C] group-hover:text-[#C26D3A] transition-colors">
                      {record.commonName}
                      {record.nepaliName && (
                        <span className="ml-2 font-nepali text-xs font-normal text-[#C26D3A]">
                          {record.nepaliName}
                        </span>
                      )}
                    </h3>

                    <p className="font-display italic text-xs text-[#5A646B]">
                      {record.scientificName}
                    </p>

                    <p className="text-xs leading-relaxed text-[#3D454B] line-clamp-2 pt-0.5">
                      {record.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/[0.07] pt-3 text-xs">
                    <span className="text-[#5A646B] truncate pr-2">
                      {record.location}
                    </span>
                    <ChevronRight
                      className="size-4 shrink-0 text-[#C26D3A] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
