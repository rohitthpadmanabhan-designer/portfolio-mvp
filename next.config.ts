import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/rocketlane-governence-agent",
        destination: "/work/governance-agent",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
