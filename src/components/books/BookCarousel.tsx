"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Book } from "@/types/book";
import { BookCard } from "./BookCard";

/** Gorizontal karusel: mobilda barmoq bilan suriladi (scroll-snap), desktopda strelkalar. */
export function BookCarousel({
  books,
  categoryNames,
  label,
}: {
  books: Book[];
  categoryNames: Record<string, string>;
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="absolute -top-14 right-0 hidden gap-2 md:flex">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Oldingi kitoblar"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg transition hover:border-brand-300 hover:text-brand-700 dark:hover:text-brand-200"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Keyingi kitoblar"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg transition hover:border-brand-300 hover:text-brand-700 dark:hover:text-brand-200"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label={label}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            categoryName={categoryNames[book.categorySlug]}
            className="w-[44%] shrink-0 snap-start sm:w-[30%] md:w-[23%] lg:w-[calc((100%-5*1rem)/6)]"
          />
        ))}
      </div>
    </div>
  );
}
