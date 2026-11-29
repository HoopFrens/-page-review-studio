import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    // Keep existing bookmarks useful while editorial services are on hold.
    return [{ source: "/services", destination: "/", permanent: false }];
  },
  async rewrites() {
    return [{ source: "/opengraph-image", destination: "/brand/link-preview.png" }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
