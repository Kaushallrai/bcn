import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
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
    optimizePackageImports: ["lucide-react", "motion", "radix-ui", "gsap"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
  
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
