import { BookOpen, Info } from "lucide-react";
import Link from "next/link";
import { LANGUAGE_LABELS, cn } from "@/lib/utils";
import type { Book } from "@/types/book";
import { BookCover } from "./BookCover";

export function BookCard({
  book,
  categoryName,
  className,
}: {
  book: Book;
  categoryName?: string;
  className?: string;
}) {
  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        href={`/books/${book.slug}`}
        className="relative block rounded-xl transition-transform duration-300 group-hover:-translate-y-1"
        tabIndex={-1}
        aria-hidden
      >
        <BookCover book={book} size="sm" />
        {book.hasFullText && (
          <span className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-brand-800 shadow-sm backdrop-blur">
            To‘liq matn
          </span>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        {categoryName && (
          <p className="truncate text-[11px] font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-300">
            {categoryName}
          </p>
        )}
        <h3 className="mt-1 line-clamp-2 font-serif text-[15px] leading-snug font-semibold text-fg sm:text-base">
          <Link
            href={`/books/${book.slug}`}
            className="rounded transition hover:text-brand-700 dark:hover:text-brand-200"
          >
            {book.title}
          </Link>
        </h3>
        <p className="mt-1 truncate text-sm text-fg-muted">{book.author}</p>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-xs text-fg-muted">
          <span>{book.year}</span>
          <span aria-hidden>·</span>
          <span>{book.pages} bet</span>
          <span aria-hidden className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{LANGUAGE_LABELS[book.language]}</span>
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
          <Link
            href={`/books/${book.slug}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2 text-xs font-semibold text-fg transition hover:border-brand-300 hover:text-brand-700 sm:text-sm dark:hover:border-brand-600 dark:hover:text-brand-200"
          >
            <Info className="hidden h-4 w-4 sm:block" aria-hidden />
            Batafsil
          </Link>
          <Link
            href={`/read/${book.slug}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-2 text-xs font-semibold text-white transition hover:bg-brand-800 sm:text-sm dark:bg-brand-500 dark:hover:bg-brand-400"
          >
            <BookOpen className="hidden h-4 w-4 sm:block" aria-hidden />
            O‘qish
          </Link>
        </div>
      </div>
    </article>
  );
}
