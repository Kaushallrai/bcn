"use client";

import type { ExplorerViewMode } from "@/types/birds";
import { cn } from "@/lib/utils";

interface MapViewToggleProps {
  viewMode: ExplorerViewMode;
  onChangeView: (mode: ExplorerViewMode) => void;
}

export function MapViewToggle({ viewMode, onChangeView }: MapViewToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="Switch between Map and List view"
      className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/92 p-1 shadow-[0_8px_28px_rgba(20,25,30,0.08)] backdrop-blur-md transform-gpu"
    >
      <button
        type="button"
        role="tab"
        aria-selected={viewMode === "map"}
        onClick={() => onChangeView("map")}
        className={cn(
          "inline-flex min-h-[38px] items-center gap-2 rounded-full px-5 py-1.5 font-display text-[17px] font-medium tracking-[0.02em] transition-colors duration-200",
          viewMode === "map"
            ? "bg-[#E9F5EE] text-[#14532D] hover:bg-[#DCF0E4]"
            : "bg-transparent text-[#3D454B] hover:bg-[#F4EFE6] hover:text-[#171A1C]"
        )}
      >
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-[#16A34A]"
        />
        <span>Map</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={viewMode === "list"}
        onClick={() => onChangeView("list")}
        className={cn(
          "inline-flex min-h-[38px] items-center gap-2 rounded-full px-5 py-1.5 font-display text-[17px] font-medium tracking-[0.02em] transition-colors duration-200",
          viewMode === "list"
            ? "bg-[#E9F5EE] text-[#14532D] hover:bg-[#DCF0E4]"
            : "bg-transparent text-[#3D454B] hover:bg-[#F4EFE6] hover:text-[#171A1C]"
        )}
      >
        <span aria-hidden="true" className="inline-flex items-center gap-[2px]">
          <span
            className={cn(
              "h-3 w-[1.5px] rounded-full",
              viewMode === "list" ? "bg-[#14532D]" : "bg-[#3D454B]"
            )}
          />
          <span
            className={cn(
              "h-3 w-[1.5px] rounded-full",
              viewMode === "list" ? "bg-[#14532D]" : "bg-[#3D454B]"
            )}
          />
          <span
            className={cn(
              "h-3 w-[1.5px] rounded-full",
              viewMode === "list" ? "bg-[#14532D]" : "bg-[#3D454B]"
            )}
          />
        </span>
        <span>List</span>
      </button>
    </div>
  );
}
