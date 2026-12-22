"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  usePresence,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Download,
  Mail,
  MapPin,
  Share2,
  X,
} from "lucide-react";
import { PublicationBookObject } from "@/components/publications/PublicationBookObject";
import type { PublicationItem } from "@/types/publications";
import { cn } from "@/lib/utils";

const PdfCanvasReader = dynamic(
  () =>
    import("@/components/publications/PdfCanvasReader").then(
      (m) => m.PdfCanvasReader
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 items-center justify-center bg-[#EFECE3] text-sm text-[#58655E]">
        Loading reader…
      </div>
    ),
  }
);

const OPEN_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const CLOSE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const OPEN_DURATION = 420;
const CLOSE_DURATION = 300;

function readRadius(el: Element | null) {
  if (!el) return 0;
  return parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
}

function getCollapsedState(
  panel: DOMRect,
  trigger: DOMRect,
  triggerRadius: number
) {
  const w = Math.min(trigger.width, panel.width);
  const h = Math.min(trigger.height, panel.height);
  const dx = trigger.left + trigger.width / 2 - (panel.left + panel.width / 2);
  const dy = trigger.top + trigger.height / 2 - (panel.top + panel.height / 2);
  const ix = (panel.width - w) / 2;
  const iy = (panel.height - h) / 2;
  return {
    transform: `translate(${dx}px, ${dy}px)`,
    clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${triggerRadius}px)`,
  };
}

function expandedClip(radius: number) {
  return `inset(0px 0px 0px 0px round ${radius}px)`;
}

interface PublicationDetailModalProps {
  publication: PublicationItem | null;
  triggerEl?: HTMLElement | null;
  initialMode?: "details" | "reader";
  currentIndex: number;
  totalCount: number;
  variant?: "publication" | "newsletter";
  onClose: () => void;
  onStep: (delta: -1 | 1) => void;
}

function MorphingPublicationPanel({
  publication,
  triggerEl,
  initialMode,
  currentIndex,
  totalCount,
  isNewsletter,
  onClose,
  onStep,
}: {
  publication: PublicationItem;
  triggerEl: HTMLElement | null;
  initialMode: "details" | "reader";
  currentIndex: number;
  totalCount: number;
  isNewsletter: boolean;
  onClose: () => void;
  onStep: (delta: -1 | 1) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState<"details" | "reader">(initialMode);
  const [isPresent, safeToRemove] = usePresence();
  const reduceMotion = useReducedMotion();
  const runningRef = useRef<Animation[]>([]);

  const readerUrl = publication.viewUrl ?? publication.pdfUrl ?? null;
  const isReaderActive = mode === "reader" && Boolean(readerUrl);

  const handleShare = async () => {
    try {
      const rawUrl =
        publication.pdfUrl ?? publication.viewUrl ?? publication.detailUrl;
      const url = rawUrl.startsWith("http")
        ? rawUrl
        : `${window.location.origin}${rawUrl}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const trigger = triggerEl && triggerEl.isConnected ? triggerEl : null;

    const cancelRunning = () => {
      runningRef.current.forEach((a) => a.cancel());
      runningRef.current = [];
    };

    if (isPresent) {
      cancelRunning();

      if (reduceMotion || !trigger) {
        runningRef.current = [
          panel.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 180,
            easing: "ease-out",
            fill: "backwards",
          }),
        ];
        return;
      }

      const from = getCollapsedState(
        panel.getBoundingClientRect(),
        trigger.getBoundingClientRect(),
        readRadius(trigger)
      );
      const morph = panel.animate(
        [
          { transform: from.transform, clipPath: from.clipPath },
          {
            transform: "translate(0px, 0px)",
            clipPath: expandedClip(readRadius(panel)),
          },
        ],
        { duration: OPEN_DURATION, easing: OPEN_EASE, fill: "backwards" }
      );
      const fade = panel.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 140,
        easing: "linear",
        fill: "backwards",
      });
      runningRef.current = [morph, fade];
      return;
    }

    const computed = getComputedStyle(panel);
    const currentTransform =
      computed.transform === "none" ? "translate(0px, 0px)" : computed.transform;
    const currentClip =
      computed.clipPath === "none"
        ? expandedClip(readRadius(panel))
        : computed.clipPath;
    const currentOpacity = parseFloat(computed.opacity);
    cancelRunning();

    const done = () => safeToRemove?.();

    if (reduceMotion || !trigger) {
      const fade = panel.animate(
        [{ opacity: currentOpacity }, { opacity: 0 }],
        { duration: 150, easing: "ease-out", fill: "forwards" }
      );
      runningRef.current = [fade];
      fade.finished.then(done, done);
      return;
    }

    const to = getCollapsedState(
      panel.getBoundingClientRect(),
      trigger.getBoundingClientRect(),
      readRadius(trigger)
    );
    const morph = panel.animate(
      [
        { transform: currentTransform, clipPath: currentClip },
        { transform: to.transform, clipPath: to.clipPath },
      ],
      { duration: CLOSE_DURATION, easing: CLOSE_EASE, fill: "forwards" }
    );
    const fade = panel.animate(
      [{ opacity: currentOpacity }, { opacity: 0 }],
      {
        duration: 120,
        delay: CLOSE_DURATION - 120,
        easing: "linear",
        fill: "both",
      }
    );
    runningRef.current = [morph, fade];
    Promise.all([morph.finished, fade.finished]).then(done, done);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPresent]);

  const formatLabel =
    publication.accessType === "pdf"
      ? isNewsletter
        ? "Digital PDF newsletter"
        : "Digital PDF monograph"
      : publication.accessType === "read-online"
        ? isNewsletter
          ? "Online newsletter edition"
          : "Online reference edition"
        : "Print archive copy";

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pub-modal-title"
      data-lenis-prevent
      onClick={(e) => e.stopPropagation()}
      className={cn(
        "pointer-events-auto relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#131A16]/15 bg-[#FAF8F3] text-[#131A16] shadow-2xl will-change-[transform,clip-path]",
        isReaderActive
          ? "h-[92svh] max-h-[92svh] max-w-[1060px]"
          : "max-h-[90svh] max-w-[1000px]"
      )}
    >
      {/* Top Bar — matches ProjectDetailModal friendly header bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#131A16]/10 bg-[#FAF8F3] px-5 py-3.5 sm:px-7">
        <div className="flex min-w-0 items-center gap-2.5">
          {isReaderActive ? (
            <>
              <button
                type="button"
                onClick={() => setMode("details")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#35403A] transition-colors hover:bg-[#131A16]/6 hover:text-[#131A16]"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Details</span>
              </button>
              <span aria-hidden="true" className="text-[#131A16]/20">
                /
              </span>
              <span
                id="pub-modal-title"
                className="truncate font-display text-lg font-semibold text-[#131A16]"
              >
                {publication.title}
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#131A16]/10 bg-[#EFECE3]/80 px-3 py-1 text-xs font-semibold text-[#131A16]">
                <span
                  className="size-2 rounded-full bg-forest"
                  aria-hidden="true"
                />
                {publication.category}
              </span>
              <span className="text-xs text-[#58655E] tabular-nums">
                {currentIndex + 1} of {totalCount}
              </span>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isReaderActive &&
            publication.accessType === "pdf" &&
            publication.pdfUrl && (
              <a
                href={publication.pdfUrl}
                download={`${publication.slug}.pdf`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-1.5 text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-forest-hover"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            )}

          {!isReaderActive && (
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#4A5750] transition-colors hover:bg-[#131A16]/6 hover:text-[#131A16]"
            >
              {copied ? (
                <Check className="size-3.5 text-forest" aria-hidden="true" />
              ) : (
                <Share2 className="size-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Link copied" : "Share"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex size-8 items-center justify-center rounded-md text-[#4A5750] transition-colors hover:bg-[#131A16]/8 hover:text-[#131A16]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {isReaderActive && readerUrl ? (
        <PdfCanvasReader url={readerUrl} title={publication.title} />
      ) : (
        /* Body Split */
        <div
          data-lenis-prevent
          className="grid flex-1 min-h-0 grid-cols-1 overflow-y-auto md:grid-cols-[0.92fr_1.08fr]"
        >
        {/* Left Plinth: Warm Soft Showcase */}
        <div className="relative flex items-center justify-center border-b border-[#131A16]/10 bg-[#EFECE3] px-8 py-10 md:border-r md:border-b-0 sm:px-12 sm:py-12">
          <div className="w-full max-w-[250px] sm:max-w-[290px]">
            <PublicationBookObject
              title={publication.title}
              coverImage={publication.coverImage}
              spineColor={publication.spineColor}
              sizes="(max-width: 768px) 250px, 300px"
              pageThickness={10}
              elevated
              priority
            />
          </div>
        </div>

        {/* Right Column: Friendly Reading Surface */}
        <div className="flex flex-col justify-between bg-[#FAF8F3] p-6 sm:p-8 lg:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#58655E]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="size-3.5 text-[#C87D32]"
                  aria-hidden="true"
                />
                {publication.publishedDate}
              </span>
              <span aria-hidden="true" className="text-[#131A16]/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="size-3.5 text-forest"
                  aria-hidden="true"
                />
                {publication.region}
              </span>
            </div>

            <h2
              id="pub-modal-title"
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#131A16] sm:text-[38px]"
            >
              {publication.title}
            </h2>

            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-[#35403A]">
              {publication.summary}
            </p>

            {/* Clean Divider Details — matches ProjectDetailModal dl style */}
            <dl className="mt-7 divide-y divide-[#131A16]/10 border-y border-[#131A16]/10 text-[13.5px]">
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[130px_1fr]">
                <dt className="text-[#58655E]">Publisher</dt>
                <dd className="font-medium text-[#131A16]">
                  {publication.publisher}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[130px_1fr]">
                <dt className="text-[#58655E]">Format</dt>
                <dd className="font-medium text-[#131A16]">{formatLabel}</dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[130px_1fr]">
                <dt className="text-[#58655E]">Catalogue ID</dt>
                <dd className="text-[#28332D] tabular-nums">
                  {isNewsletter ? "BCN-NEWS-" : "BCN-PUB-"}
                  {publication.id}
                </dd>
              </div>
            </dl>
          </div>

          {/* Friendly Rounded Primary & Secondary Actions */}
          <div className="mt-8 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              {publication.accessType === "pdf" && publication.pdfUrl && (
                <>
                  <a
                    href={publication.pdfUrl}
                    download={`${publication.slug}.pdf`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-5 py-3 text-[13.5px] font-semibold text-[#FAF8F3] transition-colors hover:bg-forest-hover"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download PDF
                  </a>

                  <button
                    type="button"
                    onClick={() => setMode("reader")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#131A16]/15 bg-white/60 px-4 py-3 text-[13.5px] font-medium text-[#131A16] transition-colors hover:border-[#131A16]/30 hover:bg-white"
                  >
                    <BookOpen className="size-4 text-[#4A5750]" aria-hidden="true" />
                    <span>Read online</span>
                  </button>
                </>
              )}

              {publication.accessType === "read-online" &&
                publication.viewUrl && (
                  <button
                    type="button"
                    onClick={() => setMode("reader")}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-5 py-3 text-[13.5px] font-semibold text-[#FAF8F3] transition-colors hover:bg-forest-hover"
                  >
                    <BookOpen className="size-4" aria-hidden="true" />
                    Read online
                  </button>
                )}

              {publication.accessType === "archive" && (
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-5 py-3 text-[13.5px] font-semibold text-[#FAF8F3] transition-colors hover:bg-forest-hover"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Request print copy
                </Link>
              )}
            </div>

            {publication.accessType === "archive" && (
              <p className="mt-3 text-xs leading-relaxed text-[#58655E]">
                Digital file is currently unavailable online. Reference copies
                are held at the BCN library in Lazimpat, Kathmandu.
              </p>
            )}
          </div>
        </div>
      </div>
      )}

      {/* Bottom Friendly Stepper Bar */}
      <div className="flex shrink-0 items-center justify-between border-t border-[#131A16]/10 bg-[#EFECE3]/85 px-5 py-3 sm:px-7">
        <button
          type="button"
          onClick={() => onStep(-1)}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#35403A] transition-colors hover:bg-[#131A16]/6 hover:text-[#131A16]"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{isNewsletter ? "Previous issue" : "Previous volume"}</span>
        </button>

        <span className="hidden text-xs text-[#58655E] sm:inline">
          Use arrow keys to browse · Esc to close
        </span>

        <button
          type="button"
          onClick={() => onStep(1)}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#35403A] transition-colors hover:bg-[#131A16]/6 hover:text-[#131A16]"
        >
          <span>{isNewsletter ? "Next issue" : "Next volume"}</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PublicationDetailModal({
  publication,
  triggerEl = null,
  initialMode = "details",
  currentIndex,
  totalCount,
  variant = "publication",
  onClose,
  onStep,
}: PublicationDetailModalProps) {
  const isNewsletter = variant === "newsletter";

  useEffect(() => {
    if (!publication) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onStep(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onStep(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [publication, onClose, onStep]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence initial={false} mode="sync">
      {publication && (
        <>
          <motion.div
            key="pub-morph-backdrop"
            className="fixed inset-0 z-[85] h-full w-full bg-[#0B1912]/72"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: CLOSE_DURATION / 1000, ease: "easeOut" },
            }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onClick={onClose}
          />
          <div
            key="pub-morph-container"
            data-lenis-prevent
            onClick={onClose}
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 lg:p-8"
          >
            <MorphingPublicationPanel
              publication={publication}
              triggerEl={triggerEl}
              initialMode={initialMode}
              currentIndex={currentIndex}
              totalCount={totalCount}
              isNewsletter={isNewsletter}
              onClose={onClose}
              onStep={onStep}
            />
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
