import type { NextConfig } from "next";

const rocketlaneOrigin = "https://rocketlane-governance-case-study.vercel.app";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rocketlane-governance-case-study.vercel.app",
        pathname: "/figma/case-study/**",
      },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/rocketlane-governence-agent",
          destination: `${rocketlaneOrigin}/`,
        },
        {
          source: "/rocketlane-governence-agent/:path*",
          destination: `${rocketlaneOrigin}/:path*`,
        },
        {
          source: "/_next/image",
          has: [
            {
              type: "query",
              key: "url",
              value: "(?<rocketlaneImage>/(?:figma|case-study)/.*)",
            },
          ],
          destination: `${rocketlaneOrigin}/_next/image?url=:rocketlaneImage`,
        },
      ],
      afterFiles: [],
      fallback: [
        {
          source: "/figma/:path*",
          destination: `${rocketlaneOrigin}/figma/:path*`,
        },
        {
          source: "/case-study/:path*",
          destination: `${rocketlaneOrigin}/case-study/:path*`,
        },
        {
          source: "/_next/static/:path*",
          destination: `${rocketlaneOrigin}/_next/static/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
