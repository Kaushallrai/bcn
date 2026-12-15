import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Mountain, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BIRD_SPECIES_MAP, BIRD_SPECIES_PROFILES } from "@/data/birdSpecies";
import { BIRD_TIMELINE_RECORDS } from "@/data/birdExplorerData";
import { RECORD_CATEGORIES } from "@/types/birds";

export function generateStaticParams() {
  return BIRD_SPECIES_PROFILES.map((species) => ({
    slug: species.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const species = BIRD_SPECIES_MAP[slug];
  if (!species) {
    return { title: "Species Not Found" };
  }
  return {
    title: `${species.commonName} (${species.scientificName})`,
    description: species.summary,
  };
}

export default async function BirdSpeciesProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const species = BIRD_SPECIES_MAP[slug];

  if (!species) {
    notFound();
  }

  const timelineEntries = BIRD_TIMELINE_RECORDS.filter(
    (r) => r.speciesSlug === species.slug
  ).sort((a, b) => b.year - a.year);

  return (
    <>
      <Navbar />
      <main className="bg-parchment text-ink">
        {/* Top Canopy Monograph Header */}
        <section className="bg-canopy text-parchment pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8 xl:px-12">
          <div className="mx-auto max-w-[1280px]">
            <Link
              href="/birds"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ochre-light hover:text-paper transition-colors mb-8"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to Bird Explorer Atlas</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="border border-parchment/25 bg-canopy-mid px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ochre-light">
                    {species.conservationStatusLabel}
                  </span>
                  {species.protectedInNepal && (
                    <span className="inline-flex items-center gap-1.5 border border-[#4CC9A0]/35 bg-[#4CC9A0]/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#7AE0BE]">
                      <ShieldCheck className="size-3" aria-hidden="true" />
                      Protected under NPWC Act
                    </span>
                  )}
                  {species.endemicToNepal && (
                    <span className="border border-ochre-light/40 bg-ochre/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ochre-light">
                      Endemic to Nepal
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[0.95] text-paper">
                    {species.commonName}
                  </h1>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-1">
                    {species.nepaliName && (
                      <p className="font-nepali text-2xl text-ochre-light">
                        {species.nepaliName}
                      </p>
                    )}
                    <p className="font-display italic text-xl text-parchment/78">
                      {species.scientificName}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-parchment/55">
                      Family: {species.family}
                    </p>
                  </div>
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-parchment/84 max-w-xl">
                  {species.summary}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-parchment/15 pt-5 text-sm">
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment/55">
                      <Mountain className="size-3.5 text-ochre-light" aria-hidden="true" />
                      Elevation Range
                    </dt>
                    <dd className="mt-1 text-paper">{species.elevationRange}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment/55">
                      <MapPin className="size-3.5 text-ochre-light" aria-hidden="true" />
                      Primary Habitat
                    </dt>
                    <dd className="mt-1 text-paper">{species.habitat}</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/11] w-full overflow-hidden border border-parchment/18 bg-canopy-mid shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <Image
                    src={species.image}
                    alt={species.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-parchment/50">
                  Source: {species.source}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conservation Notes & Key Sites */}
        <section className="py-16 sm:py-20 px-5 sm:px-8 xl:px-12">
          <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3 border-t border-border pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
                  Conservation Status &amp; Field Context
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-ink">
                  {species.conservationNotes}
                </p>
              </div>

              {timelineEntries.length > 0 && (
                <div className="space-y-4 border-t border-border pt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
                    Atlas Timeline Entries ({timelineEntries.length})
                  </p>
                  <ul className="divide-y divide-border border-y border-border">
                    {timelineEntries.map((entry) => (
                      <li key={entry.id} className="py-4 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                          <span className="font-semibold text-forest">
                            {entry.year}
                          </span>
                          <span>·</span>
                          <span>{RECORD_CATEGORIES[entry.category].label}</span>
                          <span>·</span>
                          <span>
                            {entry.verification === "verified"
                              ? "Verified BCN"
                              : "Illustrative Demo"}
                          </span>
                        </div>
                        <p className="font-display text-xl font-semibold text-ink">
                          {entry.title}
                        </p>
                        <p className="text-sm text-mist leading-relaxed">
                          {entry.description}
                        </p>
                        <p className="text-xs text-mist/80">{entry.location}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-border bg-paper p-6 sm:p-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
                  Key Sites &amp; Landscapes in Nepal
                </p>
                <ul className="space-y-2.5 text-sm text-ink">
                  {species.keySites.map((site) => (
                    <li
                      key={site}
                      className="flex items-start gap-2.5 border-b border-border/70 pb-2.5 last:border-0 last:pb-0"
                    >
                      <MapPin
                        className="size-4 text-ochre shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{site}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-border">
                  <Link
                    href="/birds"
                    className="inline-flex w-full items-center justify-center bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-canopy transition-colors"
                  >
                    Return to Interactive Map
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
