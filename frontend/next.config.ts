import type { NextConfig } from "next";

// The browser talks to this app only; /api/v1/* is proxied to the backend
// (backend-for-frontend), so auth cookies stay first-party. See docs/ARCHITECTURE.md section 4.
const apiBase = process.env.API_BASE_URL;

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    if (!apiBase) return [];
    return [{ source: "/api/v1/:path*", destination: `${apiBase}/api/v1/:path*` }];
  },
};

export default nextConfig;
