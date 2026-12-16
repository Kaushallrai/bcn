"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Info,
  List,
  Map as MapIcon,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  ALL_PROJECT_CATEGORIES,
  CONSERVATION_PROJECT_PINS,
  getProjectCategoryCounts,
  getProjectsForYear,
} from "@/data/projectMapData";
import { NEPAL_PROVINCES } from "@/data/nepalMapGeometry";
import {
  ProjectTimeline,
  type ProjectTimelineSelection,
} from "@/components/projects/ProjectTimeline";
import { PROJECT_MARKER_COLORS } from "@/components/projects/ProjectMapMarker";
import { MapZoomControls } from "@/components/birds/MapZoomControls";
import { ProjectNepalMap } from "@/components/projects/ProjectNepalMap";
import { ProjectListView } from "@/components/projects/ProjectListView";
import { ProjectSummaryMetrics } from "@/components/projects/ProjectSummaryMetrics";
import {
  PROJECT_CATEGORIES,
  type ConservationProjectPin,
  type ProjectCategory,
} from "@/types/projects";
import { cn } from "@/lib/utils";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.6;
const ZOOM_STEP = 0.4;

function subscribeMobileQuery(callback: () => void) {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function getIsMobileServerSnapshot() {
  return false;
}

gsap.registerPlugin(useGSAP);

export function ProjectExplorerClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlViewParam = searchParams.get("view");

  const sectionRef = useRef<HTMLElement>(null);
  const isMobileViewport = useSyncExternalStore(
    subscribeMobileQuery,
    getIsMobileSnapshot,
    getIsMobileServerSnapshot
  );
  const viewMode: "map" | "list" =
    urlViewParam === "list" || urlViewParam === "map"
      ? urlViewParam
      : isMobileViewport
        ? "list"
        : "map";
  const [selectedTimeline, setSelectedTimeline] =
    useState<ProjectTimelineSelection>("all");
  const [activeCategories, setActiveCategories] = useState<ProjectCategory[]>(
    ALL_PROJECT_CATEGORIES
  );
  const [selectedProvince, setSelectedProvince] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [infoOpen, setInfoOpen] = useState<boolean>(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [zoom, setZoom] = useState<number>(MIN_ZOOM);

  const filterMenuRef = useRef<HTMLDivElement>(null);

  const handleSetViewMode = useCallback(
    (nextMode: "map" | "list") => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("view", nextMode);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-projects-animate='header']", {
          y: -14,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-projects-animate='metrics']",
            {
              x: 20,
              opacity: 0,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            0.16
          )
          .from(
            "[data-projects-animate='controls']",
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
              clearProps: "transform,opacity",
            },
            0.22
          );
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (
        filterMenuRef.current &&
        !filterMenuRef.current.contains(e.target as Node)
      ) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const baseProjects = useMemo(() => {
    if (selectedTimeline === "all") return CONSERVATION_PROJECT_PINS;
    return getProjectsForYear(selectedTimeline);
  }, [selectedTimeline]);

  const visibleProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return baseProjects.filter((project) => {
      if (!activeCategories.includes(project.category)) return false;
      if (selectedProvince !== "all" && project.province !== selectedProvince) {
        return false;
      }
      if (query) {
        const hay = [
          project.title,
          project.shortSummary,
          project.location,
          project.province,
          ...project.targetBirds,
          project.partners ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [baseProjects, activeCategories, selectedProvince, search]);

  const counts = useMemo(
    () => getProjectCategoryCounts(visibleProjects),
    [visibleProjects]
  );

  const selectedProject: ConservationProjectPin | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return visibleProjects.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId, visibleProjects]);

  const selectionLabel =
    selectedTimeline === "all" ? "All Years" : String(selectedTimeline);

  const matchedYears = useMemo(() => {
    const years = Array.from(new Set(visibleProjects.map((p) => p.year)));
    return years.sort((a, b) => b - a);
  }, [visibleProjects]);

  const trimmedSearch = search.trim();

  const headline = trimmedSearch
    ? `"${trimmedSearch}" · ${visibleProjects.length} ${visibleProjects.length === 1 ? "project" : "projects"} (${selectionLabel})`
    : selectedTimeline === "all"
      ? `${counts.uniqueSpecies} focal bird species protected across ${counts.uniqueLocations} provinces.`
      : `BCN conservation actions and field milestones in ${selectedTimeline}.`;

  const activeFilterCount =
    (activeCategories.length < ALL_PROJECT_CATEGORIES.length ? 1 : 0) +
    (selectedProvince !== "all" ? 1 : 0);

  const hasAnyFilter =
    activeFilterCount > 0 ||
    selectedTimeline !== "all" ||
    trimmedSearch.length > 0;

  const handleResetAllFilters = useCallback(() => {
    setSelectedTimeline("all");
    setActiveCategories(ALL_PROJECT_CATEGORIES);
    setSelectedProvince("all");
    setSearch("");
    setSelectedProjectId(null);
  }, []);

  const handleLocateOnMap = useCallback(
    (project: ConservationProjectPin) => {
      setSelectedProjectId(project.id);
      handleSetViewMode("map");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [handleSetViewMode]
  );

  const handleSelectTimeline = useCallback((value: ProjectTimelineSelection) => {
    setSelectedTimeline(value);
    setSelectedProjectId(null);
  }, []);

  const handleToggleCategory = useCallback((category: ProjectCategory) => {
    setActiveCategories((prev) => {
      const exists = prev.includes(category);
      if (exists) {
        const next = prev.filter((c) => c !== category);
        return next.length === 0 ? ALL_PROJECT_CATEGORIES : next;
      }
      return [...prev, category];
    });
  }, []);

  const handleSelectProject = useCallback(
    (project: ConservationProjectPin | null) => {
      setSelectedProjectId(project ? project.id : null);
    },
    []
  );

  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 10) / 10));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 10) / 10));
  }, []);

  return (
    <main className="relative w-full bg-[#F5F2EB] text-[#131A16] pt-[74px] lg:pt-[84px]">
      {/* Conservation Atlas & Work List Section */}
      <section
        ref={sectionRef}
        aria-label="BCN Conservation Projects Explorer"
        className={cn(
          "relative flex w-full flex-col",
          viewMode === "map"
            ? "min-h-[680px] md:h-[calc(100svh-84px)] overflow-hidden"
            : "min-h-[calc(100svh-84px)]"
        )}
      >
        {/* Subtle Warm Archival Glows (Map Mode Only) */}
        {viewMode === "map" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[#E6D6BE]/55 blur-[120px]" />
            <div className="absolute -bottom-32 -right-20 h-[560px] w-[560px] rounded-full bg-[#DCE6DF]/55 blur-[130px]" />
          </div>
        )}

        {/* Top Floating Header Row */}
        <div
          data-projects-animate="header"
          className="relative z-40 shrink-0 px-5 sm:px-8 lg:px-10 pt-3 pb-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Top-Left Title + Info Tooltip */}
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-3xl sm:text-[34px] font-semibold tracking-[0.02em] leading-none text-[#171A1C]">
                Conservation Projects
              </h1>
              <span className="font-nepali text-sm sm:text-base text-[#C26D3A]">
                संरक्षण परियोजनाहरू
              </span>

              <div className="relative">
                <button
                  type="button"
                  aria-label="About BCN conservation projects map"
                  aria-expanded={infoOpen}
                  onClick={() => setInfoOpen((v) => !v)}
                  onMouseEnter={() => setInfoOpen(true)}
                  onMouseLeave={() => setInfoOpen(false)}
                  className="inline-flex size-6 items-center justify-center rounded-full text-[#5A646B] hover:text-[#C26D3A] transition-colors"
                >
                  <Info className="size-4" aria-hidden="true" />
                </button>

                {infoOpen && (
                  <div
                    role="tooltip"
                    className="absolute left-0 top-full mt-2 z-50 w-72 border border-black/10 bg-white p-4 text-xs leading-relaxed text-[#2A3136] shadow-[0_18px_40px_rgba(20,25,30,0.14)]"
                  >
                    <p className="font-semibold text-[#171A1C] mb-1">
                      BCN Field Conservation Atlas
                    </p>
                    <p>
                      Explore Bird Conservation Nepal&apos;s active programmes,
                      species recovery efforts, and field milestones across
                      Nepal. Click any pulsating pin to inspect the work and
                      focal birds protected.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Top-Right: Map/List Toggle + Search Input + Filter Dropdown */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Sliding Pill Toggle: Map / List */}
              <div
                role="tablist"
                aria-label="Projects view mode"
                className="relative inline-flex items-center rounded-full border border-[#131A16]/12 bg-[#FAF8F3]/90 p-1 shadow-[0_4px_16px_rgba(19,26,22,0.05)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "map"}
                  onClick={() => handleSetViewMode("map")}
                  className={cn(
                    "relative z-10 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors duration-200",
                    viewMode === "map"
                      ? "text-[#FAF8F3]"
                      : "text-[#4A554F] hover:text-[#131A16]"
                  )}
                >
                  {viewMode === "map" && (
                    <motion.span
                      layoutId="projects-view-pill"
                      transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#1E4733]"
                    />
                  )}
                  <MapIcon className="size-3.5" aria-hidden="true" />
                  <span>Map</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "list"}
                  onClick={() => handleSetViewMode("list")}
                  className={cn(
                    "relative z-10 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors duration-200",
                    viewMode === "list"
                      ? "text-[#FAF8F3]"
                      : "text-[#4A554F] hover:text-[#131A16]"
                  )}
                >
                  {viewMode === "list" && (
                    <motion.span
                      layoutId="projects-view-pill"
                      transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#1E4733]"
                    />
                  )}
                  <List className="size-3.5" aria-hidden="true" />
                  <span>List</span>
                  <span
                    className={cn(
                      "tabular-nums text-[12px]",
                      viewMode === "list"
                        ? "text-[#E09B52]"
                        : "text-[#58655E]"
                    )}
                  >
                    {visibleProjects.length}
                  </span>
                </button>
              </div>

              <div className="relative w-44 sm:w-56">
                <Search
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 size-4 text-[#6B747B]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search projects, places, or birds"
                  placeholder="Search project or bird..."
                  className="w-full border-0 border-b border-black/28 bg-transparent py-1.5 pl-6 pr-6 text-sm font-medium text-[#171A1C] placeholder:text-[#4A5359] focus:border-[#15803D] focus:outline-none transition-colors"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-[#6B747B] hover:text-[#171A1C]"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div ref={filterMenuRef} className="relative">
                <button
                  type="button"
                  aria-expanded={filterOpen}
                  onClick={() => setFilterOpen((v) => !v)}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-2.5 rounded-full border px-4 py-1.5 font-display text-[17px] font-medium shadow-[0_6px_20px_rgba(20,25,30,0.07)] backdrop-blur-md transition-all",
                    filterOpen || activeFilterCount > 0
                      ? "border-[#15803D]/40 bg-[#15803D] text-white hover:bg-[#166534]"
                      : "border-black/12 bg-white/88 text-[#171A1C] hover:bg-white hover:border-black/20"
                  )}
                >
                  <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                  <span>Filter</span>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/22 text-[11px] font-sans font-semibold leading-none text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {filterOpen && (
                  <div
                    data-lenis-prevent
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255, 253, 249, 0.96) 0%, rgba(244, 239, 230, 0.94) 100%)",
                      WebkitBackdropFilter: "blur(20px) saturate(160%)",
                      backdropFilter: "blur(20px) saturate(160%)",
                    }}
                    className="absolute right-0 top-full mt-3 z-50 w-[330px] sm:w-[368px] rounded-2xl border border-black/10 p-5 shadow-[0_24px_60px_rgba(15,28,34,0.18)] text-[#171A1C]"
                  >
                    {/* Popover Header */}
                    <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.08]">
                      <div>
                        <p className="font-display text-xl font-semibold leading-none text-[#171A1C]">
                          Filter Atlas
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#5A646B]">
                          Showing {visibleProjects.length} of{" "}
                          {baseProjects.length}{" "}
                          {baseProjects.length === 1 ? "project" : "projects"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFilterOpen(false)}
                        aria-label="Close filter menu"
                        className="inline-flex size-7 items-center justify-center rounded-full text-[#5A646B] hover:bg-black/[0.06] hover:text-[#171A1C] transition-colors"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Section 1: Conservation Focus */}
                    <div className="py-4 space-y-2.5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5A646B]">
                        Conservation Focus
                      </p>
                      <div className="space-y-1.5">
                        {ALL_PROJECT_CATEGORIES.map((cat) => {
                          const isActive = activeCategories.includes(cat);
                          const palette = PROJECT_MARKER_COLORS[cat];
                          return (
                            <button
                              key={cat}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => handleToggleCategory(cat)}
                              className={cn(
                                "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all border",
                                isActive
                                  ? "border-[#15803D]/25 bg-white shadow-[0_2px_10px_rgba(20,25,30,0.05)] text-[#171A1C]"
                                  : "border-transparent bg-black/[0.025] text-[#6B747B] hover:bg-white/70 hover:text-[#171A1C]"
                              )}
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <span
                                  className="size-2.5 rounded-full shrink-0"
                                  style={{
                                    backgroundColor: palette.dotColor,
                                    opacity: isActive ? 1 : 0.35,
                                  }}
                                  aria-hidden="true"
                                />
                                <span className="text-xs font-semibold">
                                  {PROJECT_CATEGORIES[cat].label}
                                </span>
                              </span>
                              <span
                                className={cn(
                                  "inline-flex size-4 items-center justify-center rounded-full transition-colors",
                                  isActive
                                    ? "bg-[#15803D] text-white"
                                    : "border border-black/15 bg-transparent"
                                )}
                              >
                                {isActive && (
                                  <Check
                                    className="size-2.5 stroke-[2.5]"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Section 2: Province Pill Grid */}
                    <div className="py-3.5 border-t border-black/[0.08] space-y-2.5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5A646B]">
                        Province
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProvince("all")}
                          className={cn(
                            "rounded-full px-3 py-1.5 text-xs font-medium transition-all border",
                            selectedProvince === "all"
                              ? "border-[#15803D] bg-[#15803D] text-white shadow-xs"
                              : "border-black/10 bg-white/80 text-[#2A3136] hover:border-black/25 hover:bg-white"
                          )}
                        >
                          All Provinces
                        </button>
                        {NEPAL_PROVINCES.map((prov) => {
                          const isSelected = selectedProvince === prov.name;
                          return (
                            <button
                              key={prov.code}
                              type="button"
                              onClick={() => setSelectedProvince(prov.name)}
                              className={cn(
                                "rounded-full px-3 py-1.5 text-xs font-medium transition-all border",
                                isSelected
                                  ? "border-[#15803D] bg-[#15803D] text-white shadow-xs"
                                  : "border-black/10 bg-white/80 text-[#2A3136] hover:border-black/25 hover:bg-white"
                              )}
                            >
                              {prov.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-3.5 border-t border-black/[0.08]">
                      <button
                        type="button"
                        disabled={activeFilterCount === 0}
                        onClick={() => {
                          setActiveCategories(ALL_PROJECT_CATEGORIES);
                          setSelectedProvince("all");
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A646B] hover:text-[#C26D3A] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        <RotateCcw className="size-3" aria-hidden="true" />
                        Reset all
                      </button>

                      <button
                        type="button"
                        onClick={() => setFilterOpen(false)}
                        className="rounded-full bg-[#171A1C] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D] transition-colors"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {viewMode === "map" ? (
            <motion.div
              key="projects-map-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-1 min-h-0 w-full flex-col"
            >
              {/* Left Vertical Year Timeline Rail (defaults to All) */}
              <ProjectTimeline
                selected={selectedTimeline}
                onSelect={handleSelectTimeline}
              />

              {/* Stable Nepal Conservation Map Stage */}
              <div className="relative z-10 flex-1 min-h-[460px] md:min-h-0 overflow-hidden">
                <ProjectNepalMap
                  selectionLabel={selectionLabel}
                  projects={visibleProjects}
                  allProjects={CONSERVATION_PROJECT_PINS}
                  selectedProject={selectedProject}
                  onSelectProject={handleSelectProject}
                  zoom={zoom}
                />
              </div>

              {/* Right-Middle Vertical Summary Metrics */}
              <div className="pointer-events-none absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20">
                <div className="pointer-events-auto">
                  <ProjectSummaryMetrics
                    selectionLabel={selectionLabel}
                    headline={headline}
                    searchQuery={trimmedSearch}
                    matchedYears={matchedYears}
                    onSelectYear={(yr) => handleSelectTimeline(yr)}
                    programmeCount={counts.programme}
                    speciesRecoveryCount={counts.speciesRecovery}
                    milestoneCount={counts.milestone}
                  />
                </div>
              </div>

              {/* Lower-Right Floating Zoom Capsule (+ / - only) */}
              <div
                data-projects-animate="controls"
                className="absolute right-6 lg:right-10 bottom-14 z-30"
              >
                <MapZoomControls
                  zoom={zoom}
                  minZoom={MIN_ZOOM}
                  maxZoom={MAX_ZOOM}
                  onZoomIn={handleZoomIn}
                  onZoomOut={handleZoomOut}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="projects-list-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <ProjectListView
                projects={visibleProjects}
                allProjects={CONSERVATION_PROJECT_PINS}
                totalCount={CONSERVATION_PROJECT_PINS.length}
                selectedTimeline={selectedTimeline}
                onSelectTimeline={handleSelectTimeline}
                selectedProvince={selectedProvince}
                searchQuery={trimmedSearch}
                hasActiveFilters={hasAnyFilter}
                onResetFilters={handleResetAllFilters}
                onLocateOnMap={handleLocateOnMap}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
