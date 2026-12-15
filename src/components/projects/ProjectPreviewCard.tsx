"use client";

import { useEffect } from "react";
import { ChevronRight, Newspaper, X } from "lucide-react";
import {
  MorphingDialog,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from "@/components/ui/morphing-dialog";
import { ProjectMorphingModalContent } from "@/components/projects/ProjectDetailModal";
import {
  PROJECT_CATEGORIES,
  type ConservationProjectPin,
} from "@/types/projects";

interface ProjectPreviewCardProps {
  project: ConservationProjectPin;
  allProjects: ConservationProjectPin[];
  isLocked: boolean;
  onClose: () => void;
  onSwitchProject: (project: ConservationProjectPin) => void;
}

export function ProjectPreviewCard({
  project,
  allProjects,
  isLocked,
  onClose,
  onSwitchProject,
}: ProjectPreviewCardProps) {
  useEffect(() => {
    if (!isLocked) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLocked, onClose]);

  const categoryMeta = PROJECT_CATEGORIES[project.category];
  const visibleBirds = project.targetBirds.slice(0, 2);
  const extraBirdsCount = project.targetBirds.length - visibleBirds.length;

  return (
    <aside
      aria-label={`${project.title} preview`}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-[400px] pt-5 pl-6"
    >
      <MorphingDialog
        transition={{
          type: "spring",
          bounce: 0.05,
          duration: 0.35,
        }}
      >
        {isLocked && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close project preview"
            className="absolute top-7 right-2.5 z-30 inline-flex size-6 items-center justify-center text-[#5A6660] hover:text-[#171A1C]"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        )}

        <MorphingDialogTrigger className="group block w-full text-left">
          {/* Protruding borderless square image */}
          <div className="absolute -left-6 -top-5 z-20 size-[108px] overflow-hidden bg-[#F2ECE2] shadow-[0_12px_28px_rgba(20,25,30,0.16)]">
            <MorphingDialogImage
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Minimal horizontal frosted-glass card */}
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.62) 0%, rgba(208, 225, 228, 0.5) 100%)",
              WebkitBackdropFilter: "blur(18px) saturate(180%)",
              backdropFilter: "blur(18px) saturate(180%)",
              boxShadow:
                "0 20px 50px rgba(15, 28, 34, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1px rgba(255, 255, 255, 0.65)",
            }}
            className="relative z-10 min-h-[140px] pl-[98px] pr-10 py-4 text-[#171A1C] space-y-1.5"
          >
            <MorphingDialogSubtitle className="text-[11px] font-medium text-[#4E5A55] truncate pr-4">
              {project.location.split(",")[0]} ·{" "}
              {project.period ?? project.year}
            </MorphingDialogSubtitle>

            <MorphingDialogTitle className="font-display text-[21px] font-semibold leading-[1.12] text-[#171A1C] group-hover:text-[#15803D] transition-colors line-clamp-2">
              {project.title}
            </MorphingDialogTitle>

            <p className="text-xs leading-snug text-[#2E3A35] line-clamp-1">
              {project.shortSummary}
            </p>

            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              {visibleBirds.map((bird) => (
                <span
                  key={bird}
                  className="inline-flex items-center rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-medium text-[#1F3A2E] border border-black/[0.06]"
                >
                  {bird}
                </span>
              ))}
              {extraBirdsCount > 0 && (
                <span className="text-[10px] font-semibold text-[#4E5A55]">
                  +{extraBirdsCount} more
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-0.5 text-[11px] font-semibold text-[#15803D]">
              <span>{categoryMeta.shortLabel}</span>
              {project.news.length > 0 && (
                <span className="inline-flex items-center gap-1 text-[#3D4B45]">
                  <Newspaper className="size-3" aria-hidden="true" />
                  {project.news.length}
                </span>
              )}
            </div>

            <span
              aria-hidden="true"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3D4B45] group-hover:text-[#15803D] group-hover:translate-x-0.5 transition-all"
            >
              <ChevronRight className="size-4 stroke-[1.75]" />
            </span>
          </div>
        </MorphingDialogTrigger>

        <ProjectMorphingModalContent
          project={project}
          allProjects={allProjects}
          onSwitchProject={onSwitchProject}
        />
      </MorphingDialog>
    </aside>
  );
}
