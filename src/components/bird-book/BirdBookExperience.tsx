"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import {
  BIRD_BOOK_SPECIES,
  TOTAL_BOOK_SPECIES,
} from "@/data/birdBookData";
import { BookLeftPage } from "@/components/bird-book/BookLeftPage";
import { BookRightPage } from "@/components/bird-book/BookRightPage";
import { DistributionMapInsert } from "@/components/bird-book/DistributionMapInsert";
import { VerticalBirdIndex } from "@/components/bird-book/VerticalBirdIndex";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface FlipState {
  fromIndex: number;
  toIndex: number;
  direction: "next" | "prev";
  started: boolean;
}

const FLIP_DURATION_MS = 560;
const WHEEL_COOLDOWN_MS = 620;

export function BirdBookExperience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const lastWheelTimeRef = useRef<number>(0);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);

  const displayIndex = flipState ? flipState.toIndex : currentIndex;
  const activeBird = BIRD_BOOK_SPECIES[displayIndex] ?? BIRD_BOOK_SPECIES[0];

  const turnToIndex = useCallback(
    (rawTarget: number) => {
      const targetIndex =
        ((rawTarget % TOTAL_BOOK_SPECIES) + TOTAL_BOOK_SPECIES) %
        TOTAL_BOOK_SPECIES;

      if (targetIndex === currentIndex || flipState !== null) return;

      setIsMapOpen(false);

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        setCurrentIndex(targetIndex);
        return;
      }

      const direction: "next" | "prev" =
        targetIndex > currentIndex ||
        (currentIndex === TOTAL_BOOK_SPECIES - 1 && targetIndex === 0)
          ? "next"
          : "prev";

      setFlipState({
        fromIndex: currentIndex,
        toIndex: targetIndex,
        direction,
        started: false,
      });

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setFlipState((prev) => (prev ? { ...prev, started: true } : null));
        });
      });

      flipTimeoutRef.current = setTimeout(() => {
        setCurrentIndex(targetIndex);
        setFlipState(null);
      }, FLIP_DURATION_MS + 30);
    },
    [currentIndex, flipState]
  );

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Lock body scroll on this pinned single-viewport page
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  // Wheel anywhere on the pinned page turns the encyclopedia spread & syncs the vertical index
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (isIndexOpen) return;
      event.preventDefault();

      const now = performance.now();
      if (now - lastWheelTimeRef.current < WHEEL_COOLDOWN_MS) return;

      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;

      if (Math.abs(delta) < 16) return;

      lastWheelTimeRef.current = now;
      if (delta > 0) {
        turnToIndex(currentIndex + 1);
      } else {
        turnToIndex(currentIndex - 1);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [currentIndex, isIndexOpen, turnToIndex]);

  // Keyboard navigation (Arrow keys turn spreads)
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
      if (isIndexOpen) return;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        turnToIndex(currentIndex + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        turnToIndex(currentIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentIndex, isIndexOpen, turnToIndex]);

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BIRD_BOOK_SPECIES;
    return BIRD_BOOK_SPECIES.filter(
      (species) =>
        species.commonName.toLowerCase().includes(q) ||
        species.scientificName.toLowerCase().includes(q) ||
        species.family.toLowerCase().includes(q) ||
        species.nepaliName.includes(q) ||
        String(species.number).padStart(2, "0").includes(q)
    );
  }, [searchQuery]);

  // Determine which species renders on the stationary left & right base pages during a 3D turn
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
      aria-label="Birds of Nepal Illustrated Encyclopedia"
      className="relative h-svh w-full overflow-hidden bg-[radial-gradient(ellipse_at_45%_48%,#5C5D59_0%,#4B4C49_55%,#3B3C39_100%)] pt-[74px] pb-4 px-3 sm:px-5 lg:px-7 flex flex-col"
    >
      {/* Top-right ONLY control: Explore All Birds */}
      <div className="relative z-30 flex items-center justify-end pb-2 shrink-0">
        <Sheet open={isIndexOpen} onOpenChange={setIsIndexOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex items-center gap-2 border border-white/25 bg-[#1A2E25]/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAF8F4] transition-colors hover:border-[#DFB55B] hover:bg-[#13241C]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#DFB55B]" aria-hidden="true" />
              <span>Explore All Birds</span>
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            data-lenis-prevent
            className="w-full sm:max-w-md bg-[#FAF8F4] text-[#171A18] border-l border-[#171A18]/15 flex flex-col p-0"
          >
            <SheetHeader className="px-6 pt-6 pb-4 border-b border-[#171A18]/12">
              <SheetTitle className="font-display text-2xl font-semibold text-[#151816]">
                101 Birds of Nepal
              </SheetTitle>
              <SheetDescription className="font-sans text-xs text-[#555E58]">
                Select any species to turn directly to its encyclopedia spread.
              </SheetDescription>

              <div className="relative mt-3">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#58655E]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search English, Nepali, scientific name, or family..."
                  aria-label="Search 101 bird species"
                  className="w-full border border-[#171A18]/20 bg-white py-2 pl-8 pr-3 font-sans text-xs text-[#171A18] placeholder:text-[#58655E]/70 focus:border-[#9C5221] focus:outline-none"
                />
              </div>
            </SheetHeader>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-4 py-3 space-y-1"
            >
              {filteredSpecies.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[#58655E]">
                  No species match &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                filteredSpecies.map((species) => {
                  const isActive = species.number === activeBird.number;
                  return (
                    <button
                      key={species.slug}
                      type="button"
                      onClick={() => {
                        setIsIndexOpen(false);
                        turnToIndex(species.number - 1);
                      }}
                      className={cn(
                        "w-full flex items-baseline justify-between gap-3 px-3 py-2 text-left transition-colors border-b border-[#171A18]/8",
                        isActive
                          ? "bg-[#1A2E25] text-[#FAF8F4]"
                          : "hover:bg-[#EAE4D7]/70 text-[#171A18]"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span
                            className={cn(
                              "font-mono text-[10px] tracking-[0.12em]",
                              isActive ? "text-[#DFB55B]" : "text-[#8B5A2B]"
                            )}
                          >
                            {String(species.number).padStart(2, "0")}
                          </span>
                          <span className="font-display text-[17px] font-semibold leading-snug truncate">
                            {species.commonName}
                          </span>
                          <span
                            className={cn(
                              "font-nepali text-xs",
                              isActive ? "text-[#FAF8F4]/85" : "text-[#58655E]"
                            )}
                          >
                            {species.nepaliName}
                          </span>
                        </div>
                        <p
                          className={cn(
                            "pl-6 font-display italic text-xs truncate",
                            isActive ? "text-[#FAF8F4]/75" : "text-[#58655E]"
                          )}
                        >
                          {species.scientificName} · {species.family}
                        </p>
                      </div>

                      <span
                        className={cn(
                          "shrink-0 font-mono text-[9px] uppercase tracking-[0.12em]",
                          isActive ? "text-[#FAF8F4]/80" : "text-[#58655E]"
                        )}
                      >
                        pp. {String(species.leftPageNumber).padStart(3, "0")}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* MAIN PINNED WORKSPACE: Encyclopedia Book (maximized) + Vertical Bird Index Rail on Right */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center gap-4 xl:gap-6">
        {/* ENCYCLOPEDIA HARDCOVER BOOK SHELL — Physical 3D Open-Book Realism */}
        <div className="relative flex-1 h-full max-h-[750px] max-w-[1160px] flex items-center justify-center">
          {/* Deep Forest-Green Buckram Encyclopedia Hardcover Board */}
          <div
            className="relative h-full w-full p-[6px] sm:p-[9px] rounded-[2px] bg-[#1E332A] shadow-[0_34px_70px_-12px_rgba(0,0,0,0.58),0_10px_22px_-4px_rgba(0,0,0,0.38)] ring-1 ring-[#D4B464]/30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 1px, transparent 1px, transparent 3px)",
            }}
          >
            {/* Subtle embossed gold encyclopedia cover border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] border border-[#DFB55B]/25"
            />

            {/* Authentic woven gold-ochre spine headband (top center) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-[1px] left-1/2 z-30 h-[7px] w-[82px] -translate-x-1/2 rounded-b-[2px] shadow-sm"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #C8A23B 0px, #C8A23B 3px, #EBD584 3px, #EBD584 5px, #7A5E18 5px, #7A5E18 6px)",
              }}
            />

            {/* Authentic woven gold-ochre spine tailband (bottom center) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute bottom-[1px] left-1/2 z-30 h-[7px] w-[82px] -translate-x-1/2 rounded-t-[2px] shadow-sm"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #C8A23B 0px, #C8A23B 3px, #EBD584 3px, #EBD584 5px, #7A5E18 5px, #7A5E18 6px)",
              }}
            />

            {/* Thick multi-leaf cream paper block edges (left & right stepped page stacks) */}
            <div
              className="relative h-full w-full bg-[#E8E4DB] px-[7px] sm:px-[10px] py-[2px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.16)]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 1px, rgba(255,255,255,0.5) 1px, rgba(255,255,255,0.5) 2.5px)",
              }}
            >
              {/* 3D Perspective Stage for the Open Two-Page Spread + Real Turning Leaf */}
              <div className="relative h-full w-full [perspective:2200px] bg-[#FCFCFA] shadow-[0_2px_10px_rgba(0,0,0,0.22)]">
                {/* Physical center spine crease line */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-20 w-[3px] bg-gradient-to-r from-black/15 via-black/30 to-black/15"
                />

                {/* Base Open Two-Page Spread */}
                <div className="grid h-full w-full grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-full min-h-0 min-w-0">
                    <BookLeftPage bird={baseLeftBird} />
                  </div>
                  <div className="relative h-full min-h-0 min-w-0">
                    <BookRightPage
                      bird={baseRightBird}
                      isMapOpen={isMapOpen}
                      onToggleMap={() => setIsMapOpen((prev) => !prev)}
                    />
                  </div>
                </div>

                {/* REAL 3D PAGE-TURN LEAF OVERLAY (Desktop two-page spread) */}
                {flipState && flipFrontBird && flipBackBird && (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "hidden lg:block pointer-events-none absolute top-0 bottom-0 z-30 w-1/2 [transform-style:preserve-3d] transition-transform ease-[cubic-bezier(0.645,0.045,0.355,1)]",
                      flipState.direction === "next"
                        ? "left-1/2 origin-left"
                        : "left-0 origin-right"
                    )}
                    style={{
                      transitionDuration: `${FLIP_DURATION_MS}ms`,
                      transform: flipState.started
                        ? flipState.direction === "next"
                          ? "rotateY(-180deg)"
                          : "rotateY(180deg)"
                        : "rotateY(0deg)",
                    }}
                  >
                    {/* Front face of turning leaf */}
                    <div
                      className="absolute inset-0 [backface-visibility:hidden] shadow-[0_0_24px_rgba(0,0,0,0.18)]"
                    >
                      {flipState.direction === "next" ? (
                        <BookRightPage
                          bird={flipFrontBird}
                          isMapOpen={false}
                          onToggleMap={() => {}}
                        />
                      ) : (
                        <BookLeftPage bird={flipFrontBird} />
                      )}
                      {/* Moving curl shadow */}
                      <div
                        className={cn(
                          "pointer-events-none absolute inset-0 transition-opacity duration-300",
                          flipState.started ? "opacity-100" : "opacity-0",
                          flipState.direction === "next"
                            ? "bg-gradient-to-l from-black/18 via-transparent to-black/10"
                            : "bg-gradient-to-r from-black/18 via-transparent to-black/10"
                        )}
                      />
                    </div>

                    {/* Back face of turning leaf */}
                    <div
                      className="absolute inset-0 [backface-visibility:hidden] shadow-[0_0_24px_rgba(0,0,0,0.18)]"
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
                          onToggleMap={() => {}}
                        />
                      )}
                    </div>
                  </div>
                )}

                {/* FOLD-OUT MAP PAGE: Unfolds at high z-index directly over the vertical bird index */}
                <DistributionMapInsert
                  bird={activeBird}
                  isOpen={isMapOpen}
                  onClose={() => setIsMapOpen(false)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* SYNCHRONIZED VERTICAL BIRD INDEX RAIL (Right Side) */}
        <VerticalBirdIndex
          species={BIRD_BOOK_SPECIES}
          activeIndex={displayIndex}
          onSelect={(idx) => turnToIndex(idx)}
          dimmed={isMapOpen}
        />
      </div>
    </section>
  );
}
