import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
