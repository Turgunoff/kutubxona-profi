/**
 * Ma'lumotlar qatlami (data access layer).
 *
 * Barcha sahifa va komponentlar ma'lumotni FAQAT shu fayl orqali oladi.
 * Hozir funksiyalar mock ma'lumotlarni `Promise` ko'rinishida qaytaradi.
 * Backend tayyor bo'lganda faqat shu funksiyalarning ichi o'zgaradi, masalan:
 *
 *   export async function getBookBySlug(slug: string) {
 *     const res = await fetch(`${API_URL}/books/${slug}`, { next: { tags: ["books"] } });
 *     if (res.status === 404) return null;
 *     return (await res.json()) as Book;
 *   }
 *
 * Funksiya imzolari (argumentlar va qaytariladigan turlar) o'zgarmasa,
 * UI qismida hech narsa o'zgartirish shart emas.
 */
import "server-only";

import { mockBookContents } from "@/data/mockBookContents";
import {
  mockAuthors,
  mockBooks,
  mockCategories,
  mockRegisteredStudents,
} from "@/data/mockBooks";
import { filterBooks } from "@/lib/filterBooks";
import { contentToPlainText, paginateBook } from "@/lib/paginate";
import type {
  Author,
  Book,
  BookContent,
  BookFilters,
  Category,
  CategoryWithCount,
  DownloadFile,
  LibraryStats,
  PaginatedBook,
} from "@/types/book";

/* ---------------- Kitoblar ---------------- */

export async function getBooks(filters: BookFilters = {}): Promise<Book[]> {
  return filterBooks(mockBooks, filters);
}

export async function getBookBySlug(slug: string): Promise<Book | null> {
  return mockBooks.find((b) => b.slug === slug) ?? null;
}

export async function getAllBookSlugs(): Promise<string[]> {
  return mockBooks.map((b) => b.slug);
}

export async function getPopularBooks(limit = 10): Promise<Book[]> {
  return filterBooks(mockBooks, { sort: "popular" }).slice(0, limit);
}

export async function getNewBooks(limit = 8): Promise<Book[]> {
  return filterBooks(mockBooks, { sort: "new" }).slice(0, limit);
}

/** Saytda to'liq o'qish mumkin bo'lgan kitoblar. */
export async function getReadableBooks(): Promise<Book[]> {
  return mockBooks.filter((b) => b.hasFullText);
}

/** Shu yo'nalishdagi o'xshash kitoblar (yetmasa — umumiy ommabop kitoblar bilan to'ldiriladi). */
export async function getRelatedBooks(slug: string, limit = 4): Promise<Book[]> {
  const book = mockBooks.find((b) => b.slug === slug);
  if (!book) return [];
  const others = mockBooks.filter((b) => b.slug !== slug);
  const sameCategory = filterBooks(others, { category: book.categorySlug, sort: "popular" });
  const fill = filterBooks(others, { sort: "popular" }).filter(
    (b) => b.categorySlug !== book.categorySlug,
  );
  return [...sameCategory, ...fill].slice(0, limit);
}

/* ---------------- Kategoriyalar va mualliflar ---------------- */

export async function getCategories(): Promise<CategoryWithCount[]> {
  return mockCategories.map((c) => ({
    ...c,
    bookCount: mockBooks.filter((b) => b.categorySlug === c.slug).length,
  }));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return mockCategories.find((c) => c.slug === slug) ?? null;
}

export async function getAuthors(): Promise<Author[]> {
  return mockAuthors;
}

/* ---------------- Statistika ---------------- */

export async function getLibraryStats(): Promise<LibraryStats> {
  return {
    totalBooks: mockBooks.length,
    categories: mockCategories.length,
    authors: mockAuthors.length,
    students: mockRegisteredStudents,
  };
}

/* ---------------- O'qish (Reader) ---------------- */

/**
 * Kitob matni. To'liq matn bo'lmasa — annotatsiya asosida tanishuv
 * sahifalari qaytariladi (`isPreview: true`).
 */
export async function getBookContent(slug: string): Promise<BookContent | null> {
  const book = mockBooks.find((b) => b.slug === slug);
  if (!book) return null;

  const chapters = mockBookContents[slug];
  if (chapters) return { slug, chapters, isPreview: false };

  return {
    slug,
    isPreview: true,
    chapters: [
      {
        id: "annotatsiya",
        title: "Annotatsiya",
        blocks: [
          { type: "paragraph", text: book.annotation },
          {
            type: "list",
            items: [
              `Muallif: ${book.author}`,
              `Nashriyot: ${book.publisher}, ${book.year}`,
              `Hajmi: ${book.pages} sahifa`,
              `ISBN: ${book.isbn}`,
            ],
          },
        ],
      },
      {
        id: "tez-orada",
        title: "To‘liq matn tez orada",
        blocks: [
          {
            type: "paragraph",
            text: "Ushbu kitobning to‘liq elektron nusxasi hozircha onlayn o‘qish uchun joylanmagan. Kutubxona fondi muntazam raqamlashtirilmoqda — tez orada kitobni shu yerning o‘zida o‘qishingiz mumkin bo‘ladi.",
          },
          {
            type: "paragraph",
            text: "Hozircha kitobning bosma nusxasini universitet kutubxonasining o‘quv zalidan olishingiz yoki to‘liq matnli boshqa kitoblarni onlayn o‘qishingiz mumkin.",
          },
        ],
      },
    ],
  };
}

export async function getPaginatedBook(slug: string): Promise<PaginatedBook | null> {
  const content = await getBookContent(slug);
  return content ? paginateBook(content) : null;
}

/**
 * Yuklab olish fayli. Statik demo rejimida to'liq matn .txt ko'rinishida beriladi.
 * Backend ulanganda bu yerda PDF/EPUB fayl manzili (signed URL) qaytariladi.
 */
export async function getDownloadFile(slug: string): Promise<DownloadFile | null> {
  const book = mockBooks.find((b) => b.slug === slug);
  const chapters = mockBookContents[slug];
  if (!book || !chapters) return null;

  return {
    filename: `${slug}.txt`,
    mimeType: "text/plain; charset=utf-8",
    body: contentToPlainText(book.title, book.author, { slug, chapters, isPreview: false }),
  };
}
