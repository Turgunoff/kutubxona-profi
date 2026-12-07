import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/read/", "/api/"] },
    sitemap: "https://kutubxona.profiuniversity.uz/sitemap.xml",
  };
}
