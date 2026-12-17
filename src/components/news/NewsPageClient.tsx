"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Pause, Play, Search, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { NEWS_ARTICLES } from "@/data/newsArticles";
import type { NewsArticle } from "@/types/news";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TICKER_TEXT =
  "Bird Conservation Nepal (BCN): Official BirdLife International Partner in Nepal since 1982. Field dispatches, species recovery, and Important Bird Area updates from Lazimpat, Kathmandu.";

function matchesSearch(article: NewsArticle, query: string): boolean {
  if (!query) return true;
  const haystack = [
    article.title,
    article.shortTitle,
    article.excerpt,
    article.location,
    article.category,
    ...(article.keySpecies ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export function NewsPageClient() {
  const containerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [tickerPaused, setTickerPaused] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleArticles = useMemo(
    () =>
      NEWS_ARTICLES.filter((article) =>
        matchesSearch(article, normalizedQuery)
      ),
    [normalizedQuery]
  );

  const leadVisual = useMemo(
    () => visibleArticles.find((a) => a.placement === "lead-visual") ?? null,
    [visibleArticles]
  );

  const companionVisuals = useMemo(
    () => visibleArticles.filter((a) => a.placement === "companion-visual"),
    [visibleArticles]
  );

  const leftBriefs = useMemo(
    () => visibleArticles.filter((a) => a.placement === "left-brief"),
    [visibleArticles]
  );

  const featureInterview = useMemo(
    () =>
      visibleArticles.find((a) => a.placement === "feature-interview") ?? null,
    [visibleArticles]
  );

  const centerReports = useMemo(
    () => visibleArticles.filter((a) => a.placement === "center-report"),
    [visibleArticles]
  );

  const rightBriefs = useMemo(
    () => visibleArticles.filter((a) => a.placement === "right-brief"),
    [visibleArticles]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-news-utility]", {
          y: -10,
          opacity: 0,
          duration: 0.55,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-news-rule]",
            {
              scaleX: 0,
              transformOrigin: "center center",
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.inOut",
              clearProps: "transform",
            },
            0.05
          )
          .from(
            "[data-news-word]",
            {
              yPercent: 108,
              duration: 0.9,
              stagger: 0.09,
              ease: "power4.out",
              clearProps: "transform",
            },
            0.14
          )
          .from(
            "[data-news-col-head]",
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            0.34
          )
          .from(
            "[data-news-lead-frame]",
            {
              clipPath: "inset(8% 0% 0% 0%)",
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath,opacity",
            },
            0.38
          )
          .from(
            "[data-news-lead-img]",
            {
              scale: 1.08,
              duration: 1.15,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.38
          )
          .from(
            "[data-news-above-fold]",
            {
              y: 22,
              opacity: 0,
              duration: 0.72,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.42
          );

        // Scroll-triggered reveals for lower newspaper stories
        const scrollItems = gsap.utils.toArray<HTMLElement>(
          "[data-news-scroll-item]"
        );
        scrollItems.forEach((item) => {
          gsap.from(item, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Ticker strip rule & entrance
        gsap.from("[data-news-ticker-band]", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-news-ticker-band]",
            start: "top 92%",
            once: true,
          },
        });
      });

      // Subtle desktop-only scrub parallax on the lead visual photograph
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const leadParallax = containerRef.current?.querySelector(
            "[data-news-parallax]"
          );
          if (leadParallax) {
            gsap.fromTo(
              leadParallax,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-news-lead-frame]",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }
      );
    },
    { scope: containerRef }
  );

  const handleToggleSearch = () => {
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => searchInputRef.current?.focus(), 60);
      } else {
        setSearchQuery("");
      }
      return next;
    });
  };

  return (
    <>
      <Navbar tone="light" />

      <main
        ref={containerRef}
        data-nav-theme="light"
        className="min-h-screen bg-parchment text-ink pt-28 sm:pt-32 lg:pt-36 [word-spacing:0.1em]"
      >
        {/* Editorial Masthead Band */}
        <section
          aria-label="BirdLife Nepal News Masthead"
          className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12"
        >
          {/* Quiet Masthead Utility Row */}
          <div
            data-news-utility
            className="flex flex-wrap items-center justify-between gap-4 pb-5 text-sm font-medium text-ink/80"
          >
            <div className="flex items-center gap-3">
              <span className="font-nepali text-sm text-forest">
                नेपाल पंक्षी संरक्षण संघ
              </span>
              <span aria-hidden="true" className="text-ink/25">
                /
              </span>
              <span className="text-xs sm:text-sm text-mist">
                Kathmandu, Est. 1982
              </span>
            </div>

            <div className="flex items-center gap-6 sm:gap-9">
              <Link
                href="/publications"
                className="inline-flex min-h-[44px] items-center text-sm text-ink/85 transition-colors hover:text-forest underline-offset-4 hover:underline"
              >
                Publications
              </Link>
              <button
                type="button"
                onClick={handleToggleSearch}
                aria-expanded={searchOpen}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-ink/85 transition-colors hover:text-forest"
              >
                {searchOpen ? (
                  <X className="size-3.5" aria-hidden="true" />
                ) : (
                  <Search className="size-3.5" aria-hidden="true" />
                )}
                <span>{searchOpen ? "Close" : "Search"}</span>
              </button>
            </div>
          </div>

          {/* Heavy Top Broadsheet Rule */}
          <div
            data-news-rule
            aria-hidden="true"
            className="h-[3px] w-full bg-ink"
          />

          {/* Centered Monumental Broadsheet Title with Clipped Ink Reveal */}
          <div className="py-5 sm:py-6 lg:py-7 text-center overflow-hidden">
            <h1 className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.38em] font-sans font-semibold uppercase tracking-[-0.015em] leading-[0.94] text-ink text-[clamp(2.5rem,7.8vw,7.4rem)] select-none">
              <span className="overflow-hidden inline-block py-1">
                <span data-news-word className="inline-block">
                  BIRDLIFE
                </span>
              </span>
              <span className="overflow-hidden inline-block py-1">
                <span data-news-word className="inline-block">
                  NEWS.
                </span>
              </span>
            </h1>
          </div>

          {/* Heavy Bottom Broadsheet Rule */}
          <div
            data-news-rule
            aria-hidden="true"
            className="h-[3px] w-full bg-ink"
          />

          {/* Optional Minimal Inline Newspaper Search Strip */}
          {searchOpen && (
            <div className="py-3.5 border-b border-ink/20 flex items-center gap-3">
              <label htmlFor="broadsheet-search" className="sr-only">
                Search BirdLife News by title, place, or species
              </label>
              <Search
                className="size-4 text-mist shrink-0"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="broadsheet-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dispatches by bird species, district, or topic..."
                className="h-9 flex-1 bg-transparent text-sm text-ink placeholder:text-mist/75 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs font-medium text-mist hover:text-ink px-2 py-1"
                >
                  Clear ({visibleArticles.length})
                </button>
              )}
            </div>
          )}
        </section>

        {/* Primary 3-Column Newspaper Broadsheet Spread (All 15 Stories) */}
        <section
          aria-label="BirdLife Nepal Newspaper Broadsheet"
          className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12 pt-6 pb-16 lg:pb-20"
        >
          {visibleArticles.length === 0 ? (
            <div className="border-t border-ink/20 pt-10">
              <div className="border border-ink/15 bg-paper p-8 max-w-lg">
                <p className="font-sans text-lg font-medium text-ink">
                  No dispatches match &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="mt-2 text-sm text-mist">
                  Clear your search to view all {NEWS_ARTICLES.length}{" "}
                  conservation stories in this issue.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-5 inline-flex min-h-[44px] items-center border border-ink px-5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Show all stories
                </button>
              </div>
            </div>
          ) : (
            <div className="border-t border-ink/20 pt-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 lg:divide-x lg:divide-ink/20">
                {/* COLUMN 1: Events & Fieldwork */}
                <div className="lg:col-span-4 lg:pr-7 flex flex-col">
                  <div
                    data-news-col-head
                    className="flex items-center justify-between pb-4"
                  >
                    <h2 className="text-xs font-medium text-mist">
                      Events &amp; Fieldwork
                    </h2>
                    <span className="font-mono text-[11px] text-mist">
                      {(leadVisual ? 1 : 0) +
                        companionVisuals.length +
                        leftBriefs.length}{" "}
                      stories
                    </span>
                  </div>

                  {/* Large Vertical Lead Feature Card */}
                  {leadVisual && (
                    <article
                      data-news-lead-frame
                      className="group relative overflow-hidden bg-canopy"
                    >
                      <Link
                        href={`/news/${leadVisual.slug}`}
                        className="block relative aspect-[3/3.85] w-full overflow-hidden focus-visible:outline-offset-[-3px]"
                      >
                        <div
                          data-news-parallax
                          className="absolute -inset-y-4 inset-x-0"
                        >
                          <Image
                            data-news-lead-img
                            src={leadVisual.image}
                            alt={leadVisual.imageAlt}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 33vw"
                            className="object-cover object-[64%_center] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-canopy/95 via-canopy/45 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-paper">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-paper/80 mb-2">
                            <span className="font-mono">
                              {leadVisual.shortDate}
                            </span>
                            <span>{leadVisual.category}</span>
                          </div>
                          <h3 className="font-sans text-2xl sm:text-[1.7rem] font-semibold leading-[1.18] text-paper group-hover:text-ochre-light transition-colors">
                            {leadVisual.shortTitle}
                          </h3>
                          <p className="mt-2.5 text-[13px] leading-[1.58] text-paper/88 line-clamp-3">
                            {leadVisual.excerpt}
                          </p>
                          <p className="mt-3 text-[11.5px] text-paper/70">
                            {leadVisual.location}
                          </p>
                        </div>
                      </Link>
                    </article>
                  )}

                  {/* Two Companion Photo Cards Underneath with Detail */}
                  {companionVisuals.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {companionVisuals.map((item) => (
                        <article
                          key={item.slug}
                          data-news-scroll-item
                          className="group border border-ink/15 bg-paper overflow-hidden flex flex-col"
                        >
                          <Link
                            href={`/news/${item.slug}`}
                            className="flex flex-col flex-1 focus-visible:outline-offset-[-3px]"
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment-deep">
                              <Image
                                src={item.image}
                                alt={item.imageAlt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              />
                            </div>
                            <div className="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
                              <div>
                                <div className="flex items-center justify-between gap-2 text-[11px] text-mist">
                                  <span className="font-mono">
                                    {item.shortDate}
                                  </span>
                                  <span className="text-forest font-medium">
                                    {item.category}
                                  </span>
                                </div>
                                <h3 className="mt-1.5 font-sans text-[14.5px] font-semibold leading-[1.32] text-ink group-hover:text-forest transition-colors">
                                  {item.shortTitle}
                                </h3>
                                <p className="mt-1.5 text-[12.5px] leading-[1.55] text-ink/75 line-clamp-3">
                                  {item.excerpt}
                                </p>
                              </div>
                              <p className="text-[11px] text-mist pt-2 border-t border-ink/10">
                                {item.location}
                              </p>
                            </div>
                          </Link>
                        </article>
                      ))}
                    </div>
                  )}

                  {/* Additional Left-Column Newspaper Briefs */}
                  {leftBriefs.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-ink/20 divide-y divide-ink/15">
                      {leftBriefs.map((item, idx) => (
                        <article
                          key={item.slug}
                          data-news-scroll-item
                          className={cn(
                            "group",
                            idx === 0 ? "pb-6" : "py-6",
                            idx === leftBriefs.length - 1 && "pb-0"
                          )}
                        >
                          <Link
                            href={`/news/${item.slug}`}
                            className="block focus-visible:outline-offset-4"
                          >
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-parchment-deep">
                              <Image
                                src={item.image}
                                alt={item.imageAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 30vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-3 text-[11.5px]">
                              <span className="font-mono text-mist">
                                {item.shortDate}
                              </span>
                              <span className="text-forest font-medium underline underline-offset-4 decoration-forest/35 group-hover:text-ink">
                                {item.category}
                              </span>
                            </div>
                            <h3 className="mt-2 font-sans text-[15.5px] font-semibold leading-[1.36] text-ink group-hover:text-forest transition-colors">
                              {item.shortTitle}
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-[1.6] text-ink/75 line-clamp-3">
                              {item.excerpt}
                            </p>
                            <p className="mt-2 text-[11.5px] text-mist">
                              {item.location}
                            </p>
                          </Link>
                        </article>
                      ))}
                    </div>
                  )}
                </div>

                {/* COLUMN 2: Center Editorial Dispatch + 4 Newspaper Reports */}
                <div className="lg:col-span-4 lg:px-7 flex flex-col">
                  <div
                    data-news-col-head
                    className="flex items-center justify-between pb-4"
                  >
                    <h2 className="text-xs font-medium text-mist">
                      Field dispatch &amp; reports
                    </h2>
                    <span className="font-mono text-[11px] text-mist">
                      {(featureInterview ? 1 : 0) + centerReports.length}{" "}
                      stories
                    </span>
                  </div>

                  {/* Lead Editorial Feature / Interview */}
                  {featureInterview && (
                    <article
                      data-news-above-fold
                      className="pb-8 border-b border-ink/20"
                    >
                      <Link
                        href={`/news/${featureInterview.slug}`}
                        className="group block"
                      >
                        <h3 className="font-sans text-[1.65rem] sm:text-[1.85rem] font-medium leading-[1.2] tracking-[-0.01em] text-ink group-hover:text-forest transition-colors">
                          {featureInterview.title}
                        </h3>
                      </Link>

                      <p className="mt-5 text-[11.5px] leading-[1.68] uppercase italic tracking-[0.03em] text-ink/75">
                        {featureInterview.leadDeck}
                      </p>

                      <div className="mt-6 space-y-5">
                        {featureInterview.sections.map((section) => (
                          <div key={section.heading} className="space-y-2.5">
                            <h4 className="font-sans text-[17px] font-medium leading-[1.35] text-ink">
                              {section.heading}
                            </h4>
                            {section.paragraphs.map((paragraph, idx) => (
                              <p
                                key={idx}
                                className="text-[13.5px] leading-[1.72] text-ink/82"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t border-ink/15 flex items-center justify-between gap-4">
                        <span className="text-xs text-mist">
                          {featureInterview.location}
                        </span>
                        <Link
                          href={`/news/${featureInterview.slug}`}
                          className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-ink transition-colors"
                        >
                          <span>Read full dispatch</span>
                          <ArrowUpRight
                            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  )}

                  {/* Center-Column Typographic Newspaper Reports */}
                  {centerReports.length > 0 && (
                    <div className="divide-y divide-ink/15">
                      {centerReports.map((report, idx) => (
                        <article
                          key={report.slug}
                          data-news-scroll-item
                          className={cn(
                            "group py-6",
                            idx === centerReports.length - 1 && "pb-0"
                          )}
                        >
                          <Link
                            href={`/news/${report.slug}`}
                            className="block focus-visible:outline-offset-4"
                          >
                            <div className="flex items-center justify-between gap-3 text-[11.5px]">
                              <span className="font-mono text-mist">
                                {report.shortDate}
                              </span>
                              <span className="text-forest font-medium underline underline-offset-4 decoration-forest/35 group-hover:text-ink">
                                {report.category}
                              </span>
                            </div>

                            <h3 className="mt-2 font-sans text-[17.5px] font-medium leading-[1.32] text-ink group-hover:text-forest transition-colors">
                              {report.title}
                            </h3>

                            <p className="mt-2 text-[13.5px] leading-[1.68] text-ink/78">
                              {report.excerpt}
                            </p>

                            <div className="mt-3 flex items-center justify-between gap-3 text-[11.5px] text-mist">
                              <span>{report.location}</span>
                              <span className="font-mono">
                                {report.readTime}
                              </span>
                            </div>
                          </Link>
                        </article>
                      ))}
                    </div>
                  )}
                </div>

                {/* COLUMN 3: Right Stacked Photographic News Feed (5 Stories) */}
                <div className="lg:col-span-4 lg:pl-7 flex flex-col">
                  <div
                    data-news-col-head
                    className="flex items-center justify-between pb-4"
                  >
                    <h2 className="text-xs font-medium text-mist">
                      Latest News
                    </h2>
                    <span className="font-mono text-[11px] text-mist">
                      {rightBriefs.length} briefs
                    </span>
                  </div>

                  <div className="divide-y divide-ink/15">
                    {rightBriefs.map((item, idx) => (
                      <article
                        key={item.slug}
                        data-news-above-fold={idx === 0 ? "" : undefined}
                        data-news-scroll-item={idx > 0 ? "" : undefined}
                        className={cn(
                          "group",
                          idx === 0 ? "pb-6" : "py-6",
                          idx === rightBriefs.length - 1 && "pb-0"
                        )}
                      >
                        <Link
                          href={`/news/${item.slug}`}
                          className="block focus-visible:outline-offset-4"
                        >
                          <div className="relative aspect-[16/9] w-full overflow-hidden bg-parchment-deep">
                            <Image
                              src={item.image}
                              alt={item.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 30vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3 text-[11.5px]">
                            <span className="font-mono text-mist">
                              {item.shortDate}
                            </span>
                            <span className="text-forest font-medium underline underline-offset-4 decoration-forest/35 group-hover:text-ink group-hover:decoration-ink transition-colors">
                              {item.category}
                            </span>
                          </div>

                          <h3 className="mt-2 font-sans text-[15.5px] font-semibold leading-[1.36] text-ink group-hover:text-forest transition-colors">
                            {item.shortTitle}
                          </h3>

                          <p className="mt-1.5 text-[13px] leading-[1.6] text-ink/75 line-clamp-2">
                            {item.excerpt}
                          </p>

                          <p className="mt-2 text-[11.5px] text-mist">
                            {item.location}
                          </p>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Bottom Broadsheet Ticker Strip (with WCAG Pause Control) */}
        <section
          data-news-ticker-band
          aria-label="Bird Conservation Nepal Institutional Wire"
          className="border-y border-ink/25 bg-paper/75"
        >
          <div className="mx-auto max-w-[1440px] flex items-center">
            <div className="relative flex-1 overflow-hidden py-3.5 sm:py-4">
              <div
                className={cn(
                  "flex w-max items-center whitespace-nowrap animate-news-ticker",
                  tickerPaused && "animate-news-ticker-paused"
                )}
              >
                <span className="pr-14 font-sans text-base sm:text-xl font-normal text-ink">
                  {TICKER_TEXT}
                </span>
                <span
                  aria-hidden="true"
                  className="pr-14 font-sans text-base sm:text-xl font-normal text-ink"
                >
                  {TICKER_TEXT}
                </span>
              </div>
            </div>

            <div className="shrink-0 border-l border-ink/20 bg-paper px-2 sm:px-3">
              <button
                type="button"
                onClick={() => setTickerPaused((prev) => !prev)}
                aria-pressed={tickerPaused}
                aria-label={
                  tickerPaused ? "Resume news ticker" : "Pause news ticker"
                }
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-2 text-xs font-medium text-ink/80 transition-colors hover:text-forest"
              >
                {tickerPaused ? (
                  <Play className="size-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="size-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {tickerPaused ? "Play" : "Pause"}
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
