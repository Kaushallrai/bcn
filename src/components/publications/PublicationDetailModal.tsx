"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  Mail,
  X,
} from "lucide-react";
import { PublicationBookObject } from "@/components/publications/PublicationBookObject";
import type { PublicationItem } from "@/types/publications";

interface PublicationDetailModalProps {
  publication: PublicationItem | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onStep: (delta: -1 | 1) => void;
}

export function PublicationDetailModal({
  publication,
  currentIndex,
  totalCount,
  onClose,
  onStep,
}: PublicationDetailModalProps) {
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

  return (
    <AnimatePresence>
      {publication && (
        <motion.div
          key="pub-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          data-lenis-prevent
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-canopy/55 p-4 sm:p-8 backdrop-blur-[4px]"
        >
          <motion.div
            key={publication.id}
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative flex max-h-[90svh] w-full max-w-[980px] flex-col overflow-hidden border border-ink/14 bg-parchment shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-ochre" />
                <span>{publication.category}</span>
                <span className="text-ink/25">/</span>
                <span>
                  {String(currentIndex + 1).padStart(2, "0")} of{" "}
                  {String(totalCount).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close publication details"
                className="flex h-8 w-8 items-center justify-center text-ink/70 transition-colors hover:bg-ink/6 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body Split */}
            <div
              data-lenis-prevent
              className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[0.95fr_1.05fr]"
            >
              {/* Left Plinth: Physical Bound Book */}
              <div className="relative flex items-center justify-center border-b border-ink/10 bg-parchment-deep/75 px-8 py-10 md:border-r md:border-b-0 sm:px-12 sm:py-12">
                <div className="w-full max-w-[260px] sm:max-w-[300px]">
                  <PublicationBookObject
                    title={publication.title}
                    coverImage={publication.coverImage}
                    spineColor={publication.spineColor}
                    sizes="(max-width: 768px) 260px, 320px"
                    pageThickness={10}
                    elevated
                    priority
                  />
                </div>
              </div>

              {/* Right Column: Bibliographic Record */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                    Published {publication.publishedDate}
                  </p>

                  <h2
                    id="pub-modal-title"
                    className="mt-3 font-display text-3xl leading-[1.06] font-semibold tracking-[-0.02em] text-ink sm:text-4xl"
                  >
                    {publication.title}
                  </h2>

                  <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-ink/80">
                    {publication.summary}
                  </p>

                  {/* Structured Bibliographic Ledger */}
                  <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-ink/10 pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                        Publisher
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {publication.publisher}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                        Geographic Scope
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {publication.region}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                        Format
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {publication.accessType === "pdf"
                          ? "Digital PDF Monograph"
                          : publication.accessType === "read-online"
                            ? "Online Reference Edition"
                            : "Print Archive Volume"}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                        Catalogue ID
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-ink/80">
                        BCN-PUB-{publication.id}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-8 border-t border-ink/10 pt-6">
                  <div className="flex flex-wrap items-center gap-3">
                    {publication.accessType === "pdf" && publication.pdfUrl && (
                      <a
                        href={publication.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-forest-hover"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    )}

                    {publication.accessType === "read-online" &&
                      publication.viewUrl && (
                        <a
                          href={publication.viewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-forest-hover"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Read Online
                        </a>
                      )}

                    {publication.accessType === "archive" && (
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2.5 bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-forest"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Request Print Copy
                      </Link>
                    )}

                    <a
                      href={publication.detailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-ink/18 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-ink/40 hover:text-ink"
                    >
                      BCN Record
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {publication.accessType === "archive" && (
                    <p className="mt-3 text-xs leading-relaxed text-mist">
                      Digital file is currently unavailable online. Reference
                      copies are held at the BCN library in Lazimpat, Kathmandu.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Volume Stepper */}
            <div className="flex items-center justify-between border-t border-ink/10 bg-parchment-deep/45 px-6 py-3 sm:px-8">
              <button
                type="button"
                onClick={() => onStep(-1)}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/75 transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Volume
              </button>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mist sm:inline">
                Use arrow keys to browse · Esc to close
              </span>

              <button
                type="button"
                onClick={() => onStep(1)}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/75 transition-colors hover:text-ink"
              >
                Next Volume
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
