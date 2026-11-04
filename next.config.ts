import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep localhost at the root; export only for GitHub Pages.
  output: process.env.GITHUB_PAGES === "true" ? "export" : undefined,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: process.env.GITHUB_PAGES === "true" },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: process.env.GITHUB_PAGES !== "true",
  partialPrefetching: process.env.GITHUB_PAGES !== "true",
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
