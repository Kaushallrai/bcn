"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function NewsArticleAnimator({
  children,
}: {
  children: React.ReactNode;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-article-rule]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.78,
          ease: "power3.inOut",
          clearProps: "transform",
        })
          .from(
            "[data-article-header-item]",
            {
              y: 22,
              opacity: 0,
              duration: 0.72,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.12
          )
          .from(
            "[data-article-figure]",
            {
              clipPath: "inset(0% 0% 8% 0%)",
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath,opacity",
            },
            0.26
          )
          .from(
            "[data-article-hero-img]",
            {
              scale: 1.07,
              duration: 1.1,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.26
          )
          .from(
            "[data-article-aside]",
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            0.34
          );

        // Reading progress hairline scrubbed across article body
        const progressEl = scopeRef.current?.querySelector(
          "[data-reading-progress]"
        );
        const bodyEl = scopeRef.current?.querySelector("[data-article-body]");
        if (progressEl && bodyEl) {
          gsap.fromTo(
            progressEl,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: bodyEl,
                start: "top 20%",
                end: "bottom 75%",
                scrub: 0.2,
              },
            }
          );
        }

        // Scroll-triggered prose sections
        const sections = gsap.utils.toArray<HTMLElement>(
          "[data-article-section]"
        );
        sections.forEach((section) => {
          gsap.from(section, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Related dispatches rule & horizontal editorial rows
        const relatedWrap = scopeRef.current?.querySelector(
          "[data-related-section]"
        );
        if (relatedWrap) {
          const relatedTl = gsap.timeline({
            scrollTrigger: {
              trigger: relatedWrap,
              start: "top 86%",
              once: true,
            },
          });

          relatedTl
            .from("[data-related-rule]", {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.8,
              ease: "power3.inOut",
              clearProps: "transform",
            })
            .from(
              "[data-related-row]",
              {
                y: 22,
                opacity: 0,
                duration: 0.68,
                stagger: 0.09,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              0.15
            );
        }
      });

      // Subtle desktop-only parallax on the hero photograph
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const parallaxEl = scopeRef.current?.querySelector(
            "[data-article-parallax]"
          );
          if (parallaxEl) {
            gsap.fromTo(
              parallaxEl,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-article-figure]",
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
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] bg-transparent"
      >
        <div
          data-reading-progress
          className="h-full w-full origin-left scale-x-0 bg-forest"
        />
      </div>
      {children}
    </div>
  );
}
