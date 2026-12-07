import { BookOpen, ChevronRight, Download, Eye, FileText, Star } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookCard } from "@/components/books/BookCard";
import { BookCover } from "@/components/books/BookCover";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { LANGUAGE_LABELS, formatDate, formatNumber } from "@/lib/utils";
import {
  getAllBookSlugs,
  getBookBySlug,
  getCategories,
  getCategoryBySlug,
  getRelatedBooks,
} from "@/services/bookService";

export async function generateStaticParams() {
  const slugs = await getAllBookSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/books/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return { title: "Kitob topilmadi" };
  return {
    title: `${book.title} — ${book.author}`,
    description: book.annotation.slice(0, 160),
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: { type: "book", title: book.title, description: book.annotation.slice(0, 160) },
  };
}

/**
 * `params` (URL ma'lumoti) faqat Suspense ichida o'qiladi — shunda sahifa qobig'i
 * barcha kitob havolalari uchun umumiy prefetch bo'ladi (Next.js instant navigation).
 */
export default function BookPage({ params }: PageProps<"/books/[slug]">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <Suspense fallback={<BookDetailsSkeleton />}>
        <BookDetails params={params} />
      </Suspense>
    </div>
  );
}

function BookDetailsSkeleton() {
  return (
    <div aria-hidden>
      <div className="mb-6 h-4 w-64 animate-pulse rounded bg-surface-2 sm:mb-10" />
      <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr] lg:gap-14">
        <div className="mx-auto aspect-[2/3] w-48 animate-pulse rounded-xl bg-surface-2 sm:w-56 md:mx-0 md:w-full" />
        <div>
          <div className="h-6 w-32 animate-pulse rounded-full bg-surface-2" />
          <div className="mt-4 h-12 w-3/4 animate-pulse rounded-lg bg-surface-2" />
          <div className="mt-4 h-5 w-48 animate-pulse rounded bg-surface-2" />
          <div className="mt-8 flex gap-3">
            <div className="h-12 w-44 animate-pulse rounded-xl bg-surface-2" />
            <div className="h-12 w-40 animate-pulse rounded-xl bg-surface-2" />
          </div>
          <div className="mt-10 space-y-3">
            <div className="h-4 w-full animate-pulse rounded bg-surface-2" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-surface-2" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-surface-2" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function BookDetails({ params }: { params: PageProps<"/books/[slug]">["params"] }) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();

  const [category, related, categories] = await Promise.all([
    getCategoryBySlug(book.categorySlug),
    getRelatedBooks(book.slug, 4),
    getCategories(),
  ]);
  const categoryNames = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

  const details = [
    { label: "Muallif", value: book.author },
    { label: "Nashriyot", value: book.publisher },
    { label: "Nashr yili", value: String(book.year) },
    { label: "Til", value: LANGUAGE_LABELS[book.language] },
    { label: "Sahifalar soni", value: `${book.pages} bet` },
    { label: "Kategoriya", value: category?.name ?? "—" },
    { label: "ISBN", value: book.isbn },
    { label: "Formatlar", value: book.formats.join(", ") },
    { label: "Qo‘shilgan sana", value: formatDate(book.addedAt) },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: book.author },
    isbn: book.isbn,
    numberOfPages: book.pages,
    inLanguage: book.language,
    datePublished: String(book.year),
    publisher: { "@type": "Organization", name: book.publisher },
    description: book.annotation,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Navigatsiya yo‘li" className="mb-6 sm:mb-10">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-fg-muted">
          <li>
            <Link href="/" className="hover:text-fg">
              Bosh sahifa
            </Link>
          </li>
          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
          <li>
            <Link href="/books" className="hover:text-fg">
              Katalog
            </Link>
          </li>
          {category && (
            <>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
              <li>
                <Link href={`/books?category=${category.slug}`} className="hover:text-fg">
                  {category.name}
                </Link>
              </li>
            </>
          )}
          <ChevronRight className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden />
          <li className="hidden max-w-[24ch] truncate text-fg sm:block" aria-current="page">
            {book.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr] lg:gap-14">
        {/* Muqova */}
        <div className="mx-auto w-48 sm:w-56 md:mx-0 md:w-full">
          <div className="md:sticky md:top-24">
            <BookCover book={book} size="lg" priority />
            <div className="mt-4 flex items-center justify-center gap-5 text-sm text-fg-muted md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden />
                <span className="font-semibold text-fg">{book.rating.toFixed(1)}</span>
                <span className="sr-only">reyting</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden />
                {formatNumber(book.views)} marta ko‘rilgan
              </span>
            </div>
          </div>
        </div>

        {/* Ma'lumot */}
        <div className="min-w-0">
          {category && (
            <Link
              href={`/books?category=${category.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 transition hover:bg-brand-100 dark:bg-brand-900/60 dark:text-brand-100"
            >
              <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
              {category.name}
            </Link>
          )}

          <h1 className="mt-4 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-fg sm:text-4xl lg:text-5xl">
            {book.title}
          </h1>
          {book.subtitle && <p className="mt-2 text-lg text-fg-muted sm:text-xl">{book.subtitle}</p>}
          <p className="mt-3 text-base text-fg">
            <span className="text-fg-muted">Muallif:</span>{" "}
            <Link
              href={`/books?q=${encodeURIComponent(book.author)}&by=author`}
              className="font-semibold text-brand-700 hover:underline dark:text-brand-300"
            >
              {book.author}
            </Link>
          </p>

          {/* CTA */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/read/${book.slug}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-700 px-7 text-base font-semibold text-white shadow-lg shadow-brand-700/25 transition hover:bg-brand-800 dark:bg-brand-500 dark:shadow-none dark:hover:bg-brand-400"
            >
              <BookOpen className="h-5 w-5" aria-hidden />
              Saytda o‘qish
            </Link>
            {book.hasFullText ? (
              <a
                href={`/api/books/${book.slug}/download`}
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 text-base font-semibold text-fg transition hover:border-brand-300 hover:text-brand-700 dark:hover:border-brand-600 dark:hover:text-brand-200"
              >
                <Download className="h-5 w-5" aria-hidden />
                Yuklab olish
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex h-12 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-dashed border-line px-6 text-base font-semibold text-fg-muted"
              >
                <Download className="h-5 w-5" aria-hidden />
                Fayl tez orada
              </span>
            )}
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs text-fg-muted">
            <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            {book.hasFullText
              ? "To‘liq matn onlayn o‘qish uchun mavjud. Demo rejimida yuklab olish matn (.txt) faylini beradi."
              : "To‘liq matn hali raqamlashtirilmagan — onlayn o‘qishda annotatsiya ko‘rsatiladi."}
          </p>

          {/* Annotatsiya */}
          <section className="mt-10" aria-labelledby="annotation-title">
            <h2 id="annotation-title" className="font-serif text-xl font-semibold text-fg">
              Annotatsiya
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-fg/90">{book.annotation}</p>
            {book.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {book.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/books?q=${encodeURIComponent(tag)}`}
                      className="inline-block rounded-lg border border-line px-2.5 py-1 text-xs font-medium text-fg-muted transition hover:border-brand-300 hover:text-fg"
                    >
                      #{tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Bibliografik ma'lumot */}
          <section className="mt-10" aria-labelledby="details-title">
            <h2 id="details-title" className="font-serif text-xl font-semibold text-fg">
              Bibliografik ma’lumot
            </h2>
            <dl className="mt-4 grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-2">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 last:border-b-0 sm:border-r sm:even:border-r-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0 sm:odd:last:col-span-2 sm:odd:last:border-r-0"
                >
                  <dt className="text-sm text-fg-muted">{d.label}</dt>
                  <dd className="text-right text-sm font-semibold text-fg">{d.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {/* O'xshash kitoblar */}
      {related.length > 0 && (
        <section className="mt-16 sm:mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="font-serif text-2xl font-semibold tracking-tight text-fg">
            Shu yo‘nalishdagi kitoblar
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
            {related.map((b) => (
              <BookCard key={b.id} book={b} categoryName={categoryNames[b.categorySlug]} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
