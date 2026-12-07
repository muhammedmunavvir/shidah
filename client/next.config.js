/** @type {import('next').NextConfig} */
const backendApiUrl = (
  process.env.NEXT_PUBLIC_API_URL || "https://shidah-1.onrender.com/api/v1"
).replace(/\/+$/, "");

const nextConfig = {
  images: {
    domains: ["/placeholder.png"],
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backendApiUrl}/:path*`,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/auth/googleauth/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "unsafe-none",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
