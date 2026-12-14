import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { BCN_ORGANIZATION } from "@/data/organization";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Bird Conservation Nepal (BCN) in Uttardhoka, Lazimpat, Kathmandu. Reach our conservation, research, publications, and membership desks.",
  openGraph: {
    title: "Contact Us | BirdLife Nepal (BCN)",
    description:
      "Reach Bird Conservation Nepal's Kathmandu secretariat for conservation enquiries, memberships, research, and bird sightings.",
    type: "website",
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Bird Conservation Nepal (BCN)",
  description:
    "Contact details, enquiry form, and Kathmandu secretariat location for Bird Conservation Nepal (BCN).",
  mainEntity: {
    "@type": "Organization",
    name: BCN_ORGANIZATION.legalName,
    alternateName: BCN_ORGANIZATION.brandName,
    foundingDate: String(BCN_ORGANIZATION.foundedYear),
    email: BCN_ORGANIZATION.emails.general,
    telephone: "+977-1-4517805",
    faxNumber: BCN_ORGANIZATION.fax,
    address: {
      "@type": "PostalAddress",
      streetAddress: BCN_ORGANIZATION.address.street,
      postOfficeBoxNumber: "12465",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BCN_ORGANIZATION.coordinates.lat,
      longitude: BCN_ORGANIZATION.coordinates.lng,
    },
    sameAs: BCN_ORGANIZATION.socials.map((s) => s.href),
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <Navbar />
      <main>
        <ContactPageClient />
      </main>
      <Footer />
    </>
  );
}
