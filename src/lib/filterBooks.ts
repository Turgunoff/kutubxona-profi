import type {
  Book,
  BookFilters,
  BookFormat,
  Language,
  SearchField,
  SortOption,
  YearRange,
} from "@/types/book";
import { FORMAT_OPTIONS, LANGUAGE_OPTIONS, normalizeIsbn, normalizeText } from "@/lib/utils";

/**
 * Filtrlash va saralash — sof funksiya.
 * Hozir katalogda brauzerda real-vaqtda ishlaydi; backend ulanganda xuddi
 * shu `BookFilters` API so'rov parametrlariga aylantiriladi.
 */

function inYearRange(year: number, range: YearRange): boolean {
  switch (range) {
    case "2020+":
      return year >= 2020;
    case "2010-2019":
      return year >= 2010 && year <= 2019;
    case "2000-2009":
      return year >= 2000 && year <= 2009;
    case "pre-2000":
      return year < 2000;
    default:
      return true;
  }
}

function matchesQuery(book: Book, query: string, by: SearchField): boolean {
  const q = normalizeText(query);
  if (!q) return true;

  const isbnQuery = normalizeIsbn(query);
  const isbnMatch = isbnQuery.length >= 3 && normalizeIsbn(book.isbn).includes(isbnQuery);
  const titleMatch = normalizeText(`${book.title} ${book.subtitle ?? ""}`).includes(q);
  const authorMatch = normalizeText(book.author).includes(q);

  switch (by) {
    case "title":
      return titleMatch;
    case "author":
      return authorMatch;
    case "isbn":
      return isbnMatch;
    default:
      return (
        titleMatch ||
        authorMatch ||
        isbnMatch ||
        book.tags.some((t) => normalizeText(t).includes(q))
      );
  }
}

const sorters: Record<SortOption, (a: Book, b: Book) => number> = {
  new: (a, b) => b.addedAt.localeCompare(a.addedAt),
  popular: (a, b) => b.views - a.views,
  alpha: (a, b) => a.title.localeCompare(b.title, "uz"),
};

export function filterBooks(books: Book[], filters: BookFilters): Book[] {
  const {
    query = "",
    searchBy = "all",
    category,
    languages = [],
    formats = [],
    yearRange = "all",
    sort = "new",
  } = filters;

  return books
    .filter(
      (book) =>
        (!category || book.categorySlug === category) &&
        (languages.length === 0 || languages.includes(book.language)) &&
        (formats.length === 0 || book.formats.some((f) => formats.includes(f))) &&
        inYearRange(book.year, yearRange) &&
        matchesQuery(book, query, searchBy),
    )
    .sort(sorters[sort]);
}

/* ---------- URL <-> filtrlar ---------- */

const SORTS: SortOption[] = ["new", "popular", "alpha"];
const YEAR_RANGES: YearRange[] = ["all", "2020+", "2010-2019", "2000-2009", "pre-2000"];
const SEARCH_FIELDS: SearchField[] = ["all", "title", "author", "isbn"];

function pickList<T extends string>(raw: string | null, allowed: T[]): T[] {
  if (!raw) return [];
  return raw.split(",").filter((v): v is T => (allowed as string[]).includes(v));
}

function pickOne<T extends string>(raw: string | null, allowed: T[], fallback: T): T {
  return raw && (allowed as string[]).includes(raw) ? (raw as T) : fallback;
}

type ReadableParams = { get(name: string): string | null };

export function filtersFromSearchParams(params: ReadableParams): Required<BookFilters> {
  return {
    query: params.get("q") ?? "",
    searchBy: pickOne(params.get("by"), SEARCH_FIELDS, "all"),
    category: params.get("category") ?? "",
    languages: pickList<Language>(params.get("lang"), LANGUAGE_OPTIONS),
    formats: pickList<BookFormat>(params.get("format"), FORMAT_OPTIONS),
    yearRange: pickOne(params.get("year"), YEAR_RANGES, "all"),
    sort: pickOne(params.get("sort"), SORTS, "new"),
  };
}

export function filtersToQueryString(filters: BookFilters): string {
  const p = new URLSearchParams();
  if (filters.query?.trim()) p.set("q", filters.query.trim());
  if (filters.searchBy && filters.searchBy !== "all") p.set("by", filters.searchBy);
  if (filters.category) p.set("category", filters.category);
  if (filters.languages?.length) p.set("lang", filters.languages.join(","));
  if (filters.formats?.length) p.set("format", filters.formats.join(","));
  if (filters.yearRange && filters.yearRange !== "all") p.set("year", filters.yearRange);
  if (filters.sort && filters.sort !== "new") p.set("sort", filters.sort);
  return p.toString();
}
