"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, RotateCcw } from "lucide-react";
import { PROJECT_TIMELINE_YEARS } from "@/data/projectMapData";
import {
  MorphingDialog,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from "@/components/ui/morphing-dialog";
import { ProjectMorphingModalContent } from "@/components/projects/ProjectDetailModal";
import { PROJECT_MARKER_COLORS } from "@/components/projects/ProjectMapMarker";
import type { ProjectTimelineSelection } from "@/components/projects/ProjectTimeline";
import {
  PROJECT_CATEGORIES,
  type ConservationProjectPin,
} from "@/types/projects";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ProjectListViewProps {
  projects: ConservationProjectPin[];
  allProjects: ConservationProjectPin[];
  totalCount: number;
  selectedTimeline: ProjectTimelineSelection;
  onSelectTimeline: (value: ProjectTimelineSelection) => void;
  selectedProvince: string;
  searchQuery: string;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onLocateOnMap: (project: ConservationProjectPin) => void;
}

const YEAR_OPTIONS: ProjectTimelineSelection[] = [
  "all",
  ...[...PROJECT_TIMELINE_YEARS].reverse(),
];

export function ProjectListView({
  projects,
  allProjects,
  totalCount,
  selectedTimeline,
  onSelectTimeline,
  selectedProvince,
  searchQuery,
  hasActiveFilters,
  onResetFilters,
  onLocateOnMap,
}: ProjectListViewProps) {
  const listContainerRef = useRef<HTMLElement>(null);

  const filterSignature = `${String(selectedTimeline)}-${selectedProvince}-${searchQuery}-${projects.length}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-project-row]", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: listContainerRef, dependencies: [filterSignature] }
  );

  const leadProject = projects.length >= 3 ? projects[0] : null;
  const ledgerProjects = leadProject ? projects.slice(1) : projects;

  return (
    <section
      ref={listContainerRef}
      aria-label="Conservation projects archive"
      className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-5 pb-24"
    >
      {/* Minimal Typographic Year Navigation & Quiet Count */}
      <div className="flex flex-col gap-4 border-b border-[#131A16]/12 pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by year"
          className="flex items-center gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {YEAR_OPTIONS.map((item) => {
            const isActive = selectedTimeline === item;
            return (
              <button
                key={String(item)}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectTimeline(item)}
                className={cn(
                  "relative shrink-0 pb-2 text-[13px] transition-colors tabular-nums",
                  isActive
                    ? "font-medium text-[#131A16]"
                    : "text-[#58655E] hover:text-[#131A16]"
                )}
              >
                <span>{item === "all" ? "All years" : item}</span>
                {isActive && (
                  <motion.span
                    layoutId="project-list-year-underline"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C87D32]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 pb-1.5 text-[13px] text-[#58655E]">
          <span className="tabular-nums">
            {projects.length === totalCount
              ? `${totalCount} initiatives`
              : `${projects.length} of ${totalCount} initiatives`}
            {selectedProvince !== "all" ? `, ${selectedProvince}` : ""}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-[#9A5828] hover:text-[#131A16] transition-colors"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {projects.length === 0 ? (
        <div className="py-24 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#131A16]">
            No projects match these filters
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#58655E]">
            {searchQuery
              ? `No records matched "${searchQuery}" for the current year, province, or category.`
              : "Try widening the year, province, or conservation focus."}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center gap-2 border-b border-[#131A16] pb-1 text-sm font-medium text-[#131A16] transition-colors hover:border-[#C87D32] hover:text-[#9A5828]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        </div>
      ) : (
        <div className="pt-10 sm:pt-12">
          {/* Lead Editorial Feature Spread */}
          {leadProject && (
            <article
              data-project-row
              className="group grid grid-cols-1 gap-8 pb-12 sm:pb-16 border-b border-[#131A16]/12 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="lg:col-span-7">
                <MorphingDialog
                  transition={{
                    type: "spring",
                    bounce: 0.04,
                    duration: 0.36,
                  }}
                >
                  <MorphingDialogTrigger className="relative block w-full overflow-hidden bg-[#EAE5D9] aspect-[16/10] text-left">
                    <MorphingDialogImage
                      src={leadProject.image}
                      alt={leadProject.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex size-9 items-center justify-center rounded-full bg-[#FAF8F3]/92 text-[#131A16] shadow-sm opacity-85 transition-all duration-300 group-hover:opacity-100 group-hover:bg-[#1E4733] group-hover:text-[#FAF8F3]"
                    >
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </MorphingDialogTrigger>

                  <ProjectMorphingModalContent
                    project={leadProject}
                    allProjects={allProjects}
                    onSwitchProject={onLocateOnMap}
                  />
                </MorphingDialog>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div className="flex items-center gap-2.5 text-[13px] text-[#58655E]">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        PROJECT_MARKER_COLORS[leadProject.category].dotColor,
                    }}
                  />
                  <span>
                    {PROJECT_CATEGORIES[leadProject.category].shortLabel}
                  </span>
                  <span aria-hidden="true" className="text-[#131A16]/25">
                    /
                  </span>
                  <span className="tabular-nums">
                    {leadProject.period ?? leadProject.year}
                  </span>
                  <span aria-hidden="true" className="text-[#131A16]/25">
                    /
                  </span>
                  <span>{leadProject.province}</span>
                </div>

                <MorphingDialog
                  transition={{
                    type: "spring",
                    bounce: 0.04,
                    duration: 0.36,
                  }}
                >
                  <MorphingDialogTrigger className="block text-left">
                    <MorphingDialogTitle className="font-display text-3xl sm:text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#131A16] transition-colors group-hover:text-[#1E4733]">
                      {leadProject.title}
                    </MorphingDialogTitle>
                    <MorphingDialogSubtitle className="mt-2 text-[13px] text-[#58655E]">
                      {leadProject.location}
                    </MorphingDialogSubtitle>
                  </MorphingDialogTrigger>

                  <ProjectMorphingModalContent
                    project={leadProject}
                    allProjects={allProjects}
                    onSwitchProject={onLocateOnMap}
                  />
                </MorphingDialog>

                <p className="text-[15px] leading-[1.7] text-[#2F3833] max-w-[52ch]">
                  {leadProject.shortSummary}
                </p>

                <div className="space-y-1.5 pt-1 text-[13px] text-[#58655E]">
                  <p>
                    <span className="text-[#131A16] font-medium">
                      Focal species:{" "}
                    </span>
                    <span className="font-display italic text-[15px] text-[#35403A]">
                      {leadProject.targetBirds.join(", ")}
                    </span>
                  </p>
                  {leadProject.partners && (
                    <p>
                      <span className="text-[#131A16] font-medium">
                        Partners:{" "}
                      </span>
                      {leadProject.partners}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MorphingDialog
                    transition={{
                      type: "spring",
                      bounce: 0.04,
                      duration: 0.36,
                    }}
                  >
                    <MorphingDialogTrigger className="group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#131A16]/25 bg-[#FAF8F3] px-4 py-2 text-[13px] font-medium text-[#131A16] transition-all duration-200 hover:border-[#1E4733] hover:bg-[#1E4733] hover:text-[#FAF8F3]">
                      <span>Read case study</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </MorphingDialogTrigger>

                    <ProjectMorphingModalContent
                      project={leadProject}
                      allProjects={allProjects}
                      onSwitchProject={onLocateOnMap}
                    />
                  </MorphingDialog>

                  <button
                    type="button"
                    onClick={() => onLocateOnMap(leadProject)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium text-[#4A554F] transition-colors duration-200 hover:bg-[#EAE5D9] hover:text-[#131A16]"
                  >
                    <MapPin className="size-3.5 text-[#9A5828]" aria-hidden="true" />
                    <span>Show on map</span>
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Minimal Monograph Rows */}
          <ul className="divide-y divide-[#131A16]/10">
            {ledgerProjects.map((project) => {
              const categoryMeta = PROJECT_CATEGORIES[project.category];
              const markerColor =
                PROJECT_MARKER_COLORS[project.category].dotColor;

              return (
                <li
                  key={project.id}
                  data-project-row
                  className="group -mx-4 sm:-mx-6 px-4 sm:px-6 py-8 sm:py-9 rounded-xl transition-colors duration-200 hover:bg-[#FAF8F3]"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
                    {/* Left Column: Quiet Year, Province, Category */}
                    <div className="lg:col-span-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 lg:flex-col lg:gap-1.5 pt-1">
                      <span className="text-[14px] font-medium text-[#131A16] tabular-nums">
                        {project.period ?? project.year}
                      </span>
                      <span className="text-[13px] text-[#58655E]">
                        {project.province} Province
                      </span>
                      <span className="inline-flex items-center gap-2 text-[12.5px] text-[#58655E] lg:pt-1">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: markerColor }}
                        />
                        {categoryMeta.shortLabel}
                      </span>
                    </div>

                    {/* Middle Column: Editorial Title, Summary, Species & Actions */}
                    <div className="lg:col-span-6 space-y-2.5">
                      <MorphingDialog
                        transition={{
                          type: "spring",
                          bounce: 0.04,
                          duration: 0.36,
                        }}
                      >
                        <MorphingDialogTrigger className="block text-left">
                          <MorphingDialogTitle className="font-display text-[26px] sm:text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-[#131A16] transition-colors group-hover:text-[#1E4733]">
                            {project.title}
                          </MorphingDialogTitle>
                          <MorphingDialogSubtitle className="mt-1 text-[13px] text-[#58655E]">
                            {project.location}
                          </MorphingDialogSubtitle>
                        </MorphingDialogTrigger>

                        <ProjectMorphingModalContent
                          project={project}
                          allProjects={allProjects}
                          onSwitchProject={onLocateOnMap}
                        />
                      </MorphingDialog>

                      <p className="text-[14.5px] leading-[1.68] text-[#323B36] max-w-[58ch]">
                        {project.shortSummary}
                      </p>

                      <p className="pt-0.5 text-[13px] text-[#58655E]">
                        <span className="font-display italic text-[14.5px] text-[#35403A]">
                          {project.targetBirds.join(", ")}
                        </span>
                        {project.partners ? ` · ${project.partners}` : ""}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <MorphingDialog
                          transition={{
                            type: "spring",
                            bounce: 0.04,
                            duration: 0.36,
                          }}
                        >
                          <MorphingDialogTrigger className="group/btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#131A16]/22 bg-[#FAF8F3] px-3.5 py-1.5 text-[13px] font-medium text-[#131A16] transition-all duration-200 hover:border-[#1E4733] hover:bg-[#1E4733] hover:text-[#FAF8F3]">
                            <span>View project</span>
                            <ArrowUpRight
                              className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </MorphingDialogTrigger>

                          <ProjectMorphingModalContent
                            project={project}
                            allProjects={allProjects}
                            onSwitchProject={onLocateOnMap}
                          />
                        </MorphingDialog>

                        <button
                          type="button"
                          onClick={() => onLocateOnMap(project)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-[#4A554F] transition-colors duration-200 hover:bg-[#EAE5D9] hover:text-[#131A16]"
                        >
                          <MapPin className="size-3.5 text-[#9A5828]" aria-hidden="true" />
                          <span>Show on map</span>
                        </button>
                      </div>
                    </div>

                    {/* Right Column: Clean Borderless Archival Photograph */}
                    <div className="lg:col-span-3">
                      <MorphingDialog
                        transition={{
                          type: "spring",
                          bounce: 0.04,
                          duration: 0.36,
                        }}
                      >
                        <MorphingDialogTrigger className="relative block w-full overflow-hidden rounded-md bg-[#EAE5D9] aspect-[16/10] text-left">
                          <MorphingDialogImage
                            src={project.image}
                            alt={project.imageAlt}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex size-8 items-center justify-center rounded-full bg-[#FAF8F3]/92 text-[#131A16] shadow-sm opacity-85 transition-all duration-300 group-hover:opacity-100 group-hover:bg-[#1E4733] group-hover:text-[#FAF8F3]"
                          >
                            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </MorphingDialogTrigger>

                        <ProjectMorphingModalContent
                          project={project}
                          allProjects={allProjects}
                          onSwitchProject={onLocateOnMap}
                        />
                      </MorphingDialog>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
