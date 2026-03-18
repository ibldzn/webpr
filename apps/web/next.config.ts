import type { NextConfig } from "next";

const cmsUrl = process.env.CMS_PUBLIC_URL ?? "http://localhost:3001";
const cms = new URL(cmsUrl);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: cms.protocol.replace(":", "") as "http" | "https",
        hostname: cms.hostname,
        port: cms.port || undefined,
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "bankdptaspen.co.id",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/index",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/test-form",
        destination: "/404",
        permanent: false,
      },
      {
        source: "/test-form/",
        destination: "/404",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
