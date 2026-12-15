"use client";

import {
  ChevronLeft,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { KEY_PROTECTED_AREAS } from "@/data/birdExplorerData";
import type {
  ElevationBand,
  IucnStatus,
  ProtectedAreaId,
  ResidencyStatus,
} from "@/types/birds";
import { cn } from "@/lib/utils";

export interface SidebarFilterState {
  search: string;
  redList: IucnStatus[];
  elevationBands: ElevationBand[];
  residencies: ResidencyStatus[];
  focusedIba: ProtectedAreaId | null;
}

interface BirdFilterSidebarProps {
  filters: SidebarFilterState;
  desktopOpen: boolean;
  mobileOpen: boolean;
  onToggleDesktop: () => void;
  onCloseMobile: () => void;
  onChangeSearch: (value: string) => void;
  onToggleRedList: (status: IucnStatus) => void;
  onToggleElevation: (band: ElevationBand) => void;
  onToggleResidency: (residency: ResidencyStatus) => void;
  onSelectIba: (iba: ProtectedAreaId) => void;
  onResetAll: () => void;
  activeCount: number;
}

const RED_LIST_OPTIONS: { code: IucnStatus; label: string; dot: string }[] = [
  { code: "CR", label: "CR", dot: "#E05A4F" },
  { code: "EN", label: "EN", dot: "#E05A4F" },
  { code: "VU", label: "VU", dot: "#D9A05B" },
  { code: "NT", label: "NT", dot: "#4FB88A" },
  { code: "LC", label: "LC", dot: "#8AA69A" },
  { code: "RE", label: "RE", dot: "#E05A4F" },
];

const ELEVATION_OPTIONS: { id: ElevationBand; label: string; range: string }[] =
  [
    { id: "terai", label: "Terai & Wetlands", range: "< 500 m" },
    { id: "mid-hills", label: "Mid-Hills", range: "500 to 3,000 m" },
    { id: "high-himalayas", label: "High Himalayas", range: "3,000 m+" },
  ];

const RESIDENCY_OPTIONS: ResidencyStatus[] = [
  "Resident",
  "Winter Visitor",
  "Summer Visitor",
  "Altitudinal Migrant",
];

function FilterContent({
  filters,
  onChangeSearch,
  onToggleRedList,
  onToggleElevation,
  onToggleResidency,
  onSelectIba,
  onResetAll,
  activeCount,
}: Omit<
  BirdFilterSidebarProps,
  "desktopOpen" | "mobileOpen" | "onToggleDesktop" | "onCloseMobile"
>) {
  return (
    <div
      data-lenis-prevent
      className="flex-1 overflow-y-auto px-4 py-4 space-y-5 [scrollbar-width:thin] [scrollbar-color:#354F44_transparent]"
    >
      {/* 1. Quick Search */}
      <div className="space-y-1.5">
        <label
          htmlFor="bird-explorer-search"
          className="block text-[11px] font-medium tracking-[0.06em] uppercase text-[#8AA69A]"
        >
          Search Species
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[#6E8278]"
            aria-hidden="true"
          />
          <input
            id="bird-explorer-search"
            type="text"
            value={filters.search}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="English, नेपाली, or Latin..."
            className="w-full rounded-full border border-[#354F44] bg-[#101B16] py-2 pl-9 pr-8 text-xs text-[#F4F3EE] placeholder:text-[#6E8278] focus:border-[#D9A05B] focus:outline-none transition-colors"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChangeSearch("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8AA69A] hover:text-white"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Nepal Red List Status */}
      <div className="space-y-2">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#8AA69A]">
          Nepal Red List Status
        </p>
        <div className="flex flex-wrap gap-1.5">
          {RED_LIST_OPTIONS.map((item) => {
            const isActive = filters.redList.includes(item.code);
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={isActive}
                onClick={() => onToggleRedList(item.code)}
                className={cn(
                  "inline-flex min-h-[30px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "border-[#D9A05B] bg-[#1F5A3F] text-[#FAF8F3]"
                    : "border-[#354F44] bg-[#101B16]/80 text-[#8AA69A] hover:border-[#8AA69A]/60 hover:text-[#F4F3EE]"
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: item.dot }}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Elevation / Habitat Zone */}
      <div className="space-y-2">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#8AA69A]">
          Elevation &amp; Habitat
        </p>
        <div className="flex flex-col gap-1.5">
          {ELEVATION_OPTIONS.map((band) => {
            const isActive = filters.elevationBands.includes(band.id);
            return (
              <button
                key={band.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onToggleElevation(band.id)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors",
                  isActive
                    ? "border-[#D9A05B] bg-[#1F5A3F]/85 text-[#FAF8F3]"
                    : "border-[#354F44]/80 bg-[#101B16]/70 text-[#B8C9C1] hover:border-[#8AA69A]/50 hover:text-white"
                )}
              >
                <span className="font-medium">{band.label}</span>
                <span
                  className={cn(
                    "text-[11px]",
                    isActive ? "text-[#F4F3EE]/80" : "text-[#6E8278]"
                  )}
                >
                  {band.range}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Residency / Season */}
      <div className="space-y-2">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#8AA69A]">
          Residency &amp; Season
        </p>
        <div className="flex flex-wrap gap-1.5">
          {RESIDENCY_OPTIONS.map((residency) => {
            const isActive = filters.residencies.includes(residency);
            return (
              <button
                key={residency}
                type="button"
                aria-pressed={isActive}
                onClick={() => onToggleResidency(residency)}
                className={cn(
                  "min-h-[30px] rounded-full border px-2.5 py-1 text-xs transition-colors",
                  isActive
                    ? "border-[#D9A05B] bg-[#1F5A3F] text-[#FAF8F3]"
                    : "border-[#354F44] bg-[#101B16]/80 text-[#8AA69A] hover:border-[#8AA69A]/60 hover:text-[#F4F3EE]"
                )}
              >
                {residency}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Key Protected Areas / IBAs (Quick-Zoom) */}
      <div className="space-y-2">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#8AA69A]">
          Protected Areas &amp; IBAs
        </p>
        <div className="flex flex-wrap gap-1.5">
          {KEY_PROTECTED_AREAS.map((iba) => {
            const isFocused = filters.focusedIba === iba.id;
            return (
              <button
                key={iba.id}
                type="button"
                aria-pressed={isFocused}
                onClick={() => onSelectIba(iba.id)}
                className={cn(
                  "inline-flex min-h-[30px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors",
                  isFocused
                    ? "border-[#D9A05B] bg-[#1F5A3F] text-[#FAF8F3]"
                    : "border-[#354F44] bg-[#101B16]/80 text-[#8AA69A] hover:border-[#D9A05B]/60 hover:text-[#F4F3EE]"
                )}
              >
                <MapPin
                  className={cn(
                    "size-3 shrink-0",
                    isFocused ? "text-[#D9A05B]" : "text-[#6E8278]"
                  )}
                  aria-hidden="true"
                />
                <span>{iba.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeCount > 0 && (
        <div className="pt-2 border-t border-[#354F44]/60">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D9A05B]/55 py-2 text-xs font-medium text-[#D9A05B] hover:bg-[#D9A05B]/12 transition-colors"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>Reset all filters ({activeCount})</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function BirdFilterSidebar(props: BirdFilterSidebarProps) {
  const { desktopOpen, mobileOpen, onToggleDesktop, onCloseMobile, activeCount } =
    props;

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="Species and habitat filters"
        className={cn(
          "hidden lg:flex flex-col shrink-0 border-r border-[#354F44]/55 bg-[#0B1310]/85 backdrop-blur-md transition-all duration-300 z-20",
          desktopOpen ? "w-[272px] xl:w-[292px]" : "w-[52px]"
        )}
      >
        <div
          className={cn(
            "flex items-center border-b border-[#354F44]/50 px-3 py-3",
            desktopOpen ? "justify-between" : "justify-center"
          )}
        >
          {desktopOpen && (
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="size-3.5 text-[#D9A05B]"
                aria-hidden="true"
              />
              <span className="font-display text-lg font-medium text-[#FAF8F3]">
                Filters
              </span>
              {activeCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#1F5A3F] border border-[#D9A05B]/60 text-[10px] font-semibold text-[#FAF8F3]">
                  {activeCount}
                </span>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleDesktop}
            aria-label={desktopOpen ? "Collapse filters" : "Expand filters"}
            title={desktopOpen ? "Collapse filters" : "Open filters"}
            className="inline-flex size-8 items-center justify-center rounded-full border border-[#354F44] bg-[#101B16] text-[#8AA69A] hover:border-[#D9A05B]/70 hover:text-white transition-colors"
          >
            {desktopOpen ? (
              <ChevronLeft className="size-4" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {desktopOpen && <FilterContent {...props} />}
      </aside>

      {/* Mobile / Tablet Slide-over Filter Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Species filters"
            className="relative z-10 flex h-full w-[86vw] max-w-[320px] flex-col border-r border-[#354F44] bg-[#0B1310] text-[#FAF8F3] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#354F44]/60 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="size-4 text-[#D9A05B]"
                  aria-hidden="true"
                />
                <span className="font-display text-xl font-medium">
                  Filters
                </span>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="inline-flex size-8 items-center justify-center rounded-full border border-[#354F44] text-[#8AA69A] hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <FilterContent
              {...props}
              onSelectIba={(iba) => {
                props.onSelectIba(iba);
                onCloseMobile();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
