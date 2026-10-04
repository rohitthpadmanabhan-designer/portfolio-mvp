import type { NextConfig } from "next";

const rocketlaneOrigin = "https://rocketlane-governance-case-study.vercel.app";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rocketlane-governance-case-study.vercel.app",
        pathname: "/figma/case-study/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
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
        {
          source: "/_next/static/:path*",
          has: [
            {
              type: "header",
              key: "referer",
              value: ".*rocketlane-governence-agent.*",
            },
          ],
          destination: `${rocketlaneOrigin}/_next/static/:path*`,
        },
      ],
      afterFiles: [
        {
          source: "/rocketlane-governence-agent/:path*",
          destination: `${rocketlaneOrigin}/:path*`,
        },
      ],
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
