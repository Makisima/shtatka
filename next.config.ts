import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Отключаем встроенный индикатор Next.js DevTools (Route, Bundler и т.д.)
  // в правом нижнем углу — он на английском и не нужен конечному пользователю.
  devIndicators: false,
};

export default nextConfig;
