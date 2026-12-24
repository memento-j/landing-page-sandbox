import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Vercel free tier. Cache Components and Partial
  // Prefetching aren't supported with `output: 'export'`, so they stay off.
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
