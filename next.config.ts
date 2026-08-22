import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local assets are already optimized once; skip Sharp at runtime.
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/en",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;