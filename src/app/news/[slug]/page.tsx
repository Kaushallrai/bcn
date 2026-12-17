import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NewsArticleAnimator } from "@/components/news/NewsArticleAnimator";
import {
  NEWS_ARTICLES,
  getNewsArticleBySlug,
  getRelatedNewsArticles,
} from "@/data/newsArticles";
import { BCN_ORGANIZATION } from "@/data/organization";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);

  if (!article) {
    return {
      title: "Dispatch Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | BirdLife Nepal (BCN)`,
      description: article.excerpt,
      type: "article",
      publishedTime: article.isoDate,
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedNewsArticles(article.slug, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    image: article.image,
    author: {
      "@type": "Organization",
      name: BCN_ORGANIZATION.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: BCN_ORGANIZATION.legalName,
      alternateName: BCN_ORGANIZATION.brandName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar tone="light" />

      <main
        data-nav-theme="light"
        className="min-h-screen bg-parchment text-ink pt-28 sm:pt-32 lg:pt-36 pb-20 [word-spacing:0.1em]"
      >
        <NewsArticleAnimator>
          <article className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
            {/* Top Breadcrumb & Masthead Hairline */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
              <Link
                href="/news"
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:text-forest"
              >
                <ArrowLeft
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>All News Dispatches</span>
              </Link>

              <div className="flex items-center gap-4 text-xs text-mist">
                <span className="font-mono">{article.publishedDate}</span>
                <span aria-hidden="true">/</span>
                <span className="text-forest font-medium">
                  {article.category}
                </span>
              </div>
            </div>
            <div
              data-article-rule
              aria-hidden="true"
              className="h-[2px] w-full bg-ink"
            />

            {/* Editorial Header */}
            <header className="pt-8 pb-10 border-b border-ink/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-9">
                <h1
                  data-article-header-item
                  className="font-sans text-3xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.12] tracking-[-0.012em] text-ink max-w-4xl"
                >
                  {article.title}
                </h1>
                <p
                  data-article-header-item
                  className="mt-6 text-xs sm:text-[13px] leading-[1.65] uppercase italic tracking-[0.03em] text-ink/75 max-w-3xl"
                >
                  {article.leadDeck}
                </p>
              </div>

              <div
                data-article-header-item
                className="lg:col-span-3 lg:text-right space-y-1 text-xs text-mist"
              >
                <p className="font-mono text-ink">{article.location}</p>
                <p>{article.readTime}</p>
              </div>
            </header>

            {/* Main Reading Grid: Photography + 65ch Prose + Field Ledger Sidebar */}
            <div
              data-article-body
              className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14"
            >
              <div className="lg:col-span-8 space-y-10">
                <figure data-article-figure>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment-deep">
                    <div
                      data-article-parallax
                      className="absolute -inset-y-4 inset-x-0"
                    >
                      <Image
                        data-article-hero-img
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-xs leading-relaxed text-mist">
                    {article.imageCaption}
                  </figcaption>
                </figure>

                <div className="space-y-9 max-w-[65ch]">
                  {article.sections.map((section) => (
                    <section
                      key={section.heading}
                      data-article-section
                      className="space-y-4"
                    >
                      <h2 className="font-sans text-xl sm:text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph, idx) => (
                        <p
                          key={idx}
                          className="text-base leading-[1.75] text-ink/85"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </section>
                  ))}
                </div>

                <div
                  data-article-section
                  className="pt-6 border-t border-ink/15 text-xs text-mist"
                >
                  Source: {article.sourceNote}
                </div>
              </div>

              {/* Field Metadata Sidebar */}
              <aside
                data-article-aside
                aria-label="Dispatch Field Details"
                className="lg:col-span-4 space-y-8"
              >
                <div className="border-t-2 border-ink pt-5 space-y-5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                    Field Metadata
                  </h2>

                  <dl className="divide-y divide-ink/15 text-sm">
                    <div className="py-3 flex flex-col gap-1">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                        Published
                      </dt>
                      <dd className="text-ink">{article.publishedDate}</dd>
                    </div>

                    <div className="py-3 flex flex-col gap-1">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                        Location
                      </dt>
                      <dd className="text-ink">{article.location}</dd>
                    </div>

                    {article.partners && (
                      <div className="py-3 flex flex-col gap-1">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                          Partners
                        </dt>
                        <dd className="text-ink">{article.partners}</dd>
                      </div>
                    )}

                    {article.keySpecies && article.keySpecies.length > 0 && (
                      <div className="py-3 flex flex-col gap-1.5">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                          Focal Species
                        </dt>
                        <dd className="text-ink">
                          {article.keySpecies.join(", ")}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="border border-ink/20 bg-paper p-6 space-y-3">
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Media &amp; Research Enquiries
                  </h3>
                  <p className="text-sm leading-[1.6] text-ink/75">
                    For field datasets, high-resolution press requests, or IBA
                    collaboration, write directly to BCN&apos;s secretariat in
                    Lazimpat.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-ink bg-ink px-4 text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-forest hover:border-forest"
                    >
                      <span>Contact BCN</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/publications"
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-ink/25 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink"
                    >
                      <span>Publications</span>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>

            {/* Related Dispatches — Editorial Broadsheet Index */}
            <section
              data-related-section
              aria-label="More Field Dispatches"
              className="mt-20 pt-10"
            >
              <div
                data-related-rule
                aria-hidden="true"
                className="h-[2px] w-full bg-ink mb-10"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                    Continue Reading
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-ink">
                    More from BirdLife News
                  </h2>
                </div>
                <Link
                  href="/news"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-ink transition-colors"
                >
                  <span>All dispatches</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="divide-y divide-ink/15 border-t border-b border-ink/15">
                {relatedArticles.map((related) => (
                  <article
                    key={related.slug}
                    data-related-row
                    className="group py-6 sm:py-7"
                  >
                    <Link
                      href={`/news/${related.slug}`}
                      className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center focus-visible:outline-offset-4"
                    >
                      <div className="md:col-span-3">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment-deep">
                          <Image
                            src={related.image}
                            alt={related.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 24vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-7 space-y-2">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <span className="font-mono text-mist">
                            {related.publishedDate}
                          </span>
                          <span aria-hidden="true" className="text-ink/25">
                            /
                          </span>
                          <span className="font-medium text-forest">
                            {related.category}
                          </span>
                          <span aria-hidden="true" className="text-ink/25">
                            /
                          </span>
                          <span className="text-mist">{related.location}</span>
                        </div>

                        <h3 className="font-sans text-lg sm:text-[1.25rem] font-semibold leading-[1.32] text-ink group-hover:text-forest transition-colors">
                          {related.title}
                        </h3>

                        <p className="text-sm leading-[1.65] text-ink/75 line-clamp-2 max-w-[60ch]">
                          {related.excerpt}
                        </p>
                      </div>

                      <div className="md:col-span-2 flex md:flex-col items-center md:items-end justify-between gap-2 text-xs">
                        <span className="font-mono text-mist">
                          {related.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-ink group-hover:text-forest transition-colors">
                          <span>Read</span>
                          <ArrowUpRight
                            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          </article>
        </NewsArticleAnimator>
      </main>

      <Footer />
    </>
  );
}
