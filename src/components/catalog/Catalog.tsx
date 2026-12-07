"use client";

import { ArrowDownWideNarrow, SearchX, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { BookCard } from "@/components/books/BookCard";
import { filterBooks, filtersFromSearchParams, filtersToQueryString } from "@/lib/filterBooks";
import { useBodyScrollLock, useEscape } from "@/lib/hooks";
import {
  LANGUAGE_LABELS,
  SEARCH_FIELD_LABELS,
  SORT_LABELS,
  YEAR_RANGE_LABELS,
  cn,
} from "@/lib/utils";
import type { Book, CategoryWithCount, SearchField, SortOption } from "@/types/book";
import { type CatalogFilters, FilterPanel } from "./FilterPanel";

type Props = { books: Book[]; categories: CategoryWithCount[] };

/**
 * Katalog o'zi yozgan URL'ni eslab qoladi: shunda filtr o'zgarishi (replaceState)
 * komponentni qayta yaratmaydi, lekin tashqi navigatsiya (masalan, Navbar
 * qidiruvi) yangi parametrlar bilan katalogni qayta ishga tushiradi.
 */
let lastWrittenQuery: string | null = null;

export function Catalog(props: Props) {
  const searchParams = useSearchParams();
  const qs = searchParams.toString();
  const [instance, setInstance] = useState({ key: qs, seen: qs });

  if (qs !== instance.seen) {
    setInstance({ seen: qs, key: qs === lastWrittenQuery ? instance.key : qs });
  }

  return (
    <CatalogInner key={instance.key} initial={filtersFromSearchParams(searchParams)} {...props} />
  );
}

const EMPTY_FILTERS: CatalogFilters = {
  query: "",
  searchBy: "all",
  category: "",
  languages: [],
  formats: [],
  yearRange: "all",
  sort: "new",
};

function CatalogInner({ books, categories, initial }: Props & { initial: CatalogFilters }) {
  const [filters, setFilters] = useState<CatalogFilters>(initial);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Real-vaqt qidiruv: kiritish darhol yangilanadi, natijalar esa "deferred" hisoblanadi.
  const deferredFilters = useDeferredValue(filters);
  const results = useMemo(() => filterBooks(books, deferredFilters), [books, deferredFilters]);
  const isStale = deferredFilters !== filters;

  const categoryNames = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.name])),
    [categories],
  );

  const update = useCallback((patch: Partial<CatalogFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setFilters(EMPTY_FILTERS), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useBodyScrollLock(drawerOpen);
  useEscape(drawerOpen, closeDrawer);

  // Filtrlarni URL'ga yozish (ulashish va "orqaga" tugmasi uchun), sahifani qayta yuklamasdan.
  useEffect(() => {
    const next = filtersToQueryString(filters);
    if (next === window.location.search.replace(/^\?/, "")) return;
    lastWrittenQuery = next;
    window.history.replaceState(null, "", next ? `?${next}` : window.location.pathname);
  }, [filters]);

  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (filters.category)
    chips.push({
      key: "category",
      label: categoryNames[filters.category] ?? filters.category,
      clear: () => update({ category: "" }),
    });
  filters.languages.forEach((lang) =>
    chips.push({
      key: `lang-${lang}`,
      label: LANGUAGE_LABELS[lang],
      clear: () => update({ languages: filters.languages.filter((l) => l !== lang) }),
    }),
  );
  if (filters.yearRange !== "all")
    chips.push({
      key: "year",
      label: YEAR_RANGE_LABELS[filters.yearRange],
      clear: () => update({ yearRange: "all" }),
    });
  filters.formats.forEach((f) =>
    chips.push({
      key: `format-${f}`,
      label: f,
      clear: () => update({ formats: filters.formats.filter((x) => x !== f) }),
    }),
  );

  const activeFilterCount = chips.length;

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
      {/* ---------------- Desktop filtrlar ---------------- */}
      <aside className="hidden lg:block" aria-label="Filtrlar">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto [scrollbar-width:thin] rounded-2xl border border-line bg-surface p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-fg">Filtrlar</h2>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  update({ category: "", languages: [], formats: [], yearRange: "all" })
                }
                className="text-xs font-semibold text-brand-700 hover:underline dark:text-brand-300"
              >
                Tozalash
              </button>
            )}
          </div>
          <FilterPanel
            idPrefix="desktop"
            filters={filters}
            categories={categories}
            totalBooks={books.length}
            onChange={update}
          />
        </div>
      </aside>

      <div className="min-w-0">
        {/* ---------------- Qidiruv va saralash ---------------- */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-fg-muted"
            />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => update({ query: e.target.value })}
              placeholder={
                filters.searchBy === "all"
                  ? "Nomi, muallifi yoki ISBN bo‘yicha qidiring…"
                  : `${SEARCH_FIELD_LABELS[filters.searchBy]} bo‘yicha qidiring…`
              }
              aria-label="Katalogdan qidirish"
              enterKeyHint="search"
              className="h-12 w-full rounded-xl border border-line bg-surface pr-32 pl-11 text-base text-fg placeholder:text-fg-muted/80 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10"
            />
            <select
              value={filters.searchBy}
              onChange={(e) => update({ searchBy: e.target.value as SearchField })}
              aria-label="Qidiruv maydoni"
              className="absolute top-1/2 right-2 h-8 max-w-28 -translate-y-1/2 cursor-pointer rounded-lg border-0 bg-surface-2 px-2 text-xs font-semibold text-fg outline-none"
            >
              {(Object.keys(SEARCH_FIELD_LABELS) as SearchField[]).map((f) => (
                <option key={f} value={f}>
                  {SEARCH_FIELD_LABELS[f]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-fg lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filtrlar
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-700 px-1.5 text-[11px] text-white dark:bg-brand-500">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <label className="relative flex-1 sm:flex-none">
              <span className="sr-only">Saralash</span>
              <ArrowDownWideNarrow
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-fg-muted"
              />
              <select
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value as SortOption })}
                className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-line bg-surface pr-4 pl-10 text-sm font-semibold text-fg outline-none focus:border-brand-400 sm:w-56"
              >
                {(Object.keys(SORT_LABELS) as SortOption[]).map((s) => (
                  <option key={s} value={s}>
                    {SORT_LABELS[s]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* ---------------- Natijalar sarlavhasi va chiplar ---------------- */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm text-fg-muted" aria-live="polite">
            <span className="font-semibold text-fg tabular-nums">{results.length}</span> ta kitob
            topildi
          </p>
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1 rounded-full bg-brand-50 py-1 pr-2 pl-3 text-xs font-semibold text-brand-800 transition hover:bg-brand-100 dark:bg-brand-900/60 dark:text-brand-100 dark:hover:bg-brand-900"
              aria-label={`${chip.label} filtrini olib tashlash`}
            >
              {chip.label}
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          ))}
          {(activeFilterCount > 0 || filters.query) && (
            <button
              type="button"
              onClick={reset}
              className="text-xs font-semibold text-fg-muted underline-offset-2 hover:text-fg hover:underline"
            >
              Barchasini tozalash
            </button>
          )}
        </div>

        {/* ---------------- Natijalar ---------------- */}
        {results.length > 0 ? (
          <div
            className={cn(
              "mt-6 grid grid-cols-2 gap-x-4 gap-y-8 transition-opacity sm:grid-cols-3 xl:grid-cols-4",
              isStale && "opacity-60",
            )}
          >
            {results.map((book) => (
              <BookCard key={book.id} book={book} categoryName={categoryNames[book.categorySlug]} />
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-2 text-fg-muted">
              <SearchX className="h-7 w-7" aria-hidden />
            </span>
            <h2 className="mt-4 font-serif text-xl font-semibold text-fg">Hech narsa topilmadi</h2>
            <p className="mt-2 max-w-sm text-sm text-fg-muted">
              So‘rovni qisqartirib ko‘ring yoki ba’zi filtrlarni olib tashlang.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex h-10 items-center rounded-xl bg-brand-700 px-5 text-sm font-semibold text-white hover:bg-brand-800 dark:bg-brand-500"
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </div>

      {/* ---------------- Mobil drawer ---------------- */}
      <div
        className={cn("fixed inset-0 z-50 overflow-hidden lg:hidden", drawerOpen ? "" : "pointer-events-none")}
        inert={!drawerOpen}
      >
        <div
          onClick={closeDrawer}
          className={cn(
            "absolute inset-0 bg-brand-950/50 backdrop-blur-sm transition-opacity duration-300",
            drawerOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filtrlar"
          className={cn(
            "absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-3xl bg-surface shadow-2xl transition-transform duration-300 ease-out sm:inset-y-0 sm:right-auto sm:left-0 sm:max-h-none sm:w-96 sm:rounded-none",
            drawerOpen ? "translate-y-0 sm:translate-x-0" : "translate-y-full sm:translate-x-[-100%] sm:translate-y-0",
          )}
        >
          <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-line sm:hidden" aria-hidden />
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 className="font-serif text-lg font-semibold">Filtrlar</h2>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Filtrlarni yopish"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
            <FilterPanel
              idPrefix="mobile"
              filters={filters}
              categories={categories}
              totalBooks={books.length}
              onChange={update}
            />
          </div>
          <div className="flex gap-3 border-t border-line px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => update({ category: "", languages: [], formats: [], yearRange: "all" })}
              className="h-12 flex-1 rounded-xl border border-line text-sm font-semibold text-fg"
            >
              Tozalash
            </button>
            <button
              type="button"
              onClick={closeDrawer}
              className="h-12 flex-[2] rounded-xl bg-brand-700 text-sm font-semibold text-white dark:bg-brand-500"
            >
              {results.length} ta natijani ko‘rish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
