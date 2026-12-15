import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectExplorerClient } from "@/components/projects/ProjectExplorerClient";

export const metadata: Metadata = {
  title: "Conservation Projects",
  description:
    "Explore Bird Conservation Nepal's active conservation programmes, species recovery actions, and field news across Nepal.",
};

export default function OurWorkPage() {
  return (
    <>
      <Navbar tone="light" />
      <ProjectExplorerClient />
    </>
  );
}
