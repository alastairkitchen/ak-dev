import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    DEBUG_GAME: process.env.DEBUG_GAME ?? "false",
  },
};

export default nextConfig;
