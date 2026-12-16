"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail, MapPin, Phone, Printer } from "lucide-react";
import { BCN_ORGANIZATION } from "@/data/organization";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CONTACT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&w=2000&q=85";

export function ContactPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
      {/* BAND 1: Shared Full-Bleed 60% Viewport Hero with Partner Logos */}
      <EditorialPageHero
        id="contact-page-heading"
        imageSrc={CONTACT_HERO_IMAGE}
        imageAlt="Himalayan peaks and valley landscape in Nepal"
        eyebrow={
          <>
            <span className="font-nepali normal-case tracking-normal text-sm leading-none">
              सम्पर्क
            </span>
            <span>·</span>
            <span>Lazimpat, Kathmandu</span>
          </>
        }
        title="Contact Bird Conservation Nepal."
        description="Reach our Kathmandu secretariat for conservation enquiries, membership support, research collaborations, publications, or bird sighting reports across Nepal."
        partnerCaption={
          <>
            Official{" "}
            <span className="text-white font-medium">
              BirdLife International Partner
            </span>{" "}
            in Nepal since 1982.
          </>
        }
      />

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
