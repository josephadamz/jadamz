import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    unoptimized: true,
    qualities: [75, 82],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/motion", destination: "/work/motion", permanent: true },
      { source: "/social", destination: "/work/social", permanent: true },
      { source: "/advertising", destination: "/work/advertising", permanent: true },
      { source: "/casestudy", destination: "/work/california-psychics", permanent: true },
      { source: "/p19902714", destination: "/work/motion", permanent: true },
      { source: "/2", destination: "/work/motion", permanent: true },
      { source: "/p19902744", destination: "/work/social", permanent: true },
      { source: "/3", destination: "/work/social", permanent: true },
      { source: "/p24592796", destination: "/work/advertising", permanent: true },
      { source: "/4", destination: "/work/advertising", permanent: true },
      { source: "/p25621849", destination: "/work/california-psychics", permanent: true },
      { source: "/5", destination: "/work/california-psychics", permanent: true },
      { source: "/p30614764", destination: "/resume", permanent: true },
      { source: "/6", destination: "/resume", permanent: true },
      { source: "/p19905515", destination: "/", permanent: true },
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
