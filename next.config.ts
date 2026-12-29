import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/api/archive/cricket": ["./src/data/cricsheetIndex.json"],
    "/api/archive/cricket/match": ["./src/data/cricsheetIndex.json"],
    "/api/archive/cricket/standings": ["./src/data/cricsheetIndex.json"],
    "/api/players/cricket": ["./src/data/cricsheetPlayers.json"],
  },
};

export default nextConfig;
