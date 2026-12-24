"use client";

import Image from "next/image";
import Link from "next/link";
import { DonateDialog } from "./DonateDialog";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import {
  BCN_ORGANIZATION,
  FOOTER_CONSERVATION_LINKS,
  FOOTER_PARTICIPATE_LINKS,
} from "@/data/organization";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Footer() {
  const [donateOpen, setDonateOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
            once: true,
          },
        });

        tl.from("[data-footer-rule]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.05,
          stagger: 0.12,
          ease: "power3.out",
        }).from(
          "[data-footer-reveal]",
          {
            y: 22,
            opacity: 0,
            duration: 0.85,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.12
        );
      });
    },
    { scope: footerRef }
  );

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      data-nav-theme="dark"
      aria-label="Bird Conservation Nepal Site Footer"
      className="relative bg-canopy text-parchment overflow-hidden border-t border-parchment/14 [word-spacing:0.14em] [content-visibility:auto] [contain-intrinsic-size:auto_700px]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 xl:px-14 pt-24 sm:pt-28 pb-12">
        {/* Top Editorial Masthead Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pb-20 sm:pb-24 items-start">
          <div data-footer-reveal className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-parchment/70">
              <span className="font-nepali text-base sm:text-lg text-ochre-light">
                {BCN_ORGANIZATION.nepaliName}
              </span>
              <span aria-hidden="true" className="text-parchment/30">
                /
              </span>
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-parchment/65">
                Est. {BCN_ORGANIZATION.foundedYear} ({BCN_ORGANIZATION.nepaliFoundedYear})
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] leading-[1.06] tracking-[-0.015em] [word-spacing:0.16em] text-paper max-w-2xl">
              The next chapter belongs to all of us.
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-parchment/80 max-w-xl">
              Join us in saving birds and biodiversity. Your contribution today
              helps protect Nepal&rsquo;s wildlife for future generations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/get-involved#membership"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-ochre px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-paper transition-colors duration-300 hover:bg-ochre-light hover:text-canopy"
              >
                ACT — Become a Member
              </Link>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setDonateOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-parchment/30 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-parchment transition-colors duration-300 hover:border-parchment hover:bg-parchment hover:text-canopy"
              >
                Support Conservation
              </button>
            </div>

            <Link
              href="/news/chhimeki-chara-neighbourhood-bird-count-nepal"
              className="group inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-parchment/75 border-b border-parchment/35 pb-0.5 hover:text-ochre-light hover:border-ochre-light transition-colors"
            >
              <span>Learn about the neighbourhood bird count</span>
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            data-footer-reveal
            className="lg:col-span-5 flex flex-col lg:items-end gap-12 lg:pt-10"
          >
            <div className="w-full max-w-md space-y-4 text-left">
              <p className="font-display text-2xl sm:text-[1.85rem] leading-tight text-paper">
                Get our work in your inbox
              </p>
              <p className="text-sm leading-relaxed text-parchment/70">
                New publications, survey results and notices from across Nepal
                &mdash; sent when there is something worth sending.
              </p>

              {subscribed ? (
                <p
                  role="status"
                  className="pt-2 text-xs font-medium text-ochre-light"
                >
                  Thank you &mdash; we&rsquo;ll send updates when there is
                  something worth sharing.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="pt-2 space-y-3">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.org"
                      className="min-h-[44px] flex-1 rounded-full border border-parchment/25 bg-transparent px-4 text-sm text-paper placeholder:text-parchment/45 focus:border-ochre-light focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] shrink-0 rounded-full bg-ochre px-6 text-xs font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ochre-light hover:text-canopy cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="text-[11px] text-parchment/50">
                    We will not share your address. Unsubscribe at any time.
                  </p>
                </form>
              )}
            </div>

            <div className="w-full max-w-md flex flex-wrap items-center justify-between gap-8">
              <Link
                href="/"
                aria-label="BirdLife Nepal Home"
                className="inline-block transition-opacity hover:opacity-90"
              >
                <Image
                  src="/images/bcn/brand/logo.png"
                  alt="Bird Conservation Nepal (BCN)"
                  width={1600}
                  height={691}
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </Link>

              {BCN_ORGANIZATION.partners.map((partner) => (
                <Image
                  key={partner.name}
                  src={partner.src}
                  alt={partner.name}
                  width={160}
                  height={64}
                  className={
                    partner.invertOnDark
                      ? "h-12 sm:h-14 w-auto object-contain brightness-0 invert opacity-90"
                      : "h-12 sm:h-14 w-auto object-contain opacity-95"
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* Animated Hairline Divider */}
        <div
          data-footer-rule
          aria-hidden="true"
          className="h-px w-full bg-parchment/14"
        />

        {/* Middle Asymmetric Field-Ledger Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-14 gap-x-10 lg:gap-x-12 py-16 sm:py-20">
          {/* Kathmandu Secretariat Column */}
          <div data-footer-reveal className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ochre-light">
              Kathmandu Secretariat
            </p>

            <address className="not-italic space-y-4 text-sm leading-relaxed text-parchment/85">
              <p>
                {BCN_ORGANIZATION.address.street}
                <br />
                {BCN_ORGANIZATION.address.poBox}, {BCN_ORGANIZATION.address.city}
              </p>

              <div className="space-y-2.5 text-sm text-parchment/75">
                <p>
                  <span className="text-parchment/50">Tel: </span>
                  {BCN_ORGANIZATION.phones.map((phone, index) => (
                    <span key={phone.display}>
                      <a
                        href={phone.href}
                        className="text-parchment/90 hover:text-ochre-light transition-colors underline-offset-4 hover:underline"
                      >
                        {phone.display}
                      </a>
                      {index < BCN_ORGANIZATION.phones.length - 1 ? " / " : ""}
                    </span>
                  ))}
                </p>
                <p>
                  <span className="text-parchment/50">Fax: </span>
                  <span>{BCN_ORGANIZATION.fax}</span>
                </p>
                <p>
                  <span className="text-parchment/50">General: </span>
                  <a
                    href={`mailto:${BCN_ORGANIZATION.emails.general}`}
                    className="text-parchment/90 hover:text-ochre-light transition-colors underline-offset-4 hover:underline"
                  >
                    {BCN_ORGANIZATION.emails.general}
                  </a>
                </p>
                <p>
                  <span className="text-parchment/50">Membership: </span>
                  <a
                    href={`mailto:${BCN_ORGANIZATION.emails.membership}`}
                    className="text-parchment/90 hover:text-ochre-light transition-colors underline-offset-4 hover:underline"
                  >
                    {BCN_ORGANIZATION.emails.membership}
                  </a>
                </p>
              </div>
            </address>

            <a
              href={BCN_ORGANIZATION.coordinates.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-parchment/80 hover:text-ochre-light transition-colors"
            >
              <MapPin
                className="size-3.5 text-ochre-light shrink-0"
                aria-hidden="true"
              />
              <span>{BCN_ORGANIZATION.coordinates.dms}</span>
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Conservation & Birds Links */}
          <nav
            data-footer-reveal
            aria-label="Conservation Navigation"
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ochre-light">
              Conservation &amp; Birds
            </p>
            <ul className="space-y-4">
              {FOOTER_CONSERVATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-parchment/80 hover:text-paper transition-colors"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ochre-light transition-transform duration-300 ease-out group-hover:scale-x-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Participate & Support Links */}
          <nav
            data-footer-reveal
            aria-label="Participate Navigation"
            className="lg:col-span-2 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ochre-light">
              Participate
            </p>
            <ul className="space-y-4">
              {FOOTER_PARTICIPATE_LINKS.map((item) => (
                <li key={item.href}>
                  {item.href === "/donate" ? (
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setDonateOpen(true)}
                      className="cursor-pointer text-sm text-parchment/80 hover:text-paper"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-parchment/80 hover:text-paper transition-colors"
                    >
                      <span className="relative">
                        {item.label}
                        <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ochre-light transition-transform duration-300 ease-out group-hover:scale-x-100" />
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Verified Social Channels */}
          <div data-footer-reveal className="lg:col-span-2 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ochre-light">
              Field Dispatches
            </p>
            <ul className="space-y-4">
              {BCN_ORGANIZATION.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-parchment/80 hover:text-paper transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight
                      className="size-3.5 text-parchment/45 transition-transform duration-300 group-hover:text-ochre-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Divider */}
        <div
          data-footer-rule
          aria-hidden="true"
          className="h-px w-full bg-parchment/14"
        />

        {/* Colophon & Back-to-Top Row */}
        <div
          data-footer-reveal
          className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-parchment/60"
        >
          <p>
            &copy; {currentYear} {BCN_ORGANIZATION.legalName} (
            {BCN_ORGANIZATION.shortName}). {BCN_ORGANIZATION.partnershipNote}.
          </p>

          <div className="flex flex-wrap items-center gap-8">
            <Link
              href="/privacy-policy"
              className="hover:text-parchment transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-parchment transition-colors"
            >
              Terms
            </Link>
            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-parchment/80 hover:text-ochre-light transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
      <DonateDialog open={donateOpen} onOpenChange={setDonateOpen} />
    </footer>
  );
}
