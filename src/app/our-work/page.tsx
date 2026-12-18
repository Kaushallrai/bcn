import { Suspense } from "react";
import { preload } from "react-dom";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectExplorerClient } from "@/components/projects/ProjectExplorerClient";

export const metadata: Metadata = {
  title: "Conservation Projects",
  description:
    "Explore Bird Conservation Nepal's active conservation programmes, species recovery actions, and field news across Nepal.",
};

export default function OurWorkPage() {
  preload("/images/maps/nepal-satellite-full.webp", {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <>
      <Navbar tone="light" />
      <Suspense
        fallback={
          <main className="min-h-svh w-full bg-[#F5F2EB] pt-[84px] flex items-center justify-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#58655E]">
              Loading Conservation Atlas...
            </p>
          </main>
        }
      >
        <ProjectExplorerClient />
      </Suspense>
    </>
  );
}
