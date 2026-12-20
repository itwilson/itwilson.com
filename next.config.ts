import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Project pages and Artificial Ian read these files, so ship them with the server code.
  outputFileTracingIncludes: {
    "/work/**": ["./content/projects/*.md"],
    "/api/artificial-ian": ["./content/**/*.md"],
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
