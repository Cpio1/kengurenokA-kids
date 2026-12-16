import type { NextConfig } from "next";

// На GitHub Pages сайт проекта живёт в подпапке: https://<user>.github.io/<repo>/
// Workflow передаёт её через NEXT_PUBLIC_BASE_PATH. Локально и на своём домене — пусто.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default nextConfig;
