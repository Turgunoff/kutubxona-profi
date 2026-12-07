import type { MetadataRoute } from "next";
import { getBooks } from "@/services/bookService";

const BASE_URL = "https://kutubxona.profiuniversity.uz";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const books = await getBooks();
  return [
    { url: BASE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/books`, changeFrequency: "daily", priority: 0.9 },
    ...books.map((b) => ({
      url: `${BASE_URL}/books/${b.slug}`,
      lastModified: b.addedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
