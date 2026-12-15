"use client";

import { CATEGORY_MARKER_COLORS } from "@/components/birds/MapMarker";
import type { RecordCategory } from "@/types/birds";
import { cn } from "@/lib/utils";

interface BirdFiltersProps {
  activeCategories: RecordCategory[];
  onToggleCategory: (category: RecordCategory) => void;
  onClearFilters: () => void;
  counts: {
    seen: number;
    conservation: number;
    extinct: number;
  };
}

const FILTER_ITEMS: { id: RecordCategory; label: string }[] = [
  { id: "seen", label: "Seen" },
  { id: "conservation", label: "Conservation" },
  { id: "extinct", label: "Extinct" },
];

export function BirdFilters({
  activeCategories,
  onToggleCategory,
  onClearFilters,
  counts,
}: BirdFiltersProps) {
  const hasSubsetActive =
    activeCategories.length > 0 && activeCategories.length < 3;

  return (
    <div
      role="group"
      aria-label="Filter bird records by category"
      className="flex flex-wrap items-center gap-1.5"
    >
      {FILTER_ITEMS.map(({ id, label }) => {
        const isActive = activeCategories.includes(id);
        const palette = CATEGORY_MARKER_COLORS[id];
        const count = counts[id];

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onToggleCategory(id)}
            className={cn(
              "inline-flex min-h-[34px] items-center gap-2 rounded-full border px-3 py-1 text-xs transition-all duration-200",
              isActive
                ? "border-black/[0.08] bg-white text-[#171A1C] shadow-[0_2px_10px_rgba(20,25,30,0.06)]"
                : "border-transparent bg-transparent text-[#7B848B] hover:bg-white/60 hover:text-[#171A1C]"
            )}
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full shrink-0 transition-opacity"
              style={{
                backgroundColor: palette.dotColor,
                opacity: isActive ? 1 : 0.35,
              }}
            />
            <span className="font-medium whitespace-nowrap">{label}</span>
            <span className="text-[11px] tabular-nums text-[#7B848B]">
              {count}
            </span>
          </button>
        );
      })}

      {hasSubsetActive && (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex min-h-[34px] items-center px-2 text-xs font-medium text-[#C26D3A] hover:text-[#171A1C] transition-colors"
        >
          All
        </button>
      )}
    </div>
  );
}
