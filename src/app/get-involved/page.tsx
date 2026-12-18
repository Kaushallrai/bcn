import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GetInvolvedClient } from "@/components/get-involved/GetInvolvedClient";

export const metadata: Metadata = {
  title: "Get Involved & Membership | Bird Conservation Nepal",
  description:
    "Become a member of Bird Conservation Nepal (BCN). View Student, General, NBCN, Corporate, and Life membership tiers, member benefits, and ways to support Nepal's birds.",
  openGraph: {
    title: "Get Involved & Membership | BirdLife Nepal (BCN)",
    description:
      "Join Bird Conservation Nepal as a member, receive Danphe and Munal newsletters, join bird walks, and support conservation across Nepal.",
    type: "website",
  },
};

export default function GetInvolvedPage() {
  return (
    <>
      <Navbar tone="light" />
      <GetInvolvedClient />
      <Footer />
    </>
  );
}
