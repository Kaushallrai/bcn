import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { NewsPageClient } from "@/components/news/NewsPageClient";
import { NEWS_ARTICLES } from "@/data/newsArticles";
import { BCN_ORGANIZATION } from "@/data/organization";

export const metadata: Metadata = {
  title: "News & Field Dispatches",
  description:
    "Latest conservation news, species recovery updates, field training reports, and official notices from Bird Conservation Nepal (BCN), the BirdLife International Partner in Nepal.",
  openGraph: {
    title: "News & Field Dispatches | BirdLife Nepal (BCN)",
    description:
      "Field dispatches, vulture recovery updates, Mai Valley forest programmes, and official notices from Bird Conservation Nepal.",
    type: "website",
  },
};

const newsCollectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "BirdLife Nepal News & Field Dispatches",
  description:
    "Conservation news, field reports, and official notices from Bird Conservation Nepal (BCN).",
  publisher: {
    "@type": "Organization",
    name: BCN_ORGANIZATION.legalName,
    alternateName: BCN_ORGANIZATION.brandName,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: NEWS_ARTICLES.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "NewsArticle",
        headline: article.title,
        datePublished: article.isoDate,
        description: article.excerpt,
        image: article.image,
      },
    })),
  },
};

export default function NewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(newsCollectionJsonLd),
        }}
      />
      <NewsPageClient />
      <Footer />
    </>
  );
}
