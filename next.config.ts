import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  trailingSlash: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "gsap", "@gsap/react", "@radix-ui/react-accordion", "@radix-ui/react-dialog"],
  },
  async rewrites() {
    return {
      // Agents asking for Markdown get the homepage's Markdown form; browsers never send text/markdown.
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/index.md",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          { key: "Link", value: '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"' },
          // The same URL returns HTML or Markdown depending on Accept, so caches must key on it.
          { key: "Vary", value: "Accept" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/about/",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/blueprints",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/blueprints/:path*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/approach",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/approach/:path*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/insights",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/insights/:path*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/start-your-pilot",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/start-your-pilot/:path*",
        destination: "/book",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
