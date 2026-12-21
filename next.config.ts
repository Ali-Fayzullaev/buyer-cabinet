import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт: сборка кладёт готовый сайт в out/, сервер не нужен.
  output: "export",
  devIndicators: false,
  images: { unoptimized: true },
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
