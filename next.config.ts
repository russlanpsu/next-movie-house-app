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
  webpack: (config) => {
    // Включить асинхронную поддержку WebAssembly
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };
    // Добавить правило обработки для файлов .wasm
    config.module.rules.push({
      test: /\.wasm$/,
      type: "webassembly/async",
    });
    return config;
  }, 
};

export default nextConfig;
