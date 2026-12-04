import type { NextConfig } from "next";
import { IMAGE_BASE_URL } from "./app/constants";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns: [{ protocol: 'https', hostname: 'ancient-dream-2e3d.ruslanpsu.workers.dev' }]
  }
};

export default nextConfig;
