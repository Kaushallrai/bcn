import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { BirdExplorerClient } from "@/components/birds/BirdExplorerClient";

export const metadata: Metadata = {
  title: "Bird Explorer",
  description:
    "Explore Nepal's bird records, conservation actions, and regional extinction status across 2000 to 2026 on BirdLife Nepal's interactive conservation atlas.",
};

export default function BirdsPage() {
  return (
    <>
      <Navbar tone="light" />
      <BirdExplorerClient />
    </>
  );
}
