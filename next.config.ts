import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the root to this project so stray lockfiles in parent dirs aren't picked up.
    root: __dirname,
  },
  // Dev server only: lets a phone on the same Wi-Fi load the site from this laptop's address.
  // Update it if the laptop's Wi-Fi IP changes (ipconfig). Has no effect on Vercel builds.
  allowedDevOrigins: ["192.168.68.120"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
  },
};

export default nextConfig;
