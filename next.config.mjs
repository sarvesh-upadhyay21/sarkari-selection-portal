import withPWAInit from "next-pwa";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  async rewrites() {
    return [
      { source: "/Typing/English-Typing-Test", destination: "/typing-test?lang=english" },
      { source: "/Typing/HindiMangalTyping", destination: "/typing-test?lang=hindi" },
      { source: "/Typing/HindiKrutiDevTyping", destination: "/typing-test?lang=hindi" },
      { source: "/Typing-Tutor/English-Typing", destination: "/typing-tutor?type=english" },
      { source: "/Typing-Tutor/HindiMangalTyping", destination: "/typing-tutor?type=mangal" },
      { source: "/Typing-Tutor/HindiKrutiDevTyping", destination: "/typing-tutor?type=krutidev" },
      { source: "/hindi-mangal-to-krutidev-font-converter", destination: "/tools?tool=converter" },
      { source: "/hindi-krutidev-to-mangal-font-converter", destination: "/tools?tool=converter" },
    ];
  },
};

const withPWA = withPWAInit({
  dest: "public",
  // Avoid stale local assets while developing. Production builds generate /sw.js.
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
  clientsClaim: true,
  fallbacks: { document: "/offline" },
  runtimeCaching: [
    {
      urlPattern: /^\/api\/.*$/i,
      handler: "NetworkFirst",
      options: {
        cacheName: "api-runtime-cache",
        networkTimeoutSeconds: 4,
        expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 },
        cacheableResponse: { statuses: [0, 200] },
      },
    },
    {
      urlPattern: /\.(?:js|css|woff2?|ttf|otf)$/i,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "static-assets-cache",
        expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 30 },
      },
    },
    {
      // next/image optimization URLs do not end in an image extension.
      urlPattern: /^https?.*\/_next\/image\?.*$/i,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "next-image-cache",
        expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
      },
    },
    {
      urlPattern: /\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico)$/i,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "image-assets-cache",
        expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
      },
    },
  ],
});

export default withPWA(nextConfig);
