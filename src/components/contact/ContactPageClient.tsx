"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail, MapPin, Phone, Printer } from "lucide-react";
import { BCN_ORGANIZATION } from "@/data/organization";
import { ContactForm } from "@/components/contact/ContactForm";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CONTACT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&w=2000&q=85";

export function ContactPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headerTl = gsap.timeline({
          defaults: { ease: "power4.out" },
        });

        headerTl
          .from(heroBgRef.current, {
            scale: 1.07,
            duration: 1.5,
            ease: "expo.out",
            clearProps: "transform",
          })
          .from(
            "[data-contact-eyebrow]",
            {
              y: 12,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.1
          )
          .from(
            "[data-contact-line]",
            {
              yPercent: 105,
              opacity: 0,
              duration: 1.05,
              clearProps: "transform,opacity",
            },
            0.2
          )
          .from(
            "[data-contact-sub]",
            {
              y: 14,
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.4
          );

        gsap.to(heroBgRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-contact-hero]",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.from("[data-contact-strip]", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-contact-strip-wrap]",
            start: "top 90%",
            once: true,
          },
        });

        gsap.from("[data-contact-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-contact-main]",
            start: "top 84%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="font-sans">
      {/* BAND 1: Cinematic Himalayan Nature Hero */}
      <section
        data-contact-hero
        aria-labelledby="contact-page-heading"
        className="relative min-h-[460px] sm:min-h-[520px] flex items-center justify-center bg-canopy text-white pt-32 sm:pt-36 pb-20 px-6 sm:px-8 xl:px-12 overflow-hidden text-center"
      >
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="absolute -inset-6 z-0 will-change-transform"
        >
          <Image
            src={CONTACT_HERO_IMAGE}
            alt="Himalayan peaks and valley landscape in Nepal"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-canopy/75 via-canopy/40 to-canopy/92"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px] space-y-4">
          <div
            data-contact-eyebrow
            className="inline-flex items-center gap-3 text-ochre-light"
          >
            <span className="h-px w-6 bg-ochre-light/70" aria-hidden="true" />
            <span className="font-nepali text-base sm:text-lg tracking-wide">
              सम्पर्क
            </span>
            <span className="h-px w-6 bg-ochre-light/70" aria-hidden="true" />
          </div>

          <h1
            id="contact-page-heading"
            className="font-display font-semibold uppercase leading-[0.9] tracking-[0.06em] text-[clamp(3.25rem,7.8vw,6.75rem)] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.42)]"
          >
            <span className="block overflow-hidden py-0.5">
              <span data-contact-line className="block will-change-transform">
                Contact Us
              </span>
            </span>
          </h1>

          <p
            data-contact-sub
            className="mx-auto text-sm sm:text-base tracking-[0.12em] uppercase text-white/80"
          >
            Bird Conservation Nepal · Lazimpat, Kathmandu
          </p>
        </div>
      </section>

      {/* BAND 2: Tactile Stone-Linen Icon Contact Ledger */}
      <section
        data-contact-strip-wrap
        aria-label="Direct contact details"
        className="bg-parchment-deep text-ink border-b border-border"
      >
        <div className="mx-auto max-w-[1360px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border">
          <div
            data-contact-strip
            className="flex items-center gap-4 px-6 sm:px-8 py-6 sm:py-7"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
              <MapPin className="size-4.5 stroke-[1.75]" aria-hidden="true" />
            </span>
            <div className="text-sm leading-snug">
              <p className="font-medium text-ink">
                {BCN_ORGANIZATION.address.street}
              </p>
              <p className="text-mist">
                {BCN_ORGANIZATION.address.poBox}, Kathmandu
              </p>
            </div>
          </div>

          <div
            data-contact-strip
            className="flex items-center gap-4 px-6 sm:px-8 py-6 sm:py-7"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
              <Phone className="size-4.5 stroke-[1.75]" aria-hidden="true" />
            </span>
            <div className="text-sm leading-snug space-y-0.5">
              {BCN_ORGANIZATION.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="block font-medium text-ink hover:text-forest transition-colors"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          <div
            data-contact-strip
            className="flex items-center gap-4 px-6 sm:px-8 py-6 sm:py-7"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
              <Printer className="size-4.5 stroke-[1.75]" aria-hidden="true" />
            </span>
            <div className="text-sm leading-snug">
              <p className="font-medium text-ink">{BCN_ORGANIZATION.fax}</p>
              <p className="text-mist">Fax · Kathmandu</p>
            </div>
          </div>

          <div
            data-contact-strip
            className="flex items-center gap-4 px-6 sm:px-8 py-6 sm:py-7"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
              <Mail className="size-4.5 stroke-[1.75]" aria-hidden="true" />
            </span>
            <div className="text-sm leading-snug space-y-0.5">
              <a
                href={`mailto:${BCN_ORGANIZATION.emails.general}`}
                className="block font-medium text-forest hover:underline underline-offset-4"
              >
                {BCN_ORGANIZATION.emails.general}
              </a>
              <a
                href={`mailto:${BCN_ORGANIZATION.emails.membership}`}
                className="block text-mist hover:text-forest transition-colors"
              >
                {BCN_ORGANIZATION.emails.membership}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: Editorial Split — Architectural Google Map (Left) + Minimal Underline Form (Right) */}
      <section
        id="enquiry-form"
        data-contact-main
        aria-label="Location map and enquiry form"
        className="bg-parchment text-ink py-20 sm:py-28 px-6 sm:px-8 xl:px-12"
      >
        <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 xl:gap-16 items-stretch">
          {/* Left (40%): Clean Rounded Google Map */}
          <div data-contact-reveal className="flex">
            <div className="relative w-full min-h-[460px] overflow-hidden rounded-2xl border border-border/80 bg-paper shadow-[0_14px_40px_rgba(11,25,18,0.07)]">
              <iframe
                title="Google Map of Bird Conservation Nepal Secretariat at Uttardhoka, Lazimpat, Kathmandu"
                src={BCN_ORGANIZATION.coordinates.embedUrl}
                width={640}
                height={520}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[460px] w-full border-0 block"
              />
              <a
                href={BCN_ORGANIZATION.coordinates.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-canopy/90 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper shadow-md hover:bg-ochre hover:text-paper transition-colors"
              >
                <span>Directions</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right (60%): Cardless Minimal Underline Form */}
          <div data-contact-reveal>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
