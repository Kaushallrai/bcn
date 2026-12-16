"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, MapPin, Share2, X } from "lucide-react";
import {
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  useMorphingDialog,
} from "@/components/ui/morphing-dialog";
import { PROJECT_MARKER_COLORS } from "@/components/projects/ProjectMapMarker";
import {
  PROJECT_CATEGORIES,
  type ConservationProjectPin,
  type ProjectCategory,
} from "@/types/projects";

interface ProjectMorphingModalContentProps {
  project: ConservationProjectPin;
  allProjects: ConservationProjectPin[];
  onSwitchProject: (project: ConservationProjectPin) => void;
}

interface ConservationActivityPhotos {
  heroUrl: string;
  heroAlt: string;
  featureUrl: string;
  featureAlt: string;
  featureHeading: string;
  featureCaption: string;
  galleryLeftUrl: string;
  galleryLeftAlt: string;
  galleryLeftCaption: string;
  galleryRightUrl: string;
  galleryRightAlt: string;
  galleryRightCaption: string;
}

// Authentic conservation action photography: people planting, surveying, and collaborating in the field
const ACTIVITY_PHOTOS: Record<ProjectCategory, ConservationActivityPhotos> = {
  programme: {
    heroUrl:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1800&q=85",
    heroAlt:
      "Conservation volunteers planting native saplings during habitat restoration",
    featureUrl:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1500&q=85",
    featureAlt:
      "Field conservationists walking mountain trails to monitor forest corridors",
    featureHeading: "Community-Led Habitat Patrols",
    featureCaption:
      "Local forest user groups and BCN biologists conduct seasonal corridor monitoring.",
    galleryLeftUrl:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85",
    galleryLeftAlt:
      "Community volunteers collaborating outdoors on local conservation activities",
    galleryLeftCaption:
      "Coordinating local stewardship and livelihood support.",
    galleryRightUrl:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=85",
    galleryRightAlt:
      "Volunteers working together on community conservation outreach",
    galleryRightCaption:
      "Village workshops strengthening wildlife-safe practices.",
  },
  "species-recovery": {
    heroUrl:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=85",
    heroAlt:
      "Field biologists traversing high-altitude ridge during bird population survey",
    featureUrl:
      "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1500&q=85",
    featureAlt:
      "Field observer surveying nesting terrain and foraging corridors",
    featureHeading: "Seasonal Territory & Nest Monitoring",
    featureCaption:
      "Dawn transect counts map active breeding territories and habitat pressures.",
    galleryLeftUrl:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=85",
    galleryLeftAlt:
      "Local conservation volunteers working together in field outreach",
    galleryLeftCaption: "Local youth and guardians safeguarding nesting sites.",
    galleryRightUrl:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=85",
    galleryRightAlt:
      "Field surveyors walking forested foothills with monitoring gear",
    galleryRightCaption: "Repeatable transect surveys across key IBAs.",
  },
  milestone: {
    heroUrl:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1800&q=85",
    heroAlt:
      "Ornithologists and citizen scientists walking forested foothills during a regional bird count",
    featureUrl:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1500&q=85",
    featureAlt:
      "Community conservation workshop and citizen-science team gathering",
    featureHeading: "Citizen Science & Regional Checklists",
    featureCaption:
      "Local observers and BCN ornithologists compile verified regional bird records.",
    galleryLeftUrl:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=85",
    galleryLeftAlt:
      "Hands restoring native forest habitat in a protected watershed",
    galleryLeftCaption:
      "Turning biodiversity counts into active habitat care.",
    galleryRightUrl:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85",
    galleryRightAlt:
      "Community conservationists collaborating during field surveys",
    galleryRightCaption:
      "Building long-term local conservation leadership.",
  },
};

function buildDetailedStory(project: ConservationProjectPin) {
  const birdList =
    project.targetBirds.length === 1
      ? project.targetBirds[0]
      : `${project.targetBirds.slice(0, -1).join(", ")} and ${project.targetBirds[project.targetBirds.length - 1]}`;

  const siteShort = project.location.split(",")[0];
  const latestNews = project.news[0];

  const fieldWorkParagraph =
    project.category === "programme"
      ? `Across ${siteShort}, Bird Conservation Nepal (BCN) pairs scientific bird monitoring with hands-on community stewardship. Local forest user groups, wetland guardians, and youth volunteers lead habitat patrols, protecting nesting trees, seasonal grasslands, and clean water sources while building sustainable local livelihoods.`
      : project.category === "species-recovery"
        ? `Field teams in ${siteShort} work to stabilize breeding and foraging populations of ${birdList}. Biologists and local volunteers carry out repeatable dawn transects across seasonal windows, mapping active territories and tackling immediate threats such as invasive plants, nest disturbance, or unsafe livestock medicines.`
        : `This field milestone brings together seasonal observation across ${siteShort} into a verified conservation record for ${project.province} Province. Field checklists and site assessments help researchers, park wardens, and communities track bird population trends across Nepal's Important Bird Areas.`;

  const impactParagraph = project.partners
    ? `Delivered alongside ${project.partners}, the initiative bridges national ornithological research with village-level leadership. Field observations gathered in ${project.location} directly guide habitat management schedules, local school outreach, and protected-area planning.`
    : `Field observations gathered in ${project.location} directly guide seasonal habitat management, local school outreach, and protected-area planning across ${project.province} Province.`;

  const keyHighlight = latestNews
    ? `${latestNews.title} (${latestNews.date}) — ${latestNews.summary}`
    : project.shortSummary;

  return {
    siteShort,
    fieldWorkParagraph,
    impactParagraph,
    keyHighlight,
  };
}

export function ProjectMorphingModalContent({
  project,
  allProjects,
  onSwitchProject,
}: ProjectMorphingModalContentProps) {
  const { setIsOpen } = useMorphingDialog();
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (leftScrollRef.current) leftScrollRef.current.scrollTop = 0;
    if (rightScrollRef.current) rightScrollRef.current.scrollTop = 0;
  }, [project.id]);

  const relatedProjects = useMemo(() => {
    const others = allProjects.filter((p) => p.id !== project.id);
    const sameProvince = others.filter((p) => p.province === project.province);
    const sameCategory = others.filter(
      (p) => p.category === project.category && p.province !== project.province
    );
    return [...sameProvince, ...sameCategory].slice(0, 3);
  }, [project, allProjects]);

  const categoryMeta = PROJECT_CATEGORIES[project.category];
  const palette = PROJECT_MARKER_COLORS[project.category];
  const photos = ACTIVITY_PHOTOS[project.category];
  const story = useMemo(() => buildDetailedStory(project), [project]);

  const handleShare = async () => {
    try {
      const shareUrl = `${window.location.origin}/our-work#${project.slug}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <MorphingDialogContainer>
      <MorphingDialogContent className="pointer-events-auto relative flex h-[92vh] max-h-[92vh] w-full max-w-[1180px] flex-col overflow-hidden rounded-2xl border border-[#131A16]/15 bg-[#FAF8F3] text-[#131A16] shadow-[0_32px_96px_rgba(11,25,18,0.38)]">
        {/* Desktop Split: Left Scrolls Independently · Right Sidebar Stays Pinned */}
        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[1.65fr_1fr] overflow-y-auto lg:overflow-hidden">
          {/* LEFT SCROLLING COLUMN: Full-Bleed Hero + Editorial Newsroom Article */}
          <div
            ref={leftScrollRef}
            data-lenis-prevent
            className="lg:h-full lg:overflow-y-auto"
          >
            {/* 1. FULL-BLEED 60% HERO (People Doing Conservation Work, 100% Width & Height) */}
            <div className="relative h-[54vh] min-h-[360px] max-h-[480px] w-full overflow-hidden bg-[#0B1912]">
              <Image
                src={photos.heroUrl}
                alt={photos.heroAlt}
                fill
                priority
                decoding="async"
                quality={85}
                sizes="(max-width: 1024px) 100vw, 740px"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0B1912]/88 via-[#0B1912]/38 to-transparent"
              />

              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F3]/95 px-3 py-1 text-xs font-semibold text-[#131A16] shadow-xs">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: palette.dotColor }}
                    aria-hidden="true"
                  />
                  {categoryMeta.label}
                </span>

                <div className="lg:hidden">
                  <MorphingDialogClose className="right-5 top-4 inline-flex size-9 items-center justify-center rounded-full bg-[#0B1912]/65 text-[#FAF8F3] backdrop-blur-md">
                    <X className="size-4" aria-hidden="true" />
                  </MorphingDialogClose>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-7 sm:px-9 sm:pb-8">
                <div className="space-y-2.5">
                  <MorphingDialogSubtitle className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium text-[#FAF8F3]/90">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="size-3.5 text-[#E09B52]"
                        aria-hidden="true"
                      />
                      {project.location}
                    </span>
                    <span aria-hidden="true" className="text-[#FAF8F3]/45">
                      ·
                    </span>
                    <span>{project.period ?? project.year}</span>
                  </MorphingDialogSubtitle>

                  <MorphingDialogTitle className="font-display text-3xl sm:text-[42px] font-semibold leading-[1.04] tracking-[-0.02em] text-[#FAF8F3]">
                    {project.title}
                  </MorphingDialogTitle>

                  <p className="max-w-[60ch] text-sm sm:text-[15px] leading-relaxed text-[#FAF8F3]/90">
                    {project.shortSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. EDITORIAL ARTICLE BODY */}
            <MorphingDialogDescription
              disableLayoutAnimation
              variants={{
                initial: { opacity: 0, y: 12 },
                animate: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                },
                exit: { opacity: 0, y: 8, transition: { duration: 0.16 } },
              }}
              className="px-6 py-8 sm:px-9 sm:py-9 space-y-8"
            >
              {/* Equally Spaced 4-Cell Hairline Metadata Strip */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 border-y border-[#131A16]/12 divide-y sm:divide-y-0 sm:divide-x divide-[#131A16]/12">
                <div className="py-4 sm:pr-5 flex flex-col justify-between gap-1.5">
                  <dt className="text-xs text-[#58655E]">Location</dt>
                  <dd className="text-[13.5px] font-semibold leading-snug text-[#131A16]">
                    {story.siteShort}
                  </dd>
                </div>
                <div className="py-4 sm:px-5 flex flex-col justify-between gap-1.5">
                  <dt className="text-xs text-[#58655E]">Province</dt>
                  <dd className="text-[13.5px] font-semibold leading-snug text-[#131A16]">
                    {project.province}
                  </dd>
                </div>
                <div className="py-4 sm:px-5 flex flex-col justify-between gap-1.5">
                  <dt className="text-xs text-[#58655E]">Timeline</dt>
                  <dd className="text-[13.5px] font-semibold leading-snug text-[#131A16] tabular-nums">
                    {project.period ?? project.year}
                  </dd>
                </div>
                <div className="py-4 sm:pl-5 flex flex-col justify-between gap-1.5">
                  <dt className="text-xs text-[#58655E]">Focal birds</dt>
                  <dd className="text-[13.5px] font-semibold leading-snug text-[#131A16] tabular-nums">
                    {project.targetBirds.length} protected
                  </dd>
                </div>
              </dl>

              {/* Editorial Section 1: Full-Measure Article Text */}
              <section className="space-y-3">
                <header className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight text-[#131A16]">
                    On-the-ground conservation work
                  </h3>
                  <p className="text-xs font-medium text-[#58655E]">
                    Field monitoring and community stewardship in{" "}
                    {story.siteShort}
                  </p>
                </header>
                <p className="max-w-[65ch] text-[15px] leading-[1.78] text-[#28332D]">
                  {story.fieldWorkParagraph}
                </p>
              </section>

              {/* Wide Feature Fieldwork Photo WITH Overlaid Editorial Text */}
              <figure className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0B1912]">
                <Image
                  src={photos.featureUrl}
                  alt={photos.featureAlt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#0B1912]/85 via-[#0B1912]/35 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 space-y-1 text-[#FAF8F3]">
                  <p className="font-display text-xl sm:text-2xl font-semibold leading-tight">
                    {photos.featureHeading}
                  </p>
                  <p className="max-w-[54ch] text-xs sm:text-[13px] leading-relaxed text-[#FAF8F3]/88">
                    {photos.featureCaption}
                  </p>
                </figcaption>
              </figure>

              {/* Highlighted Key Takeaway Callout */}
              <blockquote className="border-l-2 border-[#C87D32] bg-[#F5F2EB] px-6 py-5 space-y-1.5">
                <p className="text-xs font-semibold text-[#9E5B1E]">
                  Key conservation highlight
                </p>
                <p className="text-[14.5px] font-medium leading-[1.65] text-[#131A16]">
                  {story.keyHighlight}
                </p>
              </blockquote>

              {/* Editorial Section 2: Partnerships & Regional Impact */}
              <section className="space-y-3">
                <header className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight text-[#131A16]">
                    Partnerships &amp; regional impact
                  </h3>
                  <p className="text-xs font-medium text-[#58655E]">
                    Community leadership across {project.province} Province
                  </p>
                </header>
                <p className="max-w-[65ch] text-[15px] leading-[1.78] text-[#28332D]">
                  {story.impactParagraph}
                </p>
              </section>

              {/* Asymmetric 2-Up Fieldwork Photo Pair (Different Ratios: 1.35fr / 1fr) */}
              <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_1fr] gap-5 items-start">
                <figure className="space-y-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#EAE5D9]">
                    <Image
                      src={photos.galleryLeftUrl}
                      alt={photos.galleryLeftAlt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, 400px"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="text-xs leading-relaxed text-[#58655E]">
                    {photos.galleryLeftCaption}
                  </figcaption>
                </figure>

                <figure className="space-y-2">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EAE5D9]">
                    <Image
                      src={photos.galleryRightUrl}
                      alt={photos.galleryRightAlt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, 290px"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="text-xs leading-relaxed text-[#58655E]">
                    {photos.galleryRightCaption}
                  </figcaption>
                </figure>
              </div>

              {/* FINAL SEPARATE SECTION (No Image): Focal Bird Species & Record Attribution */}
              <section className="border-t border-[#131A16]/12 pt-7 space-y-5">
                <header className="space-y-1">
                  <h3 className="font-display text-2xl font-semibold text-[#131A16]">
                    Focal bird species
                  </h3>
                  <p className="text-xs text-[#58655E]">
                    Priority species safeguarded through this conservation work
                  </p>
                </header>

                <div className="flex flex-wrap gap-2">
                  {project.targetBirds.map((bird) => (
                    <span
                      key={bird}
                      className="inline-flex items-center rounded-md border border-forest/18 bg-[#E9F2EC]/70 px-3 py-1.5 text-[13px] font-medium text-[#132A1F]"
                    >
                      {bird}
                    </span>
                  ))}
                </div>

                <dl className="divide-y divide-[#131A16]/10 border-t border-[#131A16]/10 text-[13px]">
                  {project.partners && (
                    <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 py-3">
                      <dt className="text-[#58655E]">Partners</dt>
                      <dd className="font-medium text-[#131A16]">
                        {project.partners}
                      </dd>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 py-3">
                    <dt className="text-[#58655E]">Record source</dt>
                    <dd className="text-[#28332D]">{project.source}</dd>
                  </div>
                </dl>
              </section>
            </MorphingDialogDescription>
          </div>

          {/* RIGHT PINNED SIDEBAR: Highlighted Conservation Newsroom & Projects */}
          <aside
            aria-label="Conservation news and related BCN projects"
            className="flex flex-col lg:h-full lg:overflow-hidden border-t lg:border-t-0 lg:border-l border-[#131A16]/14 bg-[#EFECE3]"
          >
            {/* Pinned Top Action Bar */}
            <div className="hidden lg:flex shrink-0 items-center justify-between border-b border-[#131A16]/12 px-6 py-4">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5750] hover:text-[#131A16] transition-colors"
              >
                {copied ? (
                  <Check
                    className="size-3.5 text-forest"
                    aria-hidden="true"
                  />
                ) : (
                  <Share2 className="size-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Link copied" : "Share story"}</span>
              </button>

              <MorphingDialogClose className="static inline-flex size-8 items-center justify-center rounded-md text-[#4A5750] hover:bg-[#131A16]/8 hover:text-[#131A16] transition-colors">
                <X className="size-4" aria-hidden="true" />
              </MorphingDialogClose>
            </div>

            {/* Independently Scrollable News & Projects Feed */}
            <div
              ref={rightScrollRef}
              data-lenis-prevent
              className="flex-1 lg:overflow-y-auto px-6 py-6 space-y-8"
            >
              {/* Conservation News Section */}
              <section className="space-y-4">
                <header className="space-y-1 border-b border-[#131A16]/12 pb-3.5">
                  <h3 className="font-display text-[25px] font-semibold leading-none text-[#131A16]">
                    Conservation News
                  </h3>
                  <p className="text-xs text-[#4A5750]">
                    Latest news and milestones from {story.siteShort}
                  </p>
                </header>

                <div className="divide-y divide-[#131A16]/12">
                  {project.news.map((item, idx) => (
                    <div
                      key={item.id}
                      className={
                        idx === 0 ? "pb-5 space-y-2" : "py-5 space-y-2"
                      }
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-forest">
                          {item.tag ?? "News"}
                        </span>
                        <span className="text-[11px] text-[#58655E] tabular-nums">
                          {item.date}
                        </span>
                      </div>

                      <h4 className="text-[15.5px] font-semibold leading-snug text-[#131A16]">
                        {item.title}
                      </h4>

                      <p className="text-[13px] leading-[1.62] text-[#35403A]">
                        {item.summary}
                      </p>

                      <Link
                        href="/news-publications"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-forest underline underline-offset-4 hover:text-[#C87D32] transition-colors"
                      >
                        <span>Read news</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </section>

              {/* More BCN Conservation Projects */}
              {relatedProjects.length > 0 && (
                <section className="space-y-3 border-t border-[#131A16]/14 pt-6">
                  <header className="space-y-0.5">
                    <h3 className="font-display text-[22px] font-semibold leading-tight text-[#131A16]">
                      More BCN Projects
                    </h3>
                    <p className="text-xs text-[#4A5750]">
                      Explore active conservation work across Nepal
                    </p>
                  </header>

                  <div className="divide-y divide-[#131A16]/12">
                    {relatedProjects.map((rel) => (
                      <a
                        key={rel.id}
                        href={`/our-work#${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSwitchProject(rel);
                        }}
                        className="group flex items-center gap-3.5 py-3.5 text-left transition-colors"
                      >
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-[#EAE5D9]">
                          <Image
                            src={rel.image}
                            alt={rel.imageAlt}
                            fill
                            sizes="48px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-[14px] font-semibold leading-snug text-[#131A16] group-hover:text-forest transition-colors truncate">
                            {rel.title}
                          </p>
                          <p className="text-xs text-[#4A5750] truncate">
                            {rel.location.split(",")[0]} · {rel.province} ·{" "}
                            {rel.year}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="size-4 shrink-0 text-[#4A5750] group-hover:text-forest group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Pinned Bottom Friendly CTA */}
            <div className="shrink-0 border-t border-[#131A16]/12 bg-[#EFECE3] px-6 py-4">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-forest px-4 py-3 text-[13.5px] font-semibold text-[#FAF8F3] hover:bg-forest-hover transition-colors"
              >
                Help protect this habitat
              </Link>
            </div>
          </aside>
        </div>
      </MorphingDialogContent>
    </MorphingDialogContainer>
  );
}
