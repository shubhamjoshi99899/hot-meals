// next.config.js
const withPWA = require("next-pwa")({
  dest: "public", // this is where the service worker file goes
  register: true,
  skipWaiting: true,
  // disable: process.env.NODE_ENV === "development", // only enable in prod
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    domains: ["images.pexels.com", "cdn.pixabay.com"],
  },
  experimental: {
    serverActions: false,
  },
};

module.exports = withPWA(nextConfig);
