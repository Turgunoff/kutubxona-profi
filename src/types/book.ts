/**
 * Kutubxona domen turlari.
 * Backend/DB ulanganda API javoblari shu turlarga moslashtiriladi —
 * komponentlar faqat shu turlar bilan ishlaydi.
 */

export type Language = "uz" | "en" | "ru";

export type BookFormat = "PDF" | "EPUB";

/** Kategoriya ikonkasining kaliti (ma'lumot serializatsiya qilinadigan bo'lishi uchun string). */
export type CategoryIconName =
  | "code"
  | "economy"
  | "medicine"
  | "pedagogy"
  | "languages"
  | "literature"
  | "law"
  | "psychology";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: CategoryIconName;
}

export interface CategoryWithCount extends Category {
  bookCount: number;
}

export interface Author {
  id: string;
  name: string;
}

export interface BookCoverStyle {
  /** Gradient boshlanish rangi (hex). */
  from: string;
  /** Gradient tugash rangi (hex). */
  to: string;
  /** Matn va bezak rangi (hex). */
  ink: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  categorySlug: string;
  language: Language;
  year: number;
  pages: number;
  publisher: string;
  isbn: string;
  formats: BookFormat[];
  annotation: string;
  tags: string[];
  /** Haqiqiy muqova rasmi bo'lsa — shu ishlatiladi, aks holda generatsiya qilingan muqova. */
  coverUrl?: string;
  cover: BookCoverStyle;
  views: number;
  rating: number;
  /** ISO sana — kutubxonaga qo'shilgan vaqt. */
  addedAt: string;
  /** Saytda o'qish uchun to'liq matn mavjudmi. */
  hasFullText: boolean;
}

/* ---------- Reader (o'qish) ---------- */

export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[] }
  | { type: "code"; text: string };

export interface Chapter {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface BookContent {
  slug: string;
  chapters: Chapter[];
  /** true — to'liq matn yo'q, faqat tanishuv (annotatsiya) sahifalari. */
  isPreview: boolean;
}

export interface ReaderPage {
  number: number;
  chapterId: string;
  chapterTitle: string;
  isChapterStart: boolean;
  blocks: ContentBlock[];
}

export interface TocItem {
  chapterId: string;
  title: string;
  page: number;
}

export interface PaginatedBook {
  slug: string;
  isPreview: boolean;
  pages: ReaderPage[];
  toc: TocItem[];
}

/* ---------- Katalog ---------- */

export type SortOption = "new" | "popular" | "alpha";

export type SearchField = "all" | "title" | "author" | "isbn";

export type YearRange = "all" | "2020+" | "2010-2019" | "2000-2009" | "pre-2000";

export interface BookFilters {
  query?: string;
  searchBy?: SearchField;
  category?: string;
  languages?: Language[];
  formats?: BookFormat[];
  yearRange?: YearRange;
  sort?: SortOption;
}

export interface LibraryStats {
  totalBooks: number;
  categories: number;
  authors: number;
  students: number;
}

export interface DownloadFile {
  filename: string;
  mimeType: string;
  body: string;
}
