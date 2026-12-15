"use client";

import { Minus, Plus } from "lucide-react";

interface MapZoomControlsProps {
  zoom: number;
  minZoom: number;
  maxZoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom?: () => void;
}

export function MapZoomControls({
  zoom,
  minZoom,
  maxZoom,
  onZoomIn,
  onZoomOut,
}: MapZoomControlsProps) {
  const canZoomIn = zoom < maxZoom - 0.01;
  const canZoomOut = zoom > minZoom + 0.01;

  return (
    <div
      aria-label="Map zoom controls"
      className="flex flex-col items-center gap-2"
    >
      <div className="flex flex-col items-center rounded-full border border-black/[0.08] bg-white/88 backdrop-blur-xl p-1 shadow-[0_8px_28px_rgba(20,25,30,0.08)]">
        <button
          type="button"
          onClick={onZoomIn}
          disabled={!canZoomIn}
          aria-label="Zoom in on Nepal map"
          className="flex size-9 items-center justify-center rounded-full text-[#171A1C]/80 hover:bg-[#F4EFE6] hover:text-[#171A1C] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <Plus className="size-4 stroke-[1.75]" aria-hidden="true" />
        </button>

        <span aria-hidden="true" className="my-0.5 h-px w-4 bg-black/[0.08]" />

        <button
          type="button"
          onClick={onZoomOut}
          disabled={!canZoomOut}
          aria-label="Zoom out on Nepal map"
          className="flex size-9 items-center justify-center rounded-full text-[#171A1C]/80 hover:bg-[#F4EFE6] hover:text-[#171A1C] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <Minus className="size-4 stroke-[1.75]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
