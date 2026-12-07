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
      { source: "/hindi-mangal-to-krutidev-font-converter", destination: "/tools?tool=converter" },
      { source: "/hindi-krutidev-to-mangal-font-converter", destination: "/tools?tool=converter" },
    ];
  },
};

export default nextConfig;
