import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  ...(process.env.PAGES_BASE_PATH && {
    output: "export",
    basePath: process.env.PAGES_BASE_PATH,
    trailingSlash: true,
  }),
};
export default config;
