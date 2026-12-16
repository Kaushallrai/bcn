"use client";

import { EditorialPageHero } from "@/components/layout/EditorialPageHero";

const SHOP_HERO_IMAGE =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2200&q=85";

export function ShopHero() {
  return (
    <EditorialPageHero
      variant="split"
      ariaLabel="BCN Conservation Shop"
      imageSrc={SHOP_HERO_IMAGE}
      imageAlt="Sunlit Himalayan mountain ridge and alpine sky in Nepal"
      eyebrow="BCN Store · Kathmandu"
      title="Conservation Shop"
      description="Field guides, canvas totes, and trail gear — 100% of net proceeds directly fund bird and habitat conservation across Nepal."
      partnerCaption={
        <>
          100% of net proceeds support{" "}
          <span className="text-white font-medium">
            Bird Conservation Nepal
          </span>{" "}
          and our conservation partnership since 1982.
        </>
      }
    />
  );
}
