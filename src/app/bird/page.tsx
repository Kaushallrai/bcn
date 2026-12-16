import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { BirdBookExperience } from "@/components/bird-book/BirdBookExperience";

export const metadata: Metadata = {
  title: "Birds of Nepal Monograph (101 Species)",
  description:
    "Interactive two-page natural history monograph featuring 101 birds of Nepal by Bird Conservation Nepal (BCN).",
};

export default function BirdMonographPage() {
  return (
    <>
      <Navbar tone="light" />
      <main>
        <BirdBookExperience />
      </main>
    </>
  );
}
