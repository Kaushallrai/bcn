"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  GET_INVOLVED_NOTICES,
  MEMBERSHIP_BENEFITS,
  MEMBERSHIP_TIERS,
  formatMembershipFee,
  type GetInvolvedNotice,
  type MembershipTierId,
} from "@/data/membership";
import { BCN_ORGANIZATION } from "@/data/organization";
import { MembershipApplicationDialog } from "@/components/get-involved/MembershipApplicationDialog";
import { DonateDialog } from "@/components/layout/DonateDialog";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function GetInvolvedClient() {
  const containerRef = useRef<HTMLElement>(null);

  const [applicationOpen, setApplicationOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] =
    useState<MembershipTierId>("general");
  const [donateOpen, setDonateOpen] = useState(false);
  const [activeNotice, setActiveNotice] = useState<GetInvolvedNotice | null>(
    null
  );

  const handleApplyTier = (tierId: MembershipTierId) => {
    setSelectedTierId(tierId);
    setApplicationOpen(true);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-gi-hero]", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        const scrollItems = gsap.utils.toArray<HTMLElement>("[data-gi-reveal]");
        scrollItems.forEach((item) => {
          gsap.from(item, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              once: true,
            },
          });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <>
      <main
        ref={containerRef}
        data-nav-theme="light"
        className="min-h-screen bg-parchment text-ink"
      >
        {/* ============================================================
            BAND 1 — EDITORIAL MASTHEAD + DUAL-PILLAR ORIENTATION STRIP
            (Ensures BOTH Membership and Events & Notices are unmissable above the fold)
           ============================================================ */}
        <section className="mx-auto max-w-[1400px] px-5 sm:px-8 xl:px-12 pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-16">
          <div
            data-gi-hero
            className="flex flex-wrap items-center gap-3 text-xs"
          >
            <span className="font-nepali text-[15px] text-forest">
              सदस्यता र सहभागिता
            </span>
            <span className="text-ink/25">/</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
              Bird Conservation Nepal · Est. 1982
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1
              data-gi-hero
              className="lg:col-span-7 font-display text-[clamp(3rem,5.6vw,5.25rem)] font-medium leading-[0.94] tracking-[-0.025em] text-ink"
            >
              Join the society,{" "}
              <span className="italic text-ink/78">step into the field.</span>
            </h1>

            <p
              data-gi-hero
              className="lg:col-span-5 text-[15.5px] leading-[1.68] text-mist max-w-[44ch] lg:pb-1"
            >
              Become a BCN member to receive <em>Danphe</em> and <em>Munal</em>{" "}
              and sustain Nepal&apos;s bird conservation — or join upcoming
              field counts, grants, and openings.
            </p>
          </div>

          {/* Dual-Pillar Anchor Strip — Equal Weight Signposts for Membership & Events */}
          <div
            data-gi-hero
            className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 border-y border-ink/14 divide-y md:divide-y-0 md:divide-x divide-ink/14"
          >
            <a
              href="#membership"
              className="group flex items-center justify-between gap-6 py-5 md:pr-8 transition-colors hover:text-forest"
            >
              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ochre">
                  01 · Membership · 5 Categories
                </p>
                <p className="font-display text-2xl font-medium text-ink group-hover:text-forest transition-colors">
                  Become a Member — from NPR 200 / year
                </p>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-transparent text-ink/75 transition-colors group-hover:border-forest group-hover:bg-forest/6 group-hover:text-forest"
              >
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </span>
            </a>

            <a
              href="#events-announcements"
              className="group flex items-center justify-between gap-6 py-5 md:pl-8 transition-colors hover:text-forest"
            >
              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-forest">
                  02 · Events &amp; Notices · {GET_INVOLVED_NOTICES.length}{" "}
                  Active
                </p>
                <p className="font-display text-2xl font-medium text-ink group-hover:text-forest transition-colors">
                  Waterbird Census 2027, AGM, Grants &amp; Openings
                </p>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-transparent text-ink/75 transition-colors group-hover:border-forest group-hover:bg-forest/6 group-hover:text-forest"
              >
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </span>
            </a>
          </div>
        </section>

        {/* ============================================================
            BAND 2 — TWO-COLUMN EDITORIAL DESK:
            LEFT (7 cols): Membership Ledger, Benefits & Payment
            RIGHT (5 cols): Sticky Events & Announcements Bulletin
           ============================================================ */}
        <section className="border-b border-ink/10 bg-parchment-deep/55 py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
            {/* LEFT COLUMN: MEMBERSHIP LEDGER & BENEFITS */}
            <div id="membership" className="lg:col-span-7 scroll-mt-28 space-y-14">
              {/* Membership Tiers Header */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ochre">
                      01 · Membership
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl sm:text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink">
                      Categories &amp; fees
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyTier("general")}
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[13px] font-semibold text-paper transition-colors hover:bg-forest-hover cursor-pointer"
                  >
                    Apply now
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>

                {/* 5 Verified Tiers — Clean Hairline Rows */}
                <div className="border-t border-ink/14 divide-y divide-ink/12">
                  {MEMBERSHIP_TIERS.map((tier) => (
                    <div
                      key={tier.id}
                      data-gi-reveal
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-3 -mx-3 rounded-2xl transition-colors hover:bg-paper"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[11px] tabular-nums text-mist">
                            {tier.code}
                          </span>
                          <h3 className="font-display text-2xl font-medium leading-tight text-ink">
                            {tier.name}
                          </h3>
                        </div>
                        <p className="pl-7 text-[13.5px] leading-relaxed text-mist">
                          {tier.eligibility}
                        </p>
                      </div>

                      <div className="pl-7 sm:pl-0 flex items-center justify-between sm:justify-end gap-5 shrink-0">
                        <div className="text-left sm:text-right">
                          <span className="font-sans text-[16px] font-semibold tabular-nums text-ink">
                            {formatMembershipFee(tier.feeNpr)}
                          </span>
                          <span className="block text-[11px] text-mist">
                            {tier.cadence}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleApplyTier(tier.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-transparent px-4 py-2 text-[12.5px] font-medium text-ink transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-paper cursor-pointer"
                        >
                          Apply
                          <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Member Benefits — Compact 2x2 Hairline Grid */}
              <div data-gi-reveal className="space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
                  What every member receives
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/12 pt-6">
                  {MEMBERSHIP_BENEFITS.map((benefit) => (
                    <div key={benefit.index} className="space-y-1.5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-ochre">
                          {benefit.index}
                        </span>
                        <h3 className="font-display text-[20px] font-medium text-ink">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-mist">
                        {benefit.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact Official QR & Office Payment Strip */}
              <div
                data-gi-reveal
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-[24px] border border-ink/10 bg-paper p-5 sm:p-6"
              >
                <div className="space-y-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-forest">
                    Payment &amp; Verification
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-mist max-w-[44ch]">
                    Pay via mobile wallet QR (verify payee reads{" "}
                    <strong className="font-semibold text-ink">
                      Bird Conservation Nepal
                    </strong>
                    ) or in cash at our secretariat in{" "}
                    {BCN_ORGANIZATION.address.street}, Kathmandu.
                  </p>
                  <p className="flex items-center gap-1.5 text-[12px] text-mist">
                    <ShieldCheck className="size-3.5 shrink-0 text-forest" />
                    <span>
                      Desk:{" "}
                      <a
                        href={`mailto:${BCN_ORGANIZATION.emails.membership}`}
                        className="text-forest underline underline-offset-4 hover:text-forest-hover"
                      >
                        {BCN_ORGANIZATION.emails.membership}
                      </a>{" "}
                      · {BCN_ORGANIZATION.phones[0].display}
                    </span>
                  </p>
                </div>

                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 border border-ink/10 shadow-xs">
                  <Image
                    src="/images/bcn/brand/qr-code.png"
                    alt="QR code for paying Bird Conservation Nepal by mobile wallet"
                    fill
                    sizes="96px"
                    className="object-contain p-1"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: STICKY EVENTS & ANNOUNCEMENTS BULLETIN */}
            <aside
              id="events-announcements"
              aria-label="Events and Announcements"
              className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-28 lg:border-l lg:border-ink/12 lg:pl-10"
            >
              <div className="flex items-end justify-between gap-4 pb-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest">
                    02 · Field Bulletin
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl sm:text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink">
                    Events &amp; Notices
                  </h2>
                </div>
                <a
                  href="https://birdlifenepal.org/event"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-forest underline underline-offset-[5px] decoration-forest/45 transition-colors hover:text-forest-hover hover:decoration-forest pb-1"
                >
                  All notices
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              {/* Clean Paper Bulletin Board */}
              <div className="rounded-[24px] border border-ink/12 bg-paper divide-y divide-ink/10 overflow-hidden shadow-xs">
                {GET_INVOLVED_NOTICES.map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => setActiveNotice(notice)}
                    className="group block w-full text-left p-5 sm:p-6 transition-colors hover:bg-parchment/60 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mist">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            notice.status === "Open"
                              ? "bg-forest"
                              : "bg-ochre"
                          )}
                        />
                        <span className="text-ink font-medium">
                          {notice.category}
                        </span>
                        <span>·</span>
                        <span>{notice.date}</span>
                      </span>

                      <ArrowUpRight className="size-4 text-mist transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest" />
                    </div>

                    <h3 className="mt-2 font-display text-[22px] font-medium leading-snug text-ink transition-colors group-hover:text-forest">
                      {notice.title}
                    </h3>

                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-mist line-clamp-2">
                      {notice.summary}
                    </p>

                    <div className="mt-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist/85">
                      <span>{notice.location}</span>
                      {notice.status === "Open" && (
                        <>
                          <span>·</span>
                          <span className="text-forest font-medium">
                            Open for participation
                          </span>
                        </>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ============================================================
            BAND 3 — OTHER WAYS TO SUPPORT
           ============================================================ */}
        <section className="mx-auto max-w-[1400px] px-5 sm:px-8 xl:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div data-gi-reveal className="flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                  Direct Support
                </span>
                <h3 className="font-display text-2xl font-medium text-ink">
                  Make a conservation gift
                </h3>
                <p className="text-[14px] leading-relaxed text-mist">
                  Every rupee funds field surveys, vulture safe zones, wetland
                  monitoring, and local conservation training across Nepal.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setDonateOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest underline underline-offset-[5px] decoration-forest/45 transition-colors hover:text-forest-hover hover:decoration-forest cursor-pointer"
                >
                  Open donation dialog
                  <ArrowUpRight className="size-3.5" />
                </button>
              </div>
            </div>

            <div data-gi-reveal className="flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                  Citizen Science
                </span>
                <h3 className="font-display text-2xl font-medium text-ink">
                  Chhimeki Chara &amp; dispatches
                </h3>
                <p className="text-[14px] leading-relaxed text-mist">
                  Follow Nepal&apos;s National Neighbourhood Bird Count,
                  seasonal bird walks, and conservation updates from the field.
                </p>
              </div>
              <div>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest underline underline-offset-[5px] decoration-forest/45 transition-colors hover:text-forest-hover hover:decoration-forest"
                >
                  Read BirdLife News
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            <div data-gi-reveal className="flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                  Conservation Shop
                </span>
                <h3 className="font-display text-2xl font-medium text-ink">
                  Field guides &amp; BCN gear
                </h3>
                <p className="text-[14px] leading-relaxed text-mist">
                  Pick up the <em>Birds of Nepal</em> field guide, canvas totes,
                  and outdoor layers — 100% of net proceeds support BCN.
                </p>
              </div>
              <div>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest underline underline-offset-[5px] decoration-forest/45 transition-colors hover:text-forest-hover hover:decoration-forest"
                >
                  Visit conservation shop
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Notice / Event Detail Dialog */}
      <Dialog
        open={activeNotice !== null}
        onOpenChange={(open) => {
          if (!open) setActiveNotice(null);
        }}
      >
        <DialogContent
          data-lenis-prevent
          className="rounded-[28px] bg-paper text-ink border border-ink/12 shadow-xl sm:max-w-lg p-7 sm:p-8"
        >
          {activeNotice && (
            <div className="space-y-6">
              <DialogHeader className="text-left space-y-2 pr-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                  <span>{activeNotice.category}</span>
                  <span className="text-ink/25">·</span>
                  <span className="text-mist">{activeNotice.status}</span>
                </div>
                <DialogTitle className="font-display text-2xl sm:text-[1.9rem] font-medium leading-[1.1] text-ink">
                  {activeNotice.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {activeNotice.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-ink/10 py-3.5 text-[13px] text-mist">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-forest" />
                  {activeNotice.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-forest" />
                  {activeNotice.location}
                </span>
              </div>

              <p className="text-[14.5px] leading-[1.7] text-ink/80">
                {activeNotice.details}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/contact"
                  onClick={() => setActiveNotice(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[13px] font-semibold text-paper transition-colors hover:bg-forest-hover"
                >
                  Enquire / Register
                  <ArrowRight className="size-3.5" />
                </Link>

                {activeNotice.externalUrl && (
                  <a
                    href={activeNotice.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-forest underline underline-offset-4 hover:text-forest-hover"
                  >
                    Official BCN Notice
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <MembershipApplicationDialog
        open={applicationOpen}
        onOpenChange={setApplicationOpen}
        initialTierId={selectedTierId}
      />

      <DonateDialog open={donateOpen} onOpenChange={setDonateOpen} />
    </>
  );
}
