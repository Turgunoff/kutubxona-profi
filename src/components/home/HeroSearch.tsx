import { Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { SEARCH_FIELD_LABELS } from "@/lib/utils";
import type { SearchField } from "@/types/book";

const FIELDS: SearchField[] = ["all", "title", "author", "isbn"];

const SUGGESTIONS = ["Python", "Iqtisodiyot", "Abdulla Qodiriy", "Anatomiya", "Academic Writing"];

/**
 * Tezkor qidiruv paneli. `next/form` — JavaScript yuklanmasdan ham ishlaydi,
 * yuklangach esa /books sahifasiga client-side navigatsiya qiladi.
 */
export function HeroSearch() {
  return (
    <div>
      <Form
        action="/books"
        role="search"
        className="rounded-2xl bg-white/95 p-2 shadow-2xl shadow-brand-950/40 ring-1 ring-white/20 dark:bg-brand-950/80 dark:ring-white/10"
      >
        <fieldset className="flex flex-wrap gap-1 px-1 pt-1 pb-2">
          <legend className="sr-only">Qidiruv maydoni</legend>
          {FIELDS.map((field) => (
            <label key={field} className="cursor-pointer">
              <input
                type="radio"
                name="by"
                value={field}
                defaultChecked={field === "all"}
                className="peer sr-only"
              />
              <span className="inline-block rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 transition peer-checked:bg-brand-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-400 hover:text-brand-800 sm:text-sm dark:text-brand-200/70 dark:peer-checked:bg-brand-500 dark:hover:text-white">
                {SEARCH_FIELD_LABELS[field]}
              </span>
            </label>
          ))}
        </fieldset>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              name="q"
              required
              placeholder="Kitob nomi, muallif yoki ISBN…"
              aria-label="Qidiruv so‘rovi"
              enterKeyHint="search"
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-12 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/15 sm:h-14 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-brand-200/50 dark:focus:bg-white/10"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 font-semibold text-white transition hover:bg-brand-800 sm:h-14 sm:px-7 dark:bg-brand-500 dark:hover:bg-brand-400"
          >
            <Search className="h-5 w-5 sm:hidden" aria-hidden />
            <span className="sr-only sm:not-sr-only">Qidirish</span>
          </button>
        </div>
      </Form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-brand-100/70">Ko‘p qidiriladi:</span>
        {SUGGESTIONS.map((s) => (
          <Link
            key={s}
            href={`/books?q=${encodeURIComponent(s)}`}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-brand-50 transition hover:border-white/40 hover:bg-white/10"
          >
            {s}
          </Link>
        ))}
      </div>
    </div>
  );
}
