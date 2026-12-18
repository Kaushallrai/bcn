import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { PublicationsShowcase } from "@/components/publications/PublicationsShowcase";

export const metadata: Metadata = {
  title: "Publications & Field Archive | Bird Conservation Nepal",
  description:
    "Explore Bird Conservation Nepal's official field guides, annual reports, Important Bird Area directories, national checklists, and species conservation action plans.",
  openGraph: {
    title: "Publications & Field Archive | Bird Conservation Nepal",
    description:
      "Official ornithological field guides, checklists, annual reports, and conservation action plans published by Bird Conservation Nepal (BCN).",
  },
};

export default function PublicationsPage() {
  return (
    <>
      <Navbar tone="light" />
      <main>
        <PublicationsShowcase />
      </main>
    </>
  );
}
