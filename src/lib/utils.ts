import type { BookFormat, Language, SearchField, SortOption, YearRange } from "@/types/book";

/** className'larni birlashtirish (falsy qiymatlar tashlab yuboriladi). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Qidiruv uchun matnni normallashtirish: kichik harf, o‘/g‘ dagi turli
 * apostrof belgilari bitta ko‘rinishga keltiriladi, ortiqcha bo‘shliqlar olinadi.
 * Shunda "Otkan", "O'tkan" va "O‘tkan" bir xil topiladi.
 */
export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase("uz")
    .replace(/[`'‘’ʻʼ´]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** ISBN'ni solishtirish uchun faqat raqam va X qoldiriladi. */
export function normalizeIsbn(value: string): string {
  return value.replace(/[^0-9xX]/g, "").toUpperCase();
}

/** 12480 -> "12 480" (server va brauzerda bir xil natija bo'lishi uchun Intl ishlatilmaydi). */
export function formatNumber(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  uz: "O‘zbek",
  en: "Ingliz",
  ru: "Rus",
};

export const LANGUAGE_OPTIONS: Language[] = ["uz", "en", "ru"];

export const FORMAT_OPTIONS: BookFormat[] = ["PDF", "EPUB"];

export const SORT_LABELS: Record<SortOption, string> = {
  new: "Yangi qo‘shilganlar",
  popular: "Ommabop",
  alpha: "Alifbo bo‘yicha (A–Z)",
};

export const YEAR_RANGE_LABELS: Record<YearRange, string> = {
  all: "Barcha yillar",
  "2020+": "2020 va undan keyin",
  "2010-2019": "2010 – 2019",
  "2000-2009": "2000 – 2009",
  "pre-2000": "2000 yilgacha",
};

export const SEARCH_FIELD_LABELS: Record<SearchField, string> = {
  all: "Hammasi",
  title: "Kitob nomi",
  author: "Muallif",
  isbn: "ISBN",
};

const MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

/** "2026-11-28" -> "28-noyabr, 2026" (timezone'dan mustaqil). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}-${MONTHS[m - 1]}, ${y}`;
}
