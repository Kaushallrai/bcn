import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries({
      Advisor: "advisors",
      Board: "council",
      Staff: "staff",
      Patron: "patrons",
    }).map(([slug, group]) => ({
      source: `/team_member/${slug}`,
      destination: `/about#${group}`,
      permanent: true,
    }));
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion", "radix-ui"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "birdlifenepal.org",
        pathname: "/public/**",
      },
      {
        protocol: "https",
        hostname: "www.birdlifenepal.org",
        pathname: "/public/**",
      },
    ],
  },
};

export default nextConfig;
