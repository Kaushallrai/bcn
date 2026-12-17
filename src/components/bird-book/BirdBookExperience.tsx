"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  BIRD_BOOK_SPECIES,
  TOTAL_BOOK_SPECIES,
} from "@/data/birdBookData";
import { BookLeftPage } from "@/components/bird-book/BookLeftPage";
import { BookRightPage } from "@/components/bird-book/BookRightPage";
import { DistributionMapInsert } from "@/components/bird-book/DistributionMapInsert";
import { SpeciesIndexSheet } from "@/components/bird-book/SpeciesIndexSheet";
import { VerticalBirdIndex } from "@/components/bird-book/VerticalBirdIndex";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FlipState {
  id: number;
  fromIndex: number;
  toIndex: number;
  direction: "next" | "prev";
  durationMs: number;
  isFastStep: boolean;
}

const SINGLE_TURN_MS = 360;
const LIST_STEP_MS = 75;
const LIST_FINAL_TURN_MS = 180;
const WHEEL_STEP_PX = 95;
const WHEEL_COOLDOWN_MS = 400;
const MAX_EXACT_CASCADE = 15;

const NOOP = () => {};

function normalizeWheelDelta(event: WheelEvent): number {
  const primary =
    Math.abs(event.deltaY) >= Math.abs(event.deltaX)
      ? event.deltaY
      : event.deltaX;
  if (event.deltaMode === 1) return primary * 32;
  if (event.deltaMode === 2) return primary * 400;
  return primary;
}

/**
 * Builds the sequence of page indices to flip through when jumping from
 * `from` to `to` via the species list or index.
 * - Up to 15 pages apart: flips every single intervening page sequentially.
 * - Larger jumps: flips through a smooth 10-step cascade landing on the final
 *   3 consecutive pages so the turn stays brisk yet visibly physical.
 */
function buildFlipPath(from: number, to: number): number[] {
  if (from === to) return [];
  const step = to > from ? 1 : -1;
  const distance = Math.abs(to - from);

  if (distance <= MAX_EXACT_CASCADE) {
    const path: number[] = [];
    for (let i = 1; i <= distance; i++) {
      path.push(from + step * i);
    }
    return path;
  }

  const path: number[] = [];
  const landingStart = to - step * 2;
  const earlySpan = Math.abs(landingStart - from);
  const earlySteps = 8;

  for (let i = 1; i < earlySteps; i++) {
    const candidate = from + step * Math.round((earlySpan * i) / earlySteps);
    if (
      candidate !== from &&
      candidate !== landingStart &&
      path[path.length - 1] !== candidate
    ) {
      path.push(candidate);
    }
  }

  if (path[path.length - 1] !== landingStart) path.push(landingStart);
  path.push(to - step);
  path.push(to);
  return path;
}

export function BirdBookExperience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isIndexOpen, setIsIndexOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const currentIndexRef = useRef(0);
  const flipStateRef = useRef<FlipState | null>(null);
  const flipQueueRef = useRef<number[]>([]);
  const flipIdRef = useRef(0);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollTurnRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelEventRef = useRef<number>(0);
  const isIndexOpenRef = useRef(false);

  useEffect(() => {
    isIndexOpenRef.current = isIndexOpen;
  }, [isIndexOpen]);

  // Single unified, GPU-composited entrance (all elements settle together as one frame)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bird-stage]", {
          scale: 0.97,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: sectionRef }
  );

  const displayIndex = flipState ? flipState.toIndex : currentIndex;
  const activeBird = BIRD_BOOK_SPECIES[displayIndex] ?? BIRD_BOOK_SPECIES[0];
  const isFirst = displayIndex === 0;
  const isLast = displayIndex === TOTAL_BOOK_SPECIES - 1;

  // Preload immediate neighbor species images for flicker-free page turns
  useEffect(() => {
    const neighborIndices = [displayIndex + 1, displayIndex - 1].filter(
      (idx) => idx >= 0 && idx < TOTAL_BOOK_SPECIES
    );
    const loaders: HTMLImageElement[] = [];

    for (const idx of neighborIndices) {
      const entry = BIRD_BOOK_SPECIES[idx];
      if (!entry) continue;
      const urls = new Set([
        entry.composition.leftHeroImage,
        entry.composition.rightHeroImage,
        entry.composition.panoramicImage,
      ]);
      for (const src of urls) {
        if (!src) continue;
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
        loaders.push(img);
      }
    }

    return () => {
      loaders.length = 0;
    };
  }, [displayIndex]);

  const clearFlipTimers = useCallback(() => {
    if (flipTimeoutRef.current) {
      clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
  }, []);

  const runNextQueuedFlip = useCallback(
    function executeNext(isListCascade: boolean) {
      const queue = flipQueueRef.current;
      if (queue.length === 0) return;

      const nextTarget = queue.shift()!;
      const fromIndex = currentIndexRef.current;

      if (nextTarget === fromIndex) {
        executeNext(isListCascade);
        return;
      }

      const remainingAfter = queue.length;
      const isFastStep = isListCascade && remainingAfter > 0;
      const durationMs = !isListCascade
        ? SINGLE_TURN_MS
        : remainingAfter === 0
          ? LIST_FINAL_TURN_MS
          : LIST_STEP_MS;

      const direction: "next" | "prev" = nextTarget > fromIndex ? "next" : "prev";
      const nextFlipId = ++flipIdRef.current;
      const nextFlip: FlipState = {
        id: nextFlipId,
        fromIndex,
        toIndex: nextTarget,
        direction,
        durationMs,
        isFastStep,
      };

      flipStateRef.current = nextFlip;
      setFlipState(nextFlip);

      flipTimeoutRef.current = setTimeout(() => {
        currentIndexRef.current = nextTarget;
        flipStateRef.current = null;
        setCurrentIndex(nextTarget);
        setFlipState(null);

        if (flipQueueRef.current.length > 0) {
          executeNext(isListCascade);
        }
      }, durationMs);
    },
    []
  );

  const turnToIndex = useCallback(
    (rawTarget: number, options?: { fromList?: boolean }) => {
      const targetIndex = Math.max(
        0,
        Math.min(TOTAL_BOOK_SPECIES - 1, rawTarget)
      );

      // Anchor from the currently settling page if a flip is mid-flight
      const startIndex = flipStateRef.current
        ? flipStateRef.current.toIndex
        : currentIndexRef.current;

      if (targetIndex === startIndex && flipQueueRef.current.length === 0) {
        return;
      }

      setIsMapOpen(false);
      clearFlipTimers();

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop =
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 1024px)").matches;

      if (prefersReduced || !isDesktop) {
        flipQueueRef.current = [];
        currentIndexRef.current = targetIndex;
        flipStateRef.current = null;
        setCurrentIndex(targetIndex);
        setFlipState(null);
        return;
      }

      // Commit the anchor page cleanly before launching the new turn/cascade
      currentIndexRef.current = startIndex;
      flipStateRef.current = null;
      setCurrentIndex(startIndex);
      setFlipState(null);

      const path = buildFlipPath(startIndex, targetIndex);
      if (path.length === 0) return;

      flipQueueRef.current = path;
      const isListCascade = Boolean(options?.fromList);
      runNextQueuedFlip(isListCascade);
    },
    [clearFlipTimers, runNextQueuedFlip]
  );

  const turnByStep = useCallback(
    (step: 1 | -1) => {
      // Never skip pages while a single turn is actively folding
      if (flipStateRef.current !== null || flipQueueRef.current.length > 0) {
        return;
      }
      const next = currentIndexRef.current + step;
      if (next < 0 || next >= TOTAL_BOOK_SPECIES) return;
      turnToIndex(next, { fromList: false });
    },
    [turnToIndex]
  );

  const handleToggleMap = useCallback(() => {
    setIsMapOpen((prev) => !prev);
  }, []);

  const handleCloseMap = useCallback(() => {
    setIsMapOpen(false);
  }, []);

  const handleSelectFromList = useCallback(
    (idx: number) => {
      turnToIndex(idx, { fromList: true });
    },
    [turnToIndex]
  );

  useEffect(() => {
    return () => {
      flipQueueRef.current = [];
      clearFlipTimers();
    };
  }, [clearFlipTimers]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    const applyOverflow = () => {
      if (mq.matches) {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
      } else {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      }
    };

    applyOverflow();
    mq.addEventListener("change", applyOverflow);
    return () => {
      mq.removeEventListener("change", applyOverflow);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  // Calm, one-page-at-a-time wheel handler over the book (never skips pages)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (isIndexOpenRef.current) return;
      if (!window.matchMedia("(min-width: 1024px)").matches) return;

      // Allow 100% native fast scrolling inside the right-side species list
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-bird-rail]")) return;

      event.preventDefault();

      // Ignore residual trackpad inertia while a page turn or cascade is in flight
      const now = performance.now();
      if (
        flipStateRef.current !== null ||
        flipQueueRef.current.length > 0 ||
        now - lastScrollTurnRef.current < WHEEL_COOLDOWN_MS
      ) {
        wheelAccumRef.current = 0;
        return;
      }

      const delta = normalizeWheelDelta(event);
      if (Math.abs(delta) < 1) return;

      if (
        now - lastWheelEventRef.current > 240 ||
        (wheelAccumRef.current !== 0 &&
          Math.sign(delta) !== Math.sign(wheelAccumRef.current))
      ) {
        wheelAccumRef.current = 0;
      }
      lastWheelEventRef.current = now;
      wheelAccumRef.current += delta;

      if (Math.abs(wheelAccumRef.current) >= WHEEL_STEP_PX) {
        const direction: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastScrollTurnRef.current = now;
        turnByStep(direction);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [turnByStep]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (isIndexOpenRef.current) return;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        turnByStep(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        turnByStep(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [turnByStep]);

  const baseLeftBird =
    flipState && flipState.direction === "prev"
      ? BIRD_BOOK_SPECIES[flipState.toIndex]
      : BIRD_BOOK_SPECIES[flipState ? flipState.fromIndex : currentIndex];

  const baseRightBird =
    flipState && flipState.direction === "next"
      ? BIRD_BOOK_SPECIES[flipState.toIndex]
      : BIRD_BOOK_SPECIES[flipState ? flipState.fromIndex : currentIndex];

  const flipFrontBird = flipState
    ? BIRD_BOOK_SPECIES[flipState.fromIndex]
    : null;
  const flipBackBird = flipState
    ? BIRD_BOOK_SPECIES[flipState.toIndex]
    : null;

  return (
    <section
      ref={sectionRef}
      data-lenis-prevent
      data-nav-theme="light"
      aria-label="Birds of Nepal Illustrated Monograph"
      className="relative min-h-svh lg:h-svh w-full overflow-x-hidden lg:overflow-hidden pt-[78px] pb-20 lg:pb-6 px-3 sm:px-5 lg:px-7 flex flex-col"
      style={{
        backgroundColor: "#E8E2D6",
        backgroundImage:
          "radial-gradient(ellipse 80% 72% at 46% 48%, #F5F1E8 0%, #E7E1D3 62%, #DAD2C1 100%)",
      }}
    >
      {/* UNIFIED STAGE WRAPPER (Single cohesive entrance) */}
      <div
        data-bird-stage
        className="mx-auto w-full max-w-[1444px] flex-1 min-h-0 flex flex-col"
      >
      {/* EDITORIAL HEADER ABOVE THE BOOK & LIST (no border line) */}
      <header className="relative z-30 w-full flex items-end justify-between gap-6 xl:gap-8 pb-3 shrink-0">
        {/* Left: Monograph Heading + Folio aligned above the Book */}
        <div className="flex-1 min-w-0 max-w-[1140px] flex items-end justify-between gap-4">
          <div className="flex items-baseline gap-3 min-w-0">
            <h2 className="font-display text-[22px] sm:text-[26px] font-medium uppercase leading-none tracking-[0.04em] text-ink truncate">
              Birds of Nepal
            </h2>
            <span className="hidden sm:inline font-nepali text-[14px] text-ochre shrink-0">
              नेपालका चराहरू
            </span>
          </div>

          <div
            key={activeBird.number}
            className="flex items-baseline gap-2.5 shrink-0 animate-[sheet-overlay-in_240ms_ease-out]"
          >
            <span className="hidden md:inline font-display italic text-[14.5px] text-ink/75 truncate max-w-[240px]">
              {activeBird.commonName}
            </span>
            <span
              aria-hidden="true"
              className="hidden md:inline-block h-2.5 w-px bg-ink/15"
            />
            <span className="font-mono text-[10px] tracking-[0.18em] text-ink/60 tabular-nums">
              {String(activeBird.number).padStart(2, "0")} / {TOTAL_BOOK_SPECIES}
            </span>
          </div>
        </div>

        {/* Right: Minimal Arrow Controls + Architectural Index Button aligned above the Scrollable List */}
        <div className="flex items-center justify-end gap-2 shrink-0 xl:w-[272px] pb-1">
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => turnByStep(-1)}
              disabled={isFirst}
              aria-label="Previous bird spread"
              className={cn(
                "cursor-pointer group inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/14 bg-paper/70 text-ink/80 transition-[color,background-color,border-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isFirst
                  ? "opacity-35 cursor-not-allowed"
                  : "hover:border-ink/40 hover:bg-paper hover:text-ink active:scale-95"
              )}
            >
              <ChevronLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => turnByStep(1)}
              disabled={isLast}
              aria-label="Next bird spread"
              className={cn(
                "cursor-pointer group inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/14 bg-paper/70 text-ink/80 transition-[color,background-color,border-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isLast
                  ? "opacity-35 cursor-not-allowed"
                  : "hover:border-ink/40 hover:bg-paper hover:text-ink active:scale-95"
              )}
            >
              <ChevronRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsIndexOpen(true)}
            aria-label={`Open ${TOTAL_BOOK_SPECIES} species index`}
            className="cursor-pointer group inline-flex h-9 xl:flex-1 items-center justify-between gap-2.5 rounded-full border border-ink/14 bg-paper/70 px-3.5 text-ink transition-[color,background-color,border-color,transform] duration-200 hover:border-ink/40 hover:bg-paper active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex flex-col gap-[3.5px] w-3.5"
              >
                <span className="block h-[1.25px] w-3.5 bg-ink/80" />
                <span className="block h-[1.25px] w-3.5 origin-left scale-x-[0.58] bg-ochre transition-transform duration-200 group-hover:scale-x-100" />
              </span>
              <span className="font-sans text-[11.5px] font-medium tracking-[0.02em] text-ink">
                Index
              </span>
            </span>
            <span className="font-mono text-[9.5px] tabular-nums text-ink/45 transition-colors group-hover:text-ink/75">
              {TOTAL_BOOK_SPECIES}
            </span>
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE: Lightweight Editorial Hardcover Book + Scrollable Species List */}
      <div className="relative z-20 w-full flex-1 min-h-0 flex items-center justify-center gap-6 xl:gap-8">
        {/* Clean Flat-Resting Book Stage (z-30 so fold-out map overlays cleanly above the right list) */}
        <div
          className="relative z-30 flex-1 lg:h-full lg:max-h-[760px] max-w-[1140px] flex items-center justify-center"
        >
          {/* Hardcover Linen Board (subtle, crisp, zero idle 3D tilt) */}
          <div className="relative w-full lg:h-full p-[6px] sm:p-[8px] rounded-[7px] bg-[#12261C] shadow-[0_20px_44px_-14px_rgba(19,26,22,0.28),0_4px_12px_rgba(19,26,22,0.12)] ring-1 ring-canopy/75">
            {/* Subtle Stepped Cotton-Rag Page Rim */}
            <div
              className="relative w-full lg:h-full bg-[#E3DDD1] px-[5px] sm:px-[7px] py-[2px] rounded-[5px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(19,26,22,0.1) 0px, rgba(19,26,22,0.1) 1px, rgba(255,253,248,0.55) 1px, rgba(255,253,248,0.55) 2.5px)",
              }}
            >
              {/* Open Two-Page Spread (no paint containment so fold-out map extends cleanly over the list) */}
              <div className="relative w-full lg:h-full [perspective:2000px] rounded-[4px] bg-paper">
                {/* Stationary Base Two-Page Spread */}
                <div className="grid w-full lg:h-full grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 divide-ink/12">
                  <div className="relative lg:h-full min-h-[540px] lg:min-h-0 min-w-0 overflow-hidden lg:rounded-l-[4px]">
                    <BookLeftPage bird={baseLeftBird} />
                  </div>

                  <div className="relative lg:h-full min-h-[540px] lg:min-h-0 min-w-0 overflow-hidden lg:rounded-r-[4px]">
                    <BookRightPage
                      bird={baseRightBird}
                      isMapOpen={isMapOpen}
                      onToggleMap={handleToggleMap}
                      onSelectSpecies={handleSelectFromList}
                    />
                  </div>
                </div>

                {/* Static Consistent Book Spine Shadow (z-40 above turning leaf so it never flickers) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-40 w-14"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(19,26,22,0) 0%, rgba(19,26,22,0.03) 30%, rgba(19,26,22,0.13) 47%, rgba(19,26,22,0.22) 50%, rgba(19,26,22,0.13) 53%, rgba(19,26,22,0.03) 70%, rgba(19,26,22,0) 100%)",
                  }}
                />

                {/* CLEAN 3D PAGE-TURN LEAF (zero-delay CSS keyframe sweep, no heavy shadow) */}
                {flipState && flipFrontBird && flipBackBird && (
                  <div
                    key={flipState.id}
                    aria-hidden="true"
                    className={cn(
                      "hidden lg:block pointer-events-none absolute top-0 bottom-0 z-30 w-1/2 will-change-transform [transform-style:preserve-3d]",
                      flipState.direction === "next"
                        ? "left-1/2 origin-left"
                        : "left-0 origin-right"
                    )}
                    style={{
                      animationName:
                        flipState.direction === "next"
                          ? "book-leaf-next"
                          : "book-leaf-prev",
                      animationDuration: `${flipState.durationMs}ms`,
                      animationTimingFunction: flipState.isFastStep
                        ? "linear"
                        : "cubic-bezier(0.25, 0.08, 0.22, 1)",
                      animationFillMode: "forwards",
                    }}
                  >
                    {/* Front face of turning leaf */}
                    <div
                      className={cn(
                        "absolute inset-0 overflow-hidden [backface-visibility:hidden]",
                        flipState.direction === "next"
                          ? "rounded-r-[4px]"
                          : "rounded-l-[4px]"
                      )}
                    >
                      {flipState.direction === "next" ? (
                        <BookRightPage
                          bird={flipFrontBird}
                          isMapOpen={false}
                          onToggleMap={NOOP}
                        />
                      ) : (
                        <BookLeftPage bird={flipFrontBird} />
                      )}
                    </div>

                    {/* Back face of turning leaf */}
                    <div
                      className={cn(
                        "absolute inset-0 overflow-hidden [backface-visibility:hidden]",
                        flipState.direction === "next"
                          ? "rounded-l-[4px]"
                          : "rounded-r-[4px]"
                      )}
                      style={{
                        transform:
                          flipState.direction === "next"
                            ? "rotateY(180deg)"
                            : "rotateY(-180deg)",
                      }}
                    >
                      {flipState.direction === "next" ? (
                        <BookLeftPage bird={flipBackBird} />
                      ) : (
                        <BookRightPage
                          bird={flipBackBird}
                          isMapOpen={false}
                          onToggleMap={NOOP}
                        />
                      )}
                    </div>
                  </div>
                )}

                {/* FOLD-OUT NEPAL DISTRIBUTION MAP PLATE (stays mounted at edge-on -90deg for instant 60fps unfold) */}
                <DistributionMapInsert
                  bird={activeBird}
                  isOpen={isMapOpen}
                  onClose={handleCloseMap}
                />
              </div>
            </div>
          </div>
        </div>

        {/* REDESIGNED SCROLLABLE SPECIES LIST (Desktop) */}
        <VerticalBirdIndex
          species={BIRD_BOOK_SPECIES}
          activeIndex={displayIndex}
          onSelect={handleSelectFromList}
          dimmed={isMapOpen}
          fastSync={Boolean(flipState && flipState.durationMs <= LIST_FINAL_TURN_MS)}
        />
      </div>
      </div>

      {/* SLIM, SINGLE-COLUMN SMOOTHLY ANIMATED SPECIES INDEX DRAWER */}
      <SpeciesIndexSheet
        open={isIndexOpen}
        onOpenChange={setIsIndexOpen}
        species={BIRD_BOOK_SPECIES}
        activeNumber={activeBird.number}
        onSelectSpecies={handleSelectFromList}
      />

      {/* MOBILE / TABLET STICKY BOTTOM NAVIGATION BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex lg:hidden items-center justify-between gap-2 border-t border-ink/12 bg-paper/95 backdrop-blur-md px-4 py-2.5">
        <button
          type="button"
          onClick={() => turnByStep(-1)}
          disabled={isFirst}
          aria-label="Previous species"
          className={cn(
            "cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/16 bg-parchment text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            isFirst ? "opacity-35 cursor-not-allowed" : "active:bg-canopy active:text-paper"
          )}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="text-center min-w-0">
          <p className="font-display text-sm font-medium text-ink truncate">
            {activeBird.commonName}
          </p>
          <p className="font-mono text-[9px] tracking-[0.16em] text-mist tabular-nums">
            {String(activeBird.number).padStart(2, "0")} / {TOTAL_BOOK_SPECIES}
          </p>
        </div>

        <button
          type="button"
          onClick={() => turnByStep(1)}
          disabled={isLast}
          aria-label="Next species"
          className={cn(
            "cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/16 bg-parchment text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            isLast ? "opacity-35 cursor-not-allowed" : "active:bg-canopy active:text-paper"
          )}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
