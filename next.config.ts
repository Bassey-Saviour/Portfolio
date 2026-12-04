import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/about", destination: "/" },
      { source: "/work", destination: "/" },
      { source: "/experience", destination: "/" },
      { source: "/contact", destination: "/" },
      { source: "/skills", destination: "/" },
      { source: "/tools", destination: "/" },
    ];
  },
};

export default nextConfig;
