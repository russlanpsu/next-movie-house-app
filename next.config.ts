import type { NextConfig } from "next";
import { IMAGE_BASE_URL } from "./app/constants";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns: [{ protocol: 'https', hostname: IMAGE_BASE_URL.split('://')[1] }]
  },
  logging: {
    fetches: {
      fullUrl: true, // Показывать полный URL
    },
  },
};

export default nextConfig;
