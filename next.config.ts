import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Using SSR with Netlify
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // Empty turbopack config to silence warning
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
