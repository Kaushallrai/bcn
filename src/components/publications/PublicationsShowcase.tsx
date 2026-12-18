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
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  List,
  Mail,
  Search,
  X,
} from "lucide-react";
import { BCN_NEWSLETTERS_URL, PUBLICATIONS } from "@/data/publications";
import { PublicationBookObject } from "@/components/publications/PublicationBookObject";
import { PublicationDetailModal } from "@/components/publications/PublicationDetailModal";
import type { PublicationItem } from "@/types/publications";
import { cn } from "@/lib/utils";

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
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedPublication, setSelectedPublication] =
    useState<PublicationItem | null>(null);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [indexSearch, setIndexSearch] = useState("");
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const count = PUBLICATIONS.length;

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
    if (!q) return PUBLICATIONS;
    return PUBLICATIONS.filter(
      (pub) =>
        pub.title.toLowerCase().includes(q) ||
        pub.region.toLowerCase().includes(q) ||
        pub.category.toLowerCase().includes(q) ||
        pub.publishedDate.toLowerCase().includes(q) ||
        pub.publisher.toLowerCase().includes(q)
    );
  }, [indexSearch]);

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
    },
    [count]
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

  // Re-apply transforms cleanly whenever viewport layout or hover changes
  useEffect(() => {
    if (!isDesktop) return;
    applyBookTransforms(currentOffsetRef.current);
  }, [isDesktop, layout, hoveredIdx, applyBookTransforms]);

  // Lock page scroll on desktop for a true single pinned 100svh archival room
  useEffect(() => {
    if (!isDesktop) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isDesktop]);

  // Orchestrated GSAP entrance for masthead + visible ascending books (respects prefers-reduced-motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
      });
    },
    { scope: containerRef }
  );

  // Zero-rerender 60/120fps GPU transform loop
  useEffect(() => {
    if (!isDesktop) return;
    let rafId = 0;

    applyBookTransforms(currentOffsetRef.current);

    const tick = () => {
      const diff = targetOffsetRef.current - currentOffsetRef.current;
      if (Math.abs(diff) > 0.0002) {
        currentOffsetRef.current += diff * 0.095;
        applyBookTransforms(currentOffsetRef.current);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDesktop, applyBookTransforms]);

  // Wheel scroll: scrolling DOWN (deltaY > 0) glides books LEFT -> RIGHT while growing in scale
  useEffect(() => {
    if (!isDesktop) return;
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (overlayOpenRef.current) return;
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

      targetOffsetRef.current += normalized / 380;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isDesktop]);

  // Keyboard navigation
  useEffect(() => {
    if (!isDesktop) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isIndexOpen) {
        setIsIndexOpen(false);
        return;
      }
      if (overlayOpenRef.current) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        targetOffsetRef.current += 1;
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        targetOffsetRef.current -= 1;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDesktop, isIndexOpen]);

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

    targetOffsetRef.current = dragStartOffsetRef.current + dx / 240;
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
    ? PUBLICATIONS.findIndex((p) => p.id === selectedPublication.id)
    : -1;

  const handleModalStep = useCallback(
    (delta: -1 | 1) => {
      if (!selectedPublication) return;
      const currentIdx = PUBLICATIONS.findIndex(
        (p) => p.id === selectedPublication.id
      );
      const nextIdx = positiveMod(currentIdx + delta, count);
      setSelectedPublication(PUBLICATIONS[nextIdx]);
    },
    [count, selectedPublication]
  );

  return (
    <>
      <section
        ref={containerRef}
        data-nav-theme="light"
        className="relative min-h-svh w-full bg-parchment text-ink lg:h-svh lg:overflow-hidden"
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
            DESKTOP PINNED SWISS-EDITORIAL MONOGRAPH ARCHIVE
           ============================================================ */}
        <div className="relative hidden h-full w-full lg:flex lg:flex-col">
          {/* Upper Architectural Editorial Header Band */}
          <header className="relative z-20 mx-auto w-full max-w-[1560px] px-10 pt-[104px] xl:px-14 xl:pt-[112px]">
            <div className="flex items-start justify-between gap-8 border-b border-ink/10 pb-5">
              {/* Left: Calm BCN Editorial Title */}
              <div>
                <div
                  data-pub-reveal
                  className="flex items-center gap-2.5 text-xs"
                >
                  <span className="font-nepali text-[15px] text-forest">
                    प्रकाशन संग्रह
                  </span>
                  <span className="text-ink/20">/</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
                    Bird Conservation Nepal · 2010–2026
                  </span>
                </div>

                <h1
                  data-pub-reveal
                  className="mt-1.5 font-display text-[clamp(2.85rem,4.3vw,4.3rem)] font-medium leading-[0.94] tracking-[-0.025em] text-ink"
                >
                  Field Guides, Reports{" "}
                  <span className="italic text-ink/78">&amp; Archive.</span>
                </h1>
              </div>

              {/* Right: Side-by-Side Newsletters Link (underlined + arrow) & Friendly Rounded Ghost Index Button */}
              <div
                data-pub-reveal
                className="flex shrink-0 items-center gap-6 pt-1"
              >
                <a
                  href={BCN_NEWSLETTERS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest underline underline-offset-[5px] decoration-forest/45 transition-colors hover:text-forest-hover hover:decoration-forest"
                >
                  <span>Newsletters</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsIndexOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/22 bg-transparent px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-ink/45 hover:bg-ink/[0.04]"
                >
                  <List className="h-3.5 w-3.5 text-ink/75" aria-hidden="true" />
                  <span>Index</span>
                  <span className="font-mono text-[11.5px] text-mist">
                    ({count})
                  </span>
                </button>
              </div>
            </div>
          </header>

          {/* Escalating Bottom-Aligned Monograph Stage (100% GPU-composited transform loop) */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Publications exhibition shelf — scroll or drag horizontally to browse"
            className="relative z-10 isolate flex-1 w-full cursor-grab active:cursor-grabbing select-none"
          >
            {PUBLICATIONS.map((pub, pubIndex) => {
              const isHovered = hoveredIdx === pubIndex;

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
                  {/* Hover-only editorial folio tag flush above the book's top-left corner */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -top-9 left-0 flex items-center gap-1.5 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.14em] text-ink transition-opacity duration-200",
                      isHovered ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-ochre" />
                    <span className="font-semibold">{pub.shortTitle}</span>
                    <span className="text-mist">· {pub.year}</span>
                  </div>

                  {/* Tactile Bound Book Button (lifts cleanly on hover; inner entrance wrapper avoids scroll transform conflict) */}
                  <div data-pub-book-enter>
                    <button
                      type="button"
                      onClick={() => {
                        if (didDragMoveRef.current) return;
                        setSelectedPublication(pub);
                      }}
                      aria-label={`Inspect ${pub.title} (${pub.publishedDate})`}
                      className={cn(
                        "block w-full text-left transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre",
                        isHovered ? "-translate-y-3" : "translate-y-0"
                      )}
                    >
                      <PublicationBookObject
                        title={pub.title}
                        coverImage={pub.coverImage}
                        spineColor={pub.spineColor}
                        sizes="460px"
                        priority
                        pageThickness={9}
                        elevated={isHovered}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            MOBILE & TABLET RESPONSIVE BOOK SHELF (< 1024px)
           ============================================================ */}
        <div className="relative z-10 mx-auto max-w-[1024px] px-5 pt-28 pb-20 sm:px-8 lg:hidden">
          <div className="flex items-center gap-2">
            <span className="font-nepali text-sm text-forest">
              प्रकाशन संग्रह
            </span>
            <span className="text-ink/20">/</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              Bird Conservation Nepal
            </span>
          </div>

          <h1 className="mt-2 font-display text-4xl font-medium leading-[0.96] tracking-[-0.02em] text-ink sm:text-5xl">
            Field Guides, Reports{" "}
            <span className="italic text-ink/78">&amp; Archive.</span>
          </h1>

          <div className="mt-5 flex items-center gap-5 border-b border-ink/12 pb-4">
            <a
              href={BCN_NEWSLETTERS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest underline underline-offset-4 decoration-forest/45"
            >
              <span>Newsletters</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsIndexOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-ink/22 px-4 py-1.5 text-sm font-medium text-ink"
            >
              <List className="h-3.5 w-3.5 text-ink/75" aria-hidden="true" />
              <span>Index ({count})</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-7">
            {PUBLICATIONS.map((pub, index) => (
              <article key={pub.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedPublication(pub)}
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
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ochre">
                      {pub.publishedDate}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-medium leading-tight text-ink">
                      <button
                        type="button"
                        onClick={() => setSelectedPublication(pub)}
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
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    ) : pub.accessType === "read-online" && pub.viewUrl ? (
                      <a
                        href={pub.viewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Read Online
                      </a>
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
                      Publication Index
                    </h2>
                    <p className="mt-1 font-sans text-[13px] text-mist">
                      {indexResults.length} of {count} volumes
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
                      No matching publications
                    </p>
                    <p className="mx-auto max-w-[260px] text-[13px] text-mist">
                      Try another title, district, or publication year.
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
                      const originalIndex = PUBLICATIONS.findIndex(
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
                                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-mist">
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
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-forest/25 px-3 py-1.5 text-[11.5px] font-medium text-forest transition-colors hover:bg-forest hover:text-paper"
                                >
                                  <Download className="h-3 w-3" />
                                  PDF
                                </a>
                              ) : pub.accessType === "read-online" &&
                                pub.viewUrl ? (
                                <a
                                  href={pub.viewUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-[11.5px] font-medium text-ink/80 transition-colors hover:border-ink hover:text-ink"
                                >
                                  <BookOpen className="h-3 w-3" />
                                  Read
                                </a>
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
        currentIndex={selectedModalIndex >= 0 ? selectedModalIndex : 0}
        totalCount={count}
        onClose={() => setSelectedPublication(null)}
        onStep={handleModalStep}
      />
    </>
  );
}
