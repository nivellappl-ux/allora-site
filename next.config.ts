import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // The floating dev badge would sit on top of the music player (bottom left).
  devIndicators: false,
};

export default nextConfig;
