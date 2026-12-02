import type { NextConfig } from "next";

/**
 * GitHub Pages can only serve static files. When NEXT_PUBLIC_STATIC_DEMO is
 * enabled we emit a fully static export under the repository sub-path and
 * switch off the server-side image optimiser. Normal builds (local dev,
 * Vercel, any Node host) keep the server features and API routes.
 */
const staticExport = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";
const basePath = staticExport
  ? (process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "")
  : "";

const nextConfig: NextConfig = {
  ...(staticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        ...(basePath ? { basePath } : {}),
      }
    : {}),
  images: {
    unoptimized: staticExport,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 96, 128, 200, 256, 384],
  },
  experimental: {
    optimizePackageImports: ["zod"],
  },
};

export default nextConfig;
