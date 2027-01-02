"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Download,
  List,
  Mail,
  Newspaper,
  Search,
  X,
} from "lucide-react";
import { PUBLICATIONS } from "@/data/publications";
import { NEWSLETTERS } from "@/data/newsletters";
import { PublicationBookObject } from "@/components/publications/PublicationBookObject";
import { PublicationDetailModal } from "@/components/publications/PublicationDetailModal";
import type { PublicationItem } from "@/types/publications";
import { cn } from "@/lib/utils";

const NewsletterArchiveGrid = dynamic(
  () =>
    import("@/components/publications/NewsletterArchiveGrid").then(
      (m) => m.NewsletterArchiveGrid
    ),
  {
    ssr: false,
    loading: () => <div className="min-h-[70svh]" aria-hidden="true" />,
  }
);

gsap.registerPlugin(useGSAP);

const BOOK_ASPECT = 1260 / 1614; // Exact portrait monograph proportion (0.7807)

function positiveMod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getDesktopServerSnapshot() {
  return true;
}

interface StaircaseLayout {
  baseBookWidth: number;
  w0: number;
  k: number;
  gap: number;
  startX: number;
}

function computeStaircaseLayout(
  viewportW: number,
  viewportH: number
): StaircaseLayout {
  const rawW0 = viewportW * 0.106;
  const rawK = viewportW * 0.06;
  const rawGap = Math.max(18, Math.round(viewportW * 0.016));

  const rawMaxHeight = (rawW0 + 4 * rawK) / BOOK_ASPECT;
  const safeMaxHeight = Math.max(360, viewportH - 210);
  const scale = Math.min(1, safeMaxHeight / rawMaxHeight);

  const w0 = rawW0 * scale;
  const k = rawK * scale;
  const gap = rawGap * scale;

  const leftMargin = Math.max(40, Math.round(viewportW * 0.036));
  const widthAt4 = w0 + 4 * k;
  const xAt4Raw = 4 * (w0 + gap - k / 2) + (k / 2) * 16;
  const totalSpan = leftMargin + xAt4Raw + widthAt4 * 0.55;
  const startX =
    totalSpan < viewportW
      ? leftMargin + (viewportW - totalSpan) * 0.28
      : leftMargin;

  // Constant CSS width rendered once per book; all sizing during scroll uses GPU scale()
  const baseBookWidth = Math.max(260, Math.round(widthAt4));

  return { baseBookWidth, w0, k, gap, startX };
}

export function PublicationsShowcase() {
  const [activeCollection, setActiveCollection] = useState<
    "publications" | "newsletters"
  >("publications");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeIdxRef = useRef<number>(0);
  const isListHoveredRef = useRef<boolean>(false);
  const listContainerRef = useRef<HTMLDivElement>(null);
  const listItemElsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedPublication, setSelectedPublication] =
    useState<PublicationItem | null>(null);
  const [modalTriggerEl, setModalTriggerEl] = useState<HTMLElement | null>(
    null
  );
  const [modalInitialMode, setModalInitialMode] = useState<
    "details" | "reader"
  >("details");

  const openPublicationModal = useCallback(
    (
      pub: PublicationItem,
      triggerEl?: HTMLElement | null,
      mode: "details" | "reader" = "details"
    ) => {
      setModalTriggerEl(triggerEl ?? null);
      setModalInitialMode(mode);
      setSelectedPublication(pub);
    },
    []
  );
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [indexSearch, setIndexSearch] = useState("");
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const isNewsletters = activeCollection === "newsletters";
  const count = PUBLICATIONS.length;
  const activeItems = isNewsletters ? NEWSLETTERS : PUBLICATIONS;
  const activeCount = activeItems.length;

  const handleSwitchCollection = useCallback(
    (next: "publications" | "newsletters") => {
      setActiveCollection(next);
      setSelectedPublication(null);
      setIsIndexOpen(false);
      setIndexSearch("");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    },
    []
  );

  const layout = useMemo(
    () => computeStaircaseLayout(viewport.width, viewport.height),
    [viewport.width, viewport.height]
  );
  const layoutRef = useRef(layout);
  useEffect(() => {
    layoutRef.current = layout;
  }, [layout]);

  const indexResults = useMemo(() => {
    const q = indexSearch.trim().toLowerCase();
    if (!q) return activeItems;
    return activeItems.filter(
      (pub) =>
        pub.title.toLowerCase().includes(q) ||
        pub.region.toLowerCase().includes(q) ||
        pub.category.toLowerCase().includes(q) ||
        pub.publishedDate.toLowerCase().includes(q) ||
        pub.publisher.toLowerCase().includes(q)
    );
  }, [activeItems, indexSearch]);

  // 100% ref-driven 60/120fps physics — ZERO React re-renders during scroll, ZERO image swapping
  const targetOffsetRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const bookElsRef = useRef<Array<HTMLDivElement | null>>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  useEffect(() => {
    hoveredIdxRef.current = hoveredIdx;
  }, [hoveredIdx]);

  // Pointer drag tracking
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragMoveRef = useRef(false);

  const containerRef = useRef<HTMLElement>(null);
  const overlayOpenRef = useRef(false);
  useEffect(() => {
    overlayOpenRef.current = selectedPublication !== null || isIndexOpen;
  }, [selectedPublication, isIndexOpen]);

  // Position all 20 permanently mounted books directly on the GPU compositor (zero DOM recycling)
  const applyBookTransforms = useCallback(
    (offset: number) => {
      const { baseBookWidth, w0, k, gap, startX } = layoutRef.current;

      for (let pubIndex = 0; pubIndex < count; pubIndex++) {
        const el = bookElsRef.current[pubIndex];
        if (!el) continue;

        // Wrap each book's continuous slot cleanly into [-1.5, count - 1.5)
        // so pubIndex 0 starts in the prominent right slot (slot 3) at offset = 0
        const slot = positiveMod(3 - pubIndex + offset + 1.5, count) - 1.5;

        if (slot < -0.95 || slot > 5.45) {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const clampedSlot = Math.max(-1.15, slot);
        const width = Math.max(34, w0 + clampedSlot * k);
        const scaleVal = width / baseBookWidth;
        const x =
          startX +
          (w0 + gap - k / 2) * clampedSlot +
          (k / 2) * clampedSlot * clampedSlot;

        let opacity = 1;
        if (slot < -0.15) {
          opacity = Math.max(0, 1 - (-0.15 - slot) / 0.72);
        } else if (slot > 4.9) {
          opacity = Math.max(0, 1 - (slot - 4.9) / 0.6);
        }

        const zIndex =
          Math.round(10 + (slot + 2) * 10) +
          (hoveredIdxRef.current === pubIndex ? 5 : 0);

        el.style.visibility = "visible";
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${scaleVal.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.05 ? "auto" : "none";
      }

      // Sync the pinned left-side list active index (only triggers React state when integer index changes)
      const nextActive = Math.max(0, Math.min(count - 1, Math.round(offset)));
      if (nextActive !== activeIdxRef.current) {
        activeIdxRef.current = nextActive;
        setActiveIdx(nextActive);
      }

      // Smoothly scroll the pinned left-side list in sync with continuous page scroll
      // Pause auto-scroll while hovered so the user can freely scroll the list
      const listEl = listContainerRef.current;
      const itemEl = listItemElsRef.current[nextActive];
      if (listEl && itemEl && !isListHoveredRef.current) {
        const targetScrollTop =
          itemEl.offsetTop - listEl.clientHeight / 2 + itemEl.offsetHeight / 2;
        listEl.scrollTop += (targetScrollTop - listEl.scrollTop) * 0.14;
      }
    },
    [count]
  );

  const rafIdRef = useRef<number>(0);

  const scheduleCarouselRaf = useCallback(() => {
    if (rafIdRef.current !== 0) return;
    const tick = () => {
      const diff = targetOffsetRef.current - currentOffsetRef.current;
      if (Math.abs(diff) > 0.0004) {
        currentOffsetRef.current += diff * 0.095;
        applyBookTransforms(currentOffsetRef.current);
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        currentOffsetRef.current = targetOffsetRef.current;
        applyBookTransforms(currentOffsetRef.current);
        rafIdRef.current = 0;
      }
    };
    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [applyBookTransforms]);

  const jumpToPublication = useCallback(
    (pubIndex: number) => {
      targetOffsetRef.current = Math.max(0, Math.min(count - 1, pubIndex));
      scheduleCarouselRaf();
    },
    [count, scheduleCarouselRaf]
  );

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Re-apply transforms cleanly whenever viewport layout, collection, or hover changes
  useEffect(() => {
    if (!isDesktop || isNewsletters) return;
    applyBookTransforms(currentOffsetRef.current);
  }, [isDesktop, isNewsletters, layout, hoveredIdx, applyBookTransforms]);

  // Lock page scroll on desktop for a true single pinned 100svh archival room (publications shelf only)
  useEffect(() => {
    if (!isDesktop || isNewsletters) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isDesktop, isNewsletters]);

  // Orchestrated GSAP entrance for masthead + visible ascending books
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-pub-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        clearProps: "transform,opacity",
      });

      // Animate only the initially visible books in clean left-to-right staircase order (slots 0..4)
      const visibleEntranceOrder = [3, 2, 1, 0, count - 1]
        .map((idx) =>
          bookElsRef.current[idx]?.querySelector("[data-pub-book-enter]")
        )
        .filter((el): el is Element => Boolean(el));

      if (visibleEntranceOrder.length > 0) {
        tl.from(
          visibleEntranceOrder,
          {
            y: 96,
            opacity: 0,
            duration: 0.88,
            stagger: 0.075,
            ease: "power4.out",
            clearProps: "transform,opacity",
          },
          0.14
        );
      }
    },
    { scope: containerRef }
  );

  // On-demand GPU transform loop (0% idle CPU when settled)
  useEffect(() => {
    if (!isDesktop || isNewsletters) return;
    applyBookTransforms(currentOffsetRef.current);
    return () => {
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [isDesktop, isNewsletters, applyBookTransforms]);

  // Wheel scroll: scrolling DOWN (deltaY > 0) glides books LEFT -> RIGHT while growing in scale
  useEffect(() => {
    if (!isDesktop || isNewsletters) return;
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (overlayOpenRef.current) return;
      if (
        isListHoveredRef.current ||
        (listContainerRef.current &&
          listContainerRef.current.contains(event.target as Node))
      ) {
        return;
      }
      event.preventDefault();

      const raw =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : -event.deltaX;
      const normalized =
        event.deltaMode === 1
          ? raw * 32
          : event.deltaMode === 2
            ? raw * 400
            : raw;

      targetOffsetRef.current = Math.max(
        0,
        Math.min(count - 1, targetOffsetRef.current + normalized / 380)
      );
      scheduleCarouselRaf();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isDesktop, isNewsletters, count, scheduleCarouselRaf]);

  // Keyboard navigation
  useEffect(() => {
    if (!isDesktop) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isIndexOpen) {
        setIsIndexOpen(false);
        return;
      }
      if (overlayOpenRef.current || isNewsletters) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        targetOffsetRef.current = Math.min(count - 1, targetOffsetRef.current + 1);
        scheduleCarouselRaf();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        targetOffsetRef.current = Math.max(0, targetOffsetRef.current - 1);
        scheduleCarouselRaf();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDesktop, isIndexOpen, isNewsletters, count, scheduleCarouselRaf]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    isDraggingRef.current = true;
    didDragMoveRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (!didDragMoveRef.current && Math.abs(dx) > 6) {
      didDragMoveRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!didDragMoveRef.current) return;

    targetOffsetRef.current = Math.max(
      0,
      Math.min(count - 1, dragStartOffsetRef.current + dx / 240)
    );
    scheduleCarouselRaf();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (didDragMoveRef.current) {
      window.setTimeout(() => {
        didDragMoveRef.current = false;
      }, 40);
    }
  };

  const selectedModalIndex = selectedPublication
    ? activeItems.findIndex((p) => p.id === selectedPublication.id)
    : -1;

  const handleModalStep = useCallback(
    (delta: -1 | 1) => {
      if (!selectedPublication) return;
      const currentIdx = activeItems.findIndex(
        (p) => p.id === selectedPublication.id
      );
      const nextIdx = positiveMod(currentIdx + delta, activeCount);
      setSelectedPublication(activeItems[nextIdx]);
    },
    [activeCount, activeItems, selectedPublication]
  );

  return (
    <>
      <section
        ref={containerRef}
        data-nav-theme="light"
        className={cn(
          "relative min-h-svh w-full bg-parchment text-ink",
          !isNewsletters && "lg:h-svh lg:overflow-hidden"
        )}
      >
        {/* Subtle uncoated archival paper warm skylight wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 24% 14%, rgba(250, 248, 243, 0.75) 0%, transparent 68%)",
          }}
        />

        {/* ============================================================
            DESKTOP ARCHIVE (PINNED SHELF FOR PUBLICATIONS / GRID FOR NEWSLETTERS)
           ============================================================ */}
        <div
          className={cn(
            "relative hidden w-full lg:flex lg:flex-col",
            !isNewsletters ? "h-full" : "min-h-svh"
          )}
        >
          {/* Upper Architectural Editorial Header Band */}
          <header className="relative z-20 mx-auto w-full max-w-[1560px] px-10 pt-[116px] xl:px-14 xl:pt-[124px]">
            <div className="flex items-start justify-between gap-8 border-b border-ink/10 pb-5">
              {/* Left: Calm BCN Editorial Title */}
              <div>
                <div
                  data-pub-reveal
                  className="flex items-center gap-2.5 text-xs"
                >
                  <span className="font-nepali text-[15px] text-forest">
                    {isNewsletters ? "समाचारपत्र संग्रह" : "प्रकाशन संग्रह"}
                  </span>
                  <span className="text-ink/20">/</span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-mist">
                    {isNewsletters
                      ? "Bird Conservation Nepal · 2007–2026"
                      : "Bird Conservation Nepal · 2010–2026"}
                  </span>
                </div>

                <h1
                  data-pub-reveal
                  className="mt-1.5 font-display text-[clamp(2.85rem,4.3vw,4.3rem)] font-medium leading-[0.94] tracking-[-0.025em] text-ink"
                >
                  {isNewsletters ? (
                    <>
                      Newsletters{" "}
                      <span className="italic text-ink/78">&amp; Bulletins.</span>
                    </>
                  ) : (
                    <>
                      Field Guides, Reports{" "}
                      <span className="italic text-ink/78">&amp; Archive.</span>
                    </>
                  )}
                </h1>
              </div>

              {/* Right: Sliding Pill Toggle (Publications / Newsletters) + Index Button */}
              <div
                data-pub-reveal
                className="flex shrink-0 items-center gap-4 pt-1"
              >
                <div
                  role="tablist"
                  aria-label="Archive collection"
                  className="relative inline-flex items-center rounded-full border border-[#131A16]/12 bg-[#FAF8F3]/90 p-1 shadow-[0_4px_16px_rgba(19,26,22,0.05)]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isNewsletters}
                    onClick={() => handleSwitchCollection("publications")}
                    className={cn(
                      "relative z-10 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors duration-200",
                      !isNewsletters
                        ? "text-[#FAF8F3]"
                        : "text-[#4A554F] hover:text-[#131A16]"
                    )}
                  >
                    {!isNewsletters && (
                      <motion.span
                        layoutId="publications-collection-pill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-forest"
                      />
                    )}
                    <BookOpen className="size-3.5" aria-hidden="true" />
                    <span>Publications</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={isNewsletters}
                    onClick={() => handleSwitchCollection("newsletters")}
                    className={cn(
                      "relative z-10 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors duration-200",
                      isNewsletters
                        ? "text-[#FAF8F3]"
                        : "text-[#4A554F] hover:text-[#131A16]"
                    )}
                  >
                    {isNewsletters && (
                      <motion.span
                        layoutId="publications-collection-pill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-forest"
                      />
                    )}
                    <Newspaper className="size-3.5" aria-hidden="true" />
                    <span>Newsletters</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsIndexOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/22 bg-transparent px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-ink/45 hover:bg-ink/[0.04]"
                >
                  <List className="h-3.5 w-3.5 text-ink/75" aria-hidden="true" />
                  <span>Index</span>
                  <span className="font-sans text-[11.5px] text-mist">
                    ({activeCount})
                  </span>
                </button>
              </div>
            </div>
          </header>

          {isNewsletters ? (
            <NewsletterArchiveGrid
              newsletters={NEWSLETTERS}
              onSelect={openPublicationModal}
            />
          ) : (
            /* Escalating Bottom-Aligned Monograph Stage (100% GPU-composited transform loop) */
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Publications exhibition shelf — scroll or drag horizontally to browse"
              className="relative z-30 isolate flex-1 w-full cursor-grab active:cursor-grabbing select-none"
            >
            {/* Pinned Left-Side Scroll-Synced Index List */}
            <aside
              data-pub-reveal
              aria-label="Pinned publications list"
              onMouseEnter={() => {
                isListHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isListHoveredRef.current = false;
              }}
              onPointerDown={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              className="absolute top-6 left-10 z-30 flex w-[236px] flex-col xl:top-7 xl:left-14 xl:w-[264px]"
            >
              <div className="mb-2 flex items-center justify-between border-b border-ink/10 pb-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-mist">
                <span>Archive</span>
                <span className="tabular-nums">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              <div className="relative">
                {/* Soft top/bottom fade masks so the pinned list feels tucked into the paper */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-5 bg-gradient-to-b from-parchment to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-parchment to-transparent"
                />

                <div
                  ref={listContainerRef}
                  data-lenis-prevent
                  className="max-h-[196px] overflow-y-auto overscroll-contain pr-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  <ul className="space-y-0.5">
                    {PUBLICATIONS.map((pub, pubIndex) => {
                      const isActive = activeIdx === pubIndex;
                      return (
                        <li key={pub.id}>
                          <button
                            ref={(el) => {
                              listItemElsRef.current[pubIndex] = el;
                            }}
                            type="button"
                            onClick={() => jumpToPublication(pubIndex)}
                            onMouseEnter={() => setHoveredIdx(pubIndex)}
                            onMouseLeave={() =>
                              setHoveredIdx((prev) =>
                                prev === pubIndex ? null : prev
                              )
                            }
                            className={cn(
                              "group flex w-full items-baseline gap-2.5 rounded-[4px] px-1.5 py-1 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre",
                              isActive
                                ? "text-ink"
                                : "text-ink/42 hover:text-ink/80"
                            )}
                          >
                            <span
                              className={cn(
                                "inline-block h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full transition-opacity duration-200",
                                isActive
                                  ? "bg-ochre opacity-100"
                                  : "bg-ink/25 opacity-0 group-hover:opacity-60"
                              )}
                            />
                            <span className="shrink-0 font-sans text-[10.5px] tabular-nums text-mist">
                              {String(pubIndex + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "truncate font-sans text-[12.5px] leading-snug transition-colors",
                                isActive ? "font-medium" : "font-normal"
                              )}
                            >
                              {pub.shortTitle}
                            </span>
                            <span className="ml-auto shrink-0 font-sans text-[10px] tabular-nums text-mist/80">
                              {pub.year}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </aside>

            {PUBLICATIONS.map((pub, pubIndex) => {
              const isHighlighted =
                hoveredIdx === pubIndex ||
                (hoveredIdx === null && activeIdx === pubIndex);

              return (
                <div
                  key={pub.id}
                  ref={(el) => {
                    bookElsRef.current[pubIndex] = el;
                  }}
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    left: 0,
                    width: `${layout.baseBookWidth}px`,
                    transformOrigin: "left bottom",
                    visibility: "hidden",
                    opacity: 0,
                    willChange: "transform, opacity",
                  }}
                  onMouseEnter={() => setHoveredIdx(pubIndex)}
                  onMouseLeave={() =>
                    setHoveredIdx((prev) => (prev === pubIndex ? null : prev))
                  }
                >
                  {/* Hover/active editorial folio tag flush above the book's top-left corner */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -top-9 left-0 flex items-center gap-1.5 whitespace-nowrap font-sans text-[12px] uppercase tracking-[0.14em] text-ink transition-opacity duration-200",
                      isHighlighted ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-ochre" />
                    <span className="font-semibold">{pub.shortTitle}</span>
                    <span className="text-mist">· {pub.year}</span>
                  </div>

                  {/* Tactile Bound Book Button (lifts cleanly on hover/active; inner entrance wrapper avoids scroll transform conflict) */}
                  <div data-pub-book-enter>
                    <button
                      type="button"
                      onClick={(e) => {
                        if (didDragMoveRef.current) return;
                        openPublicationModal(pub, e.currentTarget);
                      }}
                      aria-label={`Inspect ${pub.title} (${pub.publishedDate})`}
                      className={cn(
                        "block w-full text-left transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre",
                        isHighlighted ? "-translate-y-3" : "translate-y-0"
                      )}
                    >
                      <PublicationBookObject
                        title={pub.title}
                        coverImage={pub.coverImage}
                        spineColor={pub.spineColor}
                        sizes="460px"
                        priority
                        pageThickness={9}
                        elevated={isHighlighted}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          )}
        </div>

        {/* ============================================================
            MOBILE & TABLET RESPONSIVE ARCHIVE (< 1024px)
           ============================================================ */}
        <div className="relative z-10 lg:hidden">
          <div className="mx-auto max-w-[1024px] px-5 pt-28 sm:px-8">
            <div className="flex items-center gap-2">
              <span className="font-nepali text-sm text-forest">
                {isNewsletters ? "समाचारपत्र संग्रह" : "प्रकाशन संग्रह"}
              </span>
              <span className="text-ink/20">/</span>
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-mist">
                Bird Conservation Nepal
              </span>
            </div>

            <h1 className="mt-2 font-display text-4xl font-medium leading-[0.96] tracking-[-0.02em] text-ink sm:text-5xl">
              {isNewsletters ? (
                <>
                  Newsletters{" "}
                  <span className="italic text-ink/78">&amp; Bulletins.</span>
                </>
              ) : (
                <>
                  Field Guides, Reports{" "}
                  <span className="italic text-ink/78">&amp; Archive.</span>
                </>
              )}
            </h1>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-4">
              <div
                role="tablist"
                aria-label="Archive collection"
                className="relative inline-flex items-center rounded-full border border-[#131A16]/12 bg-[#FAF8F3]/90 p-1 shadow-[0_4px_16px_rgba(19,26,22,0.05)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isNewsletters}
                  onClick={() => handleSwitchCollection("publications")}
                  className={cn(
                    "relative z-10 inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors duration-200",
                    !isNewsletters
                      ? "text-[#FAF8F3]"
                      : "text-[#4A554F] hover:text-[#131A16]"
                  )}
                >
                  {!isNewsletters && (
                    <motion.span
                      layoutId="publications-collection-pill-mobile"
                      transition={{
                        type: "spring",
                        stiffness: 440,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-forest"
                    />
                  )}
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  <span>Publications</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={isNewsletters}
                  onClick={() => handleSwitchCollection("newsletters")}
                  className={cn(
                    "relative z-10 inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors duration-200",
                    isNewsletters
                      ? "text-[#FAF8F3]"
                      : "text-[#4A554F] hover:text-[#131A16]"
                  )}
                >
                  {isNewsletters && (
                    <motion.span
                      layoutId="publications-collection-pill-mobile"
                      transition={{
                        type: "spring",
                        stiffness: 440,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-forest"
                    />
                  )}
                  <Newspaper className="size-3.5" aria-hidden="true" />
                  <span>Newsletters</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsIndexOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-ink/22 px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                <List className="h-3.5 w-3.5 text-ink/75" aria-hidden="true" />
                <span>Index ({activeCount})</span>
              </button>
            </div>
          </div>

          {isNewsletters ? (
            <NewsletterArchiveGrid
              newsletters={NEWSLETTERS}
              onSelect={openPublicationModal}
            />
          ) : (
          <div className="mx-auto mt-8 grid max-w-[1024px] grid-cols-2 gap-x-5 gap-y-10 px-5 pb-20 sm:grid-cols-3 sm:gap-x-7 sm:px-8">
            {PUBLICATIONS.map((pub, index) => (
              <article key={pub.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={(e) => openPublicationModal(pub, e.currentTarget)}
                  className="block w-full text-left"
                >
                  <PublicationBookObject
                    title={pub.title}
                    coverImage={pub.coverImage}
                    spineColor={pub.spineColor}
                    sizes="(max-width: 640px) 45vw, 30vw"
                    priority={index < 4}
                    pageThickness={6}
                  />
                </button>

                <div className="mt-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-ochre">
                      {pub.publishedDate}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-medium leading-tight text-ink">
                      <button
                        type="button"
                        onClick={(e) =>
                          openPublicationModal(pub, e.currentTarget)
                        }
                        className="text-left hover:text-forest"
                      >
                        {pub.title}
                      </button>
                    </h2>
                  </div>

                  <div className="mt-2.5">
                    {pub.accessType === "pdf" && pub.pdfUrl ? (
                      <a
                        href={pub.pdfUrl}
                        download={`${pub.slug}.pdf`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    ) : pub.accessType === "read-online" && pub.viewUrl ? (
                      <button
                        type="button"
                        onClick={(e) =>
                          openPublicationModal(pub, e.currentTarget, "reader")
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Read Online
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedPublication(pub)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-mist"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Archive Info
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* ============================================================
          MINIMAL EDITORIAL PUBLICATION INDEX SHEET (matches Bird Index)
         ============================================================ */}
      <AnimatePresence>
        {isIndexOpen && (
          <motion.div
            key="pub-index-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsIndexOpen(false)}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Publications Index"
            className="fixed inset-0 z-[85] flex justify-end bg-canopy/40 backdrop-blur-[2px]"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="flex h-full w-full max-w-[460px] flex-col border-l border-ink/10 bg-paper text-ink shadow-[-8px_0_28px_rgba(19,26,22,0.12)]"
            >
              {/* Slim Editorial Header + Minimal Bottom-Border Search Bar */}
              <div className="shrink-0 space-y-4 border-b border-ink/10 px-6 pt-6 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[28px] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
                      {isNewsletters ? "Newsletter Index" : "Publication Index"}
                    </h2>
                    <p className="mt-1 font-sans text-[13px] text-mist">
                      {indexResults.length} of {activeCount}{" "}
                      {isNewsletters ? "issues" : "volumes"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsIndexOpen(false)}
                    aria-label="Close publication index"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-ink/[0.06] hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Minimal Bottom-Rule Search Field (same style as Bird Index) */}
                <div className="relative flex items-center border-b border-ink/20 pb-2 transition-colors focus-within:border-ink">
                  <Search
                    className="mr-2.5 h-4 w-4 shrink-0 text-mist"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={indexSearch}
                    onChange={(e) => setIndexSearch(e.target.value)}
                    placeholder="Search by title, region, or year..."
                    aria-label="Search publications index"
                    className="w-full bg-transparent font-sans text-[14px] text-ink placeholder:text-mist/70 focus:outline-none"
                  />
                  {indexSearch && (
                    <button
                      type="button"
                      onClick={() => setIndexSearch("")}
                      aria-label="Clear search"
                      className="ml-1.5 p-1 text-mist transition-colors hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Balanced, Easy-to-Read Publication List */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-4 py-3"
              >
                {indexResults.length === 0 ? (
                  <div className="space-y-3 py-16 text-center">
                    <p className="font-display text-xl text-ink">
                      No matching {isNewsletters ? "newsletters" : "publications"}
                    </p>
                    <p className="mx-auto max-w-[260px] text-[13px] text-mist">
                      {isNewsletters
                        ? "Try another issue title, series, or year."
                        : "Try another title, district, or publication year."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIndexSearch("")}
                      className="inline-flex items-center rounded-full border border-ink/20 px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-canopy hover:bg-canopy hover:text-paper"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-ink/8">
                    {indexResults.map((pub) => {
                      const originalIndex = activeItems.findIndex(
                        (p) => p.id === pub.id
                      );
                      return (
                        <li key={pub.id} className="py-1.5">
                          <div className="group flex items-center gap-3.5 rounded-[6px] px-2.5 py-2 transition-colors hover:bg-parchment-deep/70">
                            <button
                              type="button"
                              onClick={() => {
                                setIsIndexOpen(false);
                                setSelectedPublication(pub);
                              }}
                              className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                            >
                              {/* Crisp Portrait Cover Thumbnail */}
                              <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-[2px] bg-parchment-deep shadow-sm ring-1 ring-ink/10">
                                <Image
                                  src={pub.coverImage}
                                  alt=""
                                  fill
                                  loading="eager"
                                  unoptimized
                                  sizes="44px"
                                  className="object-cover"
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline gap-2">
                                  <span className="shrink-0 font-sans text-[11px] tabular-nums text-mist">
                                    {String(originalIndex + 1).padStart(2, "0")}
                                  </span>
                                  <p className="truncate font-display text-[19px] font-medium leading-snug text-ink transition-colors group-hover:text-forest">
                                    {pub.title}
                                  </p>
                                </div>
                                <p className="mt-0.5 truncate pl-6 font-sans text-[12.5px] text-mist">
                                  {pub.publishedDate} · {pub.region}
                                </p>
                              </div>
                            </button>

                            <div className="shrink-0">
                              {pub.accessType === "pdf" && pub.pdfUrl ? (
                                <a
                                  href={pub.pdfUrl}
                                  download={`${pub.slug}.pdf`}
                                  className="inline-flex items-center gap-1 rounded-full border border-forest/25 px-3 py-1.5 text-[11.5px] font-medium text-forest transition-colors hover:bg-forest hover:text-paper"
                                >
                                  <Download className="h-3 w-3" />
                                  PDF
                                </a>
                              ) : pub.accessType === "read-online" &&
                                pub.viewUrl ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    setIsIndexOpen(false);
                                    openPublicationModal(
                                      pub,
                                      e.currentTarget,
                                      "reader"
                                    );
                                  }}
                                  className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-[11.5px] font-medium text-ink/80 transition-colors hover:border-ink hover:text-ink"
                                >
                                  <BookOpen className="h-3 w-3" />
                                  Read
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsIndexOpen(false);
                                    setSelectedPublication(pub);
                                  }}
                                  className="inline-flex items-center rounded-full border border-ink/14 px-3 py-1.5 text-[11.5px] font-medium text-mist transition-colors hover:border-ink/35 hover:text-ink"
                                >
                                  Info
                                </button>
                              )}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tactile Book Inspection Overlay */}
      <PublicationDetailModal
        publication={selectedPublication}
        triggerEl={modalTriggerEl}
        initialMode={modalInitialMode}
        currentIndex={selectedModalIndex >= 0 ? selectedModalIndex : 0}
        totalCount={activeCount}
        variant={isNewsletters ? "newsletter" : "publication"}
        onClose={() => setSelectedPublication(null)}
        onStep={handleModalStep}
      />
    </>
  );
}
