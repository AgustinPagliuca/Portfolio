import type { NextConfig } from "next";

// Sale como sitio estático porque se publica en GitHub Pages, bajo /Portfolio.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Portfolio",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
