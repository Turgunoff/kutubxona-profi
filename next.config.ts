import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev serverni lokal tarmoqdagi IP orqali ochish uchun (masalan, telefondan test).
  // Busiz Next.js dev rejimida JS'ni bloklaydi va sahifa interaktiv bo'lmaydi.
  // Faqat `next dev` ga ta'sir qiladi, production build'ga emas.
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
