"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Loader2, PanelLeft, ZoomIn, ZoomOut } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { cn } from "@/lib/utils";

interface PdfCanvasReaderProps {
  url: string;
  title: string;
}

const PdfThumbnailItem = memo(function PdfThumbnailItem({
  pdf,
  pageNumber,
  isActive,
  onSelect,
  registerThumbEl,
}: {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  isActive: boolean;
  onSelect: (pageNumber: number) => void;
  registerThumbEl: (pageNumber: number, el: HTMLButtonElement | null) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(pageNumber <= 8);
  const [rendered, setRendered] = useState(false);

  const setRef = useCallback(
    (node: HTMLButtonElement | null) => {
      buttonRef.current = node;
      registerThumbEl(pageNumber, node);
    },
    [pageNumber, registerThumbEl]
  );

  useEffect(() => {
    const el = buttonRef.current;
    if (!el || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null =
      null;

    (async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 104;
        const thumbScale = targetWidth / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: thumbScale });
        const hiDpiViewport = page.getViewport({ scale: thumbScale * dpr });

        canvas.width = Math.floor(hiDpiViewport.width);
        canvas.height = Math.floor(hiDpiViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport: hiDpiViewport,
        });
        await renderTask.promise;
        if (!cancelled) setRendered(true);
      } catch {
        // Ignore cancelled renders
      }
    })();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, isVisible]);

  return (
    <button
      ref={setRef}
      type="button"
      onClick={() => onSelect(pageNumber)}
      onContextMenu={(e) => e.preventDefault()}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group flex w-full flex-col items-center rounded-lg px-2 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
        isActive ? "bg-forest/10" : "hover:bg-[#131A16]/5"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[3px] bg-white shadow-xs transition-all",
          isActive
            ? "ring-2 ring-forest shadow-sm"
            : "ring-1 ring-[#131A16]/12 group-hover:ring-[#131A16]/30"
        )}
      >
        {!rendered && (
          <div className="flex h-[136px] w-[104px] items-center justify-center bg-[#FAF8F3] text-[10px] text-[#58655E]">
            {pageNumber}
          </div>
        )}
        <canvas
          ref={canvasRef}
          className={rendered ? "block" : "hidden"}
        />
      </div>
      <span
        className={cn(
          "mt-1.5 text-[11px] tabular-nums transition-colors",
          isActive
            ? "font-semibold text-forest"
            : "text-[#58655E] group-hover:text-[#131A16]"
        )}
      >
        {pageNumber}
      </span>
    </button>
  );
});

const PdfPageCanvas = memo(function PdfPageCanvas({
  pdf,
  pageNumber,
  scale,
  registerPageEl,
}: {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
  registerPageEl: (pageNumber: number, el: HTMLDivElement | null) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(pageNumber <= 3);
  const [rendered, setRendered] = useState(false);

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      wrapperRef.current = node;
      registerPageEl(pageNumber, node);
    },
    [pageNumber, registerPageEl]
  );

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null =
      null;

    (async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const scaledViewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.floor(scaledViewport.width);
        canvas.height = Math.floor(scaledViewport.height);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport: scaledViewport,
        });
        await renderTask.promise;
        if (!cancelled) setRendered(true);
      } catch {
        // Ignore cancelled renders on zoom/unmount
      }
    })();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, scale, isVisible]);

  return (
    <div
      ref={setRef}
      data-pdf-page={pageNumber}
      onContextMenu={(e) => e.preventDefault()}
      className="relative flex min-h-[340px] flex-col items-center select-none"
    >
      <div className="relative overflow-hidden rounded-[4px] bg-white shadow-[0_8px_28px_rgba(19,26,22,0.12)] ring-1 ring-[#131A16]/10">
        {!rendered && (
          <div className="flex h-[520px] w-[380px] max-w-[82vw] items-center justify-center bg-[#FAF8F3] text-xs text-[#58655E]">
            Loading page {pageNumber}…
          </div>
        )}
        <canvas
          ref={canvasRef}
          className={rendered ? "block max-w-full h-auto" : "hidden"}
        />
      </div>
      <span className="mt-2 text-[11px] text-[#58655E] tabular-nums">
        Page {pageNumber}
      </span>
    </div>
  );
});

export function PdfCanvasReader({ url, title }: PdfCanvasReaderProps) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [showSidebar, setShowSidebar] = useState(true);
  const [scale, setScale] = useState(1.2);
  const [error, setError] = useState<string | null>(null);

  const scrollPaneRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const isSidebarHoveredRef = useRef(false);
  const pageElsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const thumbElsRef = useRef<Map<number, HTMLButtonElement>>(new Map());

  const registerPageEl = useCallback(
    (pageNumber: number, el: HTMLDivElement | null) => {
      if (el) {
        pageElsRef.current.set(pageNumber, el);
      } else {
        pageElsRef.current.delete(pageNumber);
      }
    },
    []
  );

  const registerThumbEl = useCallback(
    (pageNumber: number, el: HTMLButtonElement | null) => {
      if (el) {
        thumbElsRef.current.set(pageNumber, el);
      } else {
        thumbElsRef.current.delete(pageNumber);
      }
    },
    []
  );

  // Smoothly center the active thumbnail in the sidebar when scrolling the document
  // (pauses when hovering/scrolling the sidebar manually)
  useEffect(() => {
    const sidebar = sidebarRef.current;
    const thumb = thumbElsRef.current.get(activePage);
    if (!sidebar || !thumb || isSidebarHoveredRef.current) return;

    const targetTop = Math.max(
      0,
      thumb.offsetTop - sidebar.clientHeight / 2 + thumb.offsetHeight / 2
    );

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      sidebar.scrollTop = targetTop;
      return;
    }

    gsap.to(sidebar, {
      scrollTop: targetTop,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [activePage, showSidebar]);

  const handleJumpToPage = useCallback((pageNumber: number) => {
    setActivePage(pageNumber);
    const target = pageElsRef.current.get(pageNumber);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: {
      promise: Promise<PDFDocumentProxy>;
      destroy: () => Promise<void>;
    } | null = null;

    (async () => {
      try {
        setError(null);
        setPdf(null);
        setNumPages(0);
        setActivePage(1);

        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjsLib.getDocument({
          url,
          disableRange: false,
          disableStream: false,
        });
        const doc = await loadingTask.promise;
        if (cancelled) {
          loadingTask.destroy?.().catch(() => {});
          return;
        }
        setPdf(doc);
        setNumPages(doc.numPages);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not load document."
          );
        }
      }
    })();

    return () => {
      cancelled = true;
      loadingTask?.destroy?.().catch(() => {});
    };
  }, [url]);

  // Track which page is centered in the scroll pane to highlight its thumbnail
  useEffect(() => {
    const root = scrollPaneRef.current;
    if (!root || numPages === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestPage: number | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const p = Number(
              (entry.target as HTMLElement).dataset.pdfPage || 0
            );
            if (p > 0) {
              bestRatio = entry.intersectionRatio;
              bestPage = p;
            }
          }
        }
        if (bestPage !== null) {
          setActivePage(bestPage);
        }
      },
      {
        root,
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const el of pageElsRef.current.values()) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [numPages]);

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="flex flex-1 min-h-0 flex-col bg-[#EFECE3] select-none"
    >
      {/* Reader Sub-Toolbar (Sidebar Toggle, Page Counter, Zoom — No Download / Print) */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#131A16]/10 bg-[#FAF8F3]/90 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2.5 text-xs text-[#58655E]">
          {numPages > 1 && (
            <button
              type="button"
              onClick={() => setShowSidebar((v) => !v)}
              aria-label={showSidebar ? "Hide page thumbnails" : "Show page thumbnails"}
              aria-pressed={showSidebar}
              className={cn(
                "inline-flex size-7 items-center justify-center rounded-md border transition-colors",
                showSidebar
                  ? "border-forest/30 bg-forest/10 text-forest"
                  : "border-[#131A16]/12 bg-white/70 text-[#35403A] hover:bg-white hover:text-[#131A16]"
              )}
            >
              <PanelLeft className="size-3.5" aria-hidden="true" />
            </button>
          )}

          <span className="font-medium text-[#131A16]">View-only reader</span>
          {numPages > 0 && (
            <>
              <span aria-hidden="true" className="text-[#131A16]/25">
                ·
              </span>
              <span className="tabular-nums">
                Page {activePage} of {numPages}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setScale((s) => Math.max(0.75, +(s - 0.2).toFixed(2)))
            }
            aria-label="Zoom out"
            className="inline-flex size-7 items-center justify-center rounded-md border border-[#131A16]/12 bg-white/70 text-[#35403A] transition-colors hover:bg-white hover:text-[#131A16]"
          >
            <ZoomOut className="size-3.5" aria-hidden="true" />
          </button>
          <span className="w-11 text-center text-xs font-medium text-[#35403A] tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setScale((s) => Math.min(2.25, +(s + 0.2).toFixed(2)))
            }
            aria-label="Zoom in"
            className="inline-flex size-7 items-center justify-center rounded-md border border-[#131A16]/12 bg-white/70 text-[#35403A] transition-colors hover:bg-white hover:text-[#131A16]"
          >
            <ZoomIn className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split: Left Thumbnail Rail + Right Scrollable Document */}
      <div className="flex flex-1 min-h-0">
        {pdf && numPages > 1 && showSidebar && (
          <aside
            ref={sidebarRef}
            aria-label="Document pages"
            data-lenis-prevent
            onMouseEnter={() => {
              isSidebarHoveredRef.current = true;
              if (sidebarRef.current) gsap.killTweensOf(sidebarRef.current);
            }}
            onMouseLeave={() => {
              isSidebarHoveredRef.current = false;
            }}
            onWheel={() => {
              if (sidebarRef.current) gsap.killTweensOf(sidebarRef.current);
            }}
            className="hidden sm:flex w-[148px] lg:w-[162px] shrink-0 flex-col border-r border-[#131A16]/10 bg-[#FAF8F3]/85 overflow-y-auto overscroll-contain px-2.5 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {Array.from({ length: numPages }, (_, i) => (
                <PdfThumbnailItem
                  key={`thumb-${url}-${i + 1}`}
                  pdf={pdf}
                  pageNumber={i + 1}
                  isActive={activePage === i + 1}
                  onSelect={handleJumpToPage}
                  registerThumbEl={registerThumbEl}
                />
              ))}
            </div>
          </aside>
        )}

        {/* Scrollable Canvas Stack */}
        <div
          ref={scrollPaneRef}
          data-lenis-prevent
          aria-label={`Reading ${title}`}
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8"
        >
          {error ? (
            <div className="flex h-full flex-col items-center justify-center py-20 text-center">
              <p className="font-display text-xl text-[#131A16]">
                Unable to display document
              </p>
              <p className="mt-1.5 max-w-sm text-xs text-[#58655E]">{error}</p>
            </div>
          ) : !pdf ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-24 text-sm text-[#58655E]">
              <Loader2 className="size-5 animate-spin text-forest" />
              <span>Opening {title}…</span>
            </div>
          ) : (
            <div className="mx-auto flex max-w-[920px] flex-col items-center gap-6">
              {Array.from({ length: numPages }, (_, i) => (
                <PdfPageCanvas
                  key={`${url}-${i + 1}`}
                  pdf={pdf}
                  pageNumber={i + 1}
                  scale={scale}
                  registerPageEl={registerPageEl}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
