"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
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
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ProjectPopoverProps {
  project: ConservationProjectPin;
  allProjects: ConservationProjectPin[];
  anchorPercentX: number;
  anchorPercentY: number;
  onClose: () => void;
  onSwitchProject: (project: ConservationProjectPin) => void;
}

export function ProjectPopover({
  project,
  allProjects,
  anchorPercentX,
  anchorPercentY,
  onClose,
  onSwitchProject,
}: ProjectPopoverProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const openLeft = anchorPercentX > 52;
  const openAbove = anchorPercentY > 68;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, x: openLeft ? 12 : -12 },
          { opacity: 1, x: 0, duration: 0.32, ease: "power3.out" }
        );
      });
    },
    { scope: cardRef, dependencies: [project.id] }
  );

  const categoryMeta = PROJECT_CATEGORIES[project.category];
  const visibleBirds = project.targetBirds.slice(0, 3);
  const extraBirdsCount = project.targetBirds.length - visibleBirds.length;

  return (
    <div
      role="region"
      aria-label={`${project.title} conservation summary`}
      style={{
        left: `${Math.min(Math.max(anchorPercentX, 8), 92)}%`,
        top: `${Math.min(Math.max(anchorPercentY, 14), 86)}%`,
      }}
      className={cn(
        "hidden md:block absolute z-40 w-[540px]",
        openLeft ? "-translate-x-[calc(100%+18px)]" : "translate-x-[18px]",
        openAbove ? "-translate-y-[82%]" : "-translate-y-1/2"
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <MorphingDialog
        transition={{
          type: "spring",
          bounce: 0.05,
          duration: 0.35,
        }}
      >
        <div ref={cardRef} className="relative pt-4 pl-6">
          {/* Close popover X button (outside MorphingDialogTrigger so it doesn't open modal) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close project popover"
            className="absolute top-6 right-2.5 z-30 inline-flex size-6 items-center justify-center text-[#5A6660] hover:text-[#171A1C] transition-colors"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>

          <MorphingDialogTrigger className="group block w-full text-left">
            {/* Protruding square project image (morphs into modal hero) */}
            <div className="absolute -left-6 -top-4 z-20 size-[112px] overflow-hidden bg-[#F2ECE2] shadow-[0_12px_28px_rgba(20,25,30,0.16)]">
              <MorphingDialogImage
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Minimal, wide, low-profile frosted-glass card */}
            <div
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.66) 0%, rgba(208, 225, 228, 0.52) 100%)",
                WebkitBackdropFilter: "blur(18px) saturate(180%)",
                backdropFilter: "blur(18px) saturate(180%)",
                boxShadow:
                  "0 20px 48px rgba(15, 28, 34, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1px rgba(255, 255, 255, 0.65)",
              }}
              className="relative z-10 min-h-[126px] pl-[104px] pr-10 py-4 text-[#171A1C] space-y-1.5"
            >
              {/* 1. Location · Period · Category */}
              <MorphingDialogSubtitle className="text-[11px] font-medium text-[#4A5651] truncate pr-5">
                {project.location.split(",")[0]} ·{" "}
                {project.period ?? project.year} ·{" "}
                <span className="font-semibold text-[#15803D]">
                  {categoryMeta.shortLabel}
                </span>
              </MorphingDialogSubtitle>

              {/* 2. Conservation work title */}
              <MorphingDialogTitle className="font-display text-[22px] font-semibold leading-[1.1] text-[#171A1C] group-hover:text-[#15803D] transition-colors truncate pr-4">
                {project.title}
              </MorphingDialogTitle>

              {/* 3. Concise 1-line summary */}
              <p className="text-xs leading-snug text-[#2E3A35] line-clamp-1 pr-3">
                {project.shortSummary}
              </p>

              {/* 4. Target bird(s) + news count on one clean row */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1 min-w-0">
                  {visibleBirds.map((bird) => (
                    <span
                      key={bird}
                      className="inline-flex items-center rounded-full bg-white/78 px-2 py-0.5 text-[10.5px] font-medium text-[#1F3A2E] border border-black/[0.06]"
                    >
                      {bird}
                    </span>
                  ))}
                  {extraBirdsCount > 0 && (
                    <span className="text-[10.5px] font-semibold text-[#4E5A55]">
                      +{extraBirdsCount}
                    </span>
                  )}
                </div>

                {project.news.length > 0 && (
                  <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-[#3D4B45]">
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
        </div>

        {/* Morphing Hermitage Museum-Editorial Modal */}
        <ProjectMorphingModalContent
          project={project}
          allProjects={allProjects}
          onSwitchProject={onSwitchProject}
        />
      </MorphingDialog>
    </div>
  );
}
