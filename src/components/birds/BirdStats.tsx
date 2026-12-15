"use client";

import { NATIONAL_CHECKLIST_STATS } from "@/types/birds";

interface BirdStatsProps {
  seenCount: number;
  conservationCount: number;
  extinctCount: number;
}

export function BirdStats({
  seenCount,
  conservationCount,
  extinctCount,
}: BirdStatsProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/62">
      <span>
        <strong className="font-medium text-[#A9F0D8] tabular-nums">
          {seenCount}
        </strong>{" "}
        seen
      </span>
      <span aria-hidden="true" className="text-white/25">
        ·
      </span>
      <span>
        <strong className="font-medium text-[#F3CA8E] tabular-nums">
          {conservationCount}
        </strong>{" "}
        conservation
      </span>
      <span aria-hidden="true" className="text-white/25">
        ·
      </span>
      <span>
        <strong className="font-medium text-[#F2ABA0] tabular-nums">
          {extinctCount}
        </strong>{" "}
        regionally extinct
      </span>
      <span aria-hidden="true" className="hidden lg:inline text-white/25">
        ·
      </span>
      <span className="hidden lg:inline text-white/48">
        {NATIONAL_CHECKLIST_STATS.totalSpeciesRecorded} species recorded in
        Nepal ({NATIONAL_CHECKLIST_STATS.checklistYear})
      </span>
    </div>
  );
}
