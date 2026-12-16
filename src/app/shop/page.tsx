import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ShopPageClient } from "@/components/shop/ShopPageClient";
import { SHOP_PRODUCTS } from "@/data/shopProducts";
import { BCN_ORGANIZATION } from "@/data/organization";

export const metadata: Metadata = {
  title: "Conservation Shop",
  description:
    "Shop Bird Conservation Nepal (BCN) field guides, birding apparel, canvas totes, and conservation merchandise. Every purchase directly supports bird and habitat conservation across Nepal.",
  openGraph: {
    title: "Conservation Shop | BirdLife Nepal (BCN)",
    description:
      "Field goods that fund Nepal's wild skies. Official merchandise supporting Bird Conservation Nepal, BirdLife International, and ZEISS conservation initiatives.",
    type: "website",
  },
};

const shopJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Bird Conservation Nepal (BCN) Conservation Shop",
  description:
    "Official Bird Conservation Nepal merchandise supporting bird and biodiversity conservation across Nepal.",
  publisher: {
    "@type": "Organization",
    name: BCN_ORGANIZATION.legalName,
    alternateName: BCN_ORGANIZATION.brandName,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: SHOP_PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.image,
        offers: {
          "@type": "Offer",
          priceCurrency: "NPR",
          price: product.priceNpr,
          availability: "https://schema.org/InStock",
        },
      },
    })),
  },
};

export default function ShopPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shopJsonLd) }}
      />
      <ShopPageClient />
      <Footer />
    </>
  );
}
