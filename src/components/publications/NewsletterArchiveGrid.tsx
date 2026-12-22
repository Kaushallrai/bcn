"use client";

import { useMemo, useState } from "react";
import { BookOpen, Download, Search, X } from "lucide-react";
import { PublicationBookObject } from "@/components/publications/PublicationBookObject";
import { Footer } from "@/components/layout/Footer";
import type { PublicationCategory, PublicationItem } from "@/types/publications";
import { cn } from "@/lib/utils";

type SeriesFilter = "All" | PublicationCategory;

const SERIES_FILTERS: readonly { label: string; value: SeriesFilter }[] = [
  { label: "All Issues", value: "All" },
  { label: "Munal", value: "Munal Newsletter" },
  { label: "Danphe", value: "Danphe Newsletter" },
  { label: "Vulture Bulletin", value: "Vulture Bulletin" },
];

interface NewsletterArchiveGridProps {
  newsletters: readonly PublicationItem[];
  onSelect: (
    newsletter: PublicationItem,
    triggerEl?: HTMLElement | null,
    mode?: "details" | "reader"
  ) => void;
}

export function NewsletterArchiveGrid({
  newsletters,
  onSelect,
}: NewsletterArchiveGridProps) {
  const [series, setSeries] = useState<SeriesFilter>("All");
  const [query, setQuery] = useState("");

  const countsBySeries = useMemo(() => {
    const map: Record<string, number> = { All: newsletters.length };
    for (const item of newsletters) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [newsletters]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return newsletters.filter((item) => {
      if (series !== "All" && item.category !== series) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.publishedDate.toLowerCase().includes(q) ||
        String(item.year).includes(q)
      );
    });
  }, [newsletters, series, query]);

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-[1560px] flex-1 px-5 pt-6 pb-20 sm:px-8 lg:px-10 xl:px-14">
        {/* Filter Bar: Series Pills + Minimal Search */}
        <div className="flex flex-col gap-4 border-b border-ink/10 pb-5 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter newsletters by series"
            className="flex flex-wrap items-center gap-2"
          >
            {SERIES_FILTERS.map((opt) => {
              const active = series === opt.value;
              const count = countsBySeries[opt.value] ?? 0;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSeries(opt.value)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                    active
                      ? "border-forest bg-forest text-paper"
                      : "border-ink/14 bg-paper/70 text-ink/75 hover:border-ink/35 hover:text-ink"
                  )}
                >
                  <span>{opt.label}</span>
                  <span
                    className={cn(
                      "text-[11.5px] tabular-nums",
                      active ? "text-paper/80" : "text-mist"
                    )}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex w-full items-center border-b border-ink/20 pb-1.5 transition-colors focus-within:border-ink md:w-[290px]">
            <Search
              className="mr-2 h-4 w-4 shrink-0 text-mist"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search issue, series, or year..."
              aria-label="Search newsletters"
              className="w-full bg-transparent font-sans text-[13.5px] text-ink placeholder:text-mist/70 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="ml-1.5 p-0.5 text-mist transition-colors hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Grid Results */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl text-ink">
              No matching newsletters
            </p>
            <p className="mt-2 text-sm text-mist">
              Try a different issue name, series filter, or year.
            </p>
            <button
              type="button"
              onClick={() => {
                setSeries("All");
                setQuery("");
              }}
              className="mt-5 inline-flex items-center rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-forest hover:bg-forest hover:text-paper"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-7 lg:gap-y-12">
            {filtered.map((item, idx) => (
              <article key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={(e) => onSelect(item, e.currentTarget)}
                  aria-label={`Inspect ${item.title} (${item.publishedDate})`}
                  className="block w-full text-left transition-transform duration-300 ease-out group-hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre"
                >
                  <PublicationBookObject
                    title={item.title}
                    coverImage={item.coverImage}
                    spineColor={item.spineColor}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 24vw, 18vw"
                    priority={idx < 5}
                    pageThickness={6}
                  />
                </button>

                <div className="mt-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-ochre">
                      {item.publishedDate}
                    </p>
                    <h2 className="mt-1 font-display text-[19px] font-medium leading-tight text-ink">
                      <button
                        type="button"
                        onClick={(e) => onSelect(item, e.currentTarget)}
                        className="text-left transition-colors hover:text-forest"
                      >
                        {item.title}
                      </button>
                    </h2>
                    <p className="mt-0.5 text-[12px] text-mist">
                      {item.category}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    {item.accessType === "pdf" && item.pdfUrl ? (
                      <a
                        href={item.pdfUrl}
                        download={`${item.slug}.pdf`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest transition-colors hover:text-forest-hover"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    ) : item.accessType === "read-online" && item.viewUrl ? (
                      <button
                        type="button"
                        onClick={(e) => onSelect(item, e.currentTarget, "reader")}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest transition-colors hover:text-forest-hover"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Read Online</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
