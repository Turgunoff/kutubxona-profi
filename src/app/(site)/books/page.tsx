import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog/Catalog";
import { getBooks, getCategories } from "@/services/bookService";

export const metadata: Metadata = {
  title: "Katalog",
  description:
    "Profi University elektron kutubxonasi katalogi: kategoriya, til, nashr yili va format bo‘yicha filtrlang, nomi, muallifi yoki ISBN bo‘yicha qidiring.",
};

function CatalogSkeleton() {
  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-10" aria-hidden>
      <div className="hidden h-[620px] animate-pulse rounded-2xl bg-surface-2 lg:block" />
      <div>
        <div className="h-12 animate-pulse rounded-xl bg-surface-2" />
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i}>
              <div className="aspect-[2/3] animate-pulse rounded-xl bg-surface-2" />
              <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface-2" />
              <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-surface-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function BooksPage() {
  const [books, categories] = await Promise.all([getBooks(), getCategories()]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase dark:text-gold-400">
          Elektron fond
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          Kitoblar katalogi
        </h1>
        <p className="mt-2 max-w-2xl text-fg-muted">
          Kerakli adabiyotni toping: natijalar yozishingiz bilan darhol yangilanadi.
        </p>
      </header>

      {/* useSearchParams ishlatilgani uchun Suspense — sahifa qobig'i statik qoladi */}
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog books={books} categories={categories} />
      </Suspense>
    </div>
  );
}
