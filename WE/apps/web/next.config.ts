import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['d-nlg'],
  experimental: {
    // serverActions: true, // Not needed in latest Next.js
  },
};

export default nextConfig;
