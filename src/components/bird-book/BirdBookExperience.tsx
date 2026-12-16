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

const FLIP_DURATION_MS = 620;
const WHEEL_COOLDOWN_MS = 680;

// Subtle tactile paper-turn rustle via Web Audio API (no external audio asset required)
function playSubtlePageRustle() {
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioContextCtor();
    const duration = 0.22;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1400, ctx.currentTime);
    bandpass.frequency.exponentialRampToValueAtTime(620, ctx.currentTime + duration);
    bandpass.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    noise.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + duration + 0.02);
    setTimeout(() => ctx.close().catch(() => {}), 350);
  } catch {
    // Audio playback optional; ignore if blocked
  }
}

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

      playSubtlePageRustle();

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
      }, FLIP_DURATION_MS + 35);
    },
    [currentIndex, flipState]
  );

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Lock body scroll on this pinned single-viewport experience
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

      const delta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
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

  // Keyboard navigation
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
      className="relative h-svh w-full overflow-hidden bg-[#111714] pt-[74px] pb-5 px-3 sm:px-6 lg:px-8 flex flex-col"
    >
      {/* Atmospheric overhead museum spotlight illuminating the reading table */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 66% at 44% 52%, rgba(44,58,50,0.62) 0%, rgba(22,30,26,0.5) 48%, rgba(11,16,13,0.96) 100%)",
        }}
      />

      {/* Top-right ONLY control: minimal Explore All Birds trigger */}
      <div className="relative z-30 flex items-center justify-end pb-2.5 shrink-0">
        <Sheet open={isIndexOpen} onOpenChange={setIsIndexOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="group inline-flex items-center gap-2.5 border-b border-[#F5F2EB]/25 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2EB]/90 transition-colors hover:border-[#DFB55B] hover:text-[#DFB55B]"
            >
              <BookOpen
                className="h-3.5 w-3.5 text-[#DFB55B] transition-transform duration-300 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>Explore All Birds</span>
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            data-lenis-prevent
            className="w-full sm:max-w-md bg-[#F9F7F2] text-[#151816] border-l border-[#151816]/12 flex flex-col p-0"
          >
            <SheetHeader className="px-6 pt-6 pb-4 border-b border-[#151816]/10">
              <SheetTitle className="font-display text-2xl font-light tracking-[-0.02em] text-[#141715]">
                101 Birds of Nepal
              </SheetTitle>
              <SheetDescription className="font-sans text-xs text-[#555E58]">
                Select any species to turn directly to its monograph spread.
              </SheetDescription>

              <div className="relative mt-3">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B736E]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search English, Nepali, scientific name, or family..."
                  aria-label="Search 101 bird species"
                  className="w-full border border-[#151816]/18 bg-white py-2 pl-8 pr-3 font-sans text-xs text-[#151816] placeholder:text-[#6B736E]/70 focus:border-[#9A5828] focus:outline-none"
                />
              </div>
            </SheetHeader>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-4 py-3 space-y-0.5"
            >
              {filteredSpecies.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[#6B736E]">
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
                        "w-full flex items-baseline justify-between gap-3 px-3 py-2.5 text-left transition-colors border-b border-[#151816]/8",
                        isActive
                          ? "bg-[#15241D] text-[#FAF8F4]"
                          : "hover:bg-[#EAE4D7]/70 text-[#151816]"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span
                            className={cn(
                              "font-mono text-[9.5px] tracking-[0.14em]",
                              isActive ? "text-[#DFB55B]" : "text-[#9A5828]"
                            )}
                          >
                            {String(species.number).padStart(2, "0")}
                          </span>
                          <span className="font-display text-[17px] font-medium leading-snug truncate">
                            {species.commonName}
                          </span>
                          <span
                            className={cn(
                              "font-nepali text-xs",
                              isActive ? "text-[#FAF8F4]/80" : "text-[#636C66]"
                            )}
                          >
                            {species.nepaliName}
                          </span>
                        </div>
                        <p
                          className={cn(
                            "pl-6 font-display italic text-xs truncate",
                            isActive ? "text-[#FAF8F4]/70" : "text-[#636C66]"
                          )}
                        >
                          {species.scientificName} · {species.family}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* MAIN PINNED WORKSPACE: Sculptural 3D Encyclopedia Book + Synchronized Vertical Bird Index */}
      <div className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center gap-5 xl:gap-8">
        {/* 3D Perspective Stage */}
        <div className="relative flex-1 h-full max-h-[750px] max-w-[1160px] flex items-center justify-center [perspective:2400px]">
          {/* Soft ambient tabletop contact shadow directly under the physical book */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 -bottom-4 h-12 rounded-[50%] bg-black/65 blur-2xl"
          />

          {/* Physical Buckram-Cloth Hardcover Encyclopedia */}
          <div
            className="relative h-full w-full p-[7px] sm:p-[10px] rounded-[2px] bg-[#16271F] shadow-[0_36px_80px_-14px_rgba(0,0,0,0.72),0_12px_28px_-6px_rgba(0,0,0,0.5)] ring-1 ring-[#DFB55B]/28"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.16) 0px, rgba(0,0,0,0.16) 1px, transparent 1px, transparent 3px)",
            }}
          >
            {/* Subtle debossed brass hardcover frame line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] border border-[#DFB55B]/22"
            />

            {/* Woven antique-gold silk headband (top spine center) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-[1px] left-1/2 z-30 h-[7px] w-[84px] -translate-x-1/2 rounded-b-[2px] shadow-sm"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #B8922E 0px, #B8922E 3px, #E6CE78 3px, #E6CE78 5px, #6D5314 5px, #6D5314 6px)",
              }}
            />

            {/* Woven antique-gold silk tailband (bottom spine center) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute bottom-[1px] left-1/2 z-30 h-[7px] w-[84px] -translate-x-1/2 rounded-t-[2px] shadow-sm"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #B8922E 0px, #B8922E 3px, #E6CE78 3px, #E6CE78 5px, #6D5314 5px, #6D5314 6px)",
              }}
            />

            {/* Thick multi-leaf stepped cotton-paper page stacks on left & right */}
            <div
              className="relative h-full w-full bg-[#E3DED3] px-[8px] sm:px-[11px] py-[2px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.18)]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(0,0,0,0.13) 0px, rgba(0,0,0,0.13) 1px, rgba(255,255,255,0.55) 1px, rgba(255,255,255,0.55) 2.5px)",
              }}
            >
              {/* Open Two-Page Spread + Real 3D Turning Leaf */}
              <div className="relative h-full w-full [perspective:2200px] bg-[#F9F7F2] shadow-[0_2px_12px_rgba(0,0,0,0.28)]">
                {/* Physical center spine crease */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-20 w-[3px] bg-gradient-to-r from-black/15 via-black/32 to-black/15"
                />

                {/* Stationary Base Two-Page Spread */}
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

                {/* REAL 3D PAGE-TURN LEAF WITH DYNAMIC SPECULAR & CAST SHADOW */}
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
                    <div className="absolute inset-0 [backface-visibility:hidden] shadow-[0_0_28px_rgba(0,0,0,0.22)]">
                      {flipState.direction === "next" ? (
                        <BookRightPage
                          bird={flipFrontBird}
                          isMapOpen={false}
                          onToggleMap={() => {}}
                        />
                      ) : (
                        <BookLeftPage bird={flipFrontBird} />
                      )}
                      <div
                        className={cn(
                          "pointer-events-none absolute inset-0 transition-opacity duration-300",
                          flipState.started ? "opacity-100" : "opacity-0",
                          flipState.direction === "next"
                            ? "bg-gradient-to-l from-black/20 via-white/10 to-black/12"
                            : "bg-gradient-to-r from-black/20 via-white/10 to-black/12"
                        )}
                      />
                    </div>

                    {/* Back face of turning leaf */}
                    <div
                      className="absolute inset-0 [backface-visibility:hidden] shadow-[0_0_28px_rgba(0,0,0,0.22)]"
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

                {/* FOLD-OUT NEPAL DISTRIBUTION MAP PLATE (unfolds at high z-index over vertical index) */}
                <DistributionMapInsert
                  bird={activeBird}
                  isOpen={isMapOpen}
                  onClose={() => setIsMapOpen(false)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* SYNCHRONIZED VERTICAL BIRD INDEX RAIL */}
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
