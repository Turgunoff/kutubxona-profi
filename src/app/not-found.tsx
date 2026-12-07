import { BookX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-fg-muted">
        <BookX className="h-8 w-8" aria-hidden />
      </span>
      <p className="mt-6 text-sm font-semibold tracking-widest text-gold-600 uppercase dark:text-gold-400">
        404
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-fg">Sahifa topilmadi</h1>
      <p className="mt-3 max-w-md text-fg-muted">
        Siz qidirgan sahifa yoki kitob mavjud emas, yoki boshqa manzilga ko‘chirilgan.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/books"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-700 px-6 text-sm font-semibold text-white hover:bg-brand-800 dark:bg-brand-500"
        >
          Katalogga o‘tish
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-xl border border-line px-6 text-sm font-semibold text-fg hover:border-brand-300"
        >
          Bosh sahifa
        </Link>
      </div>
    </main>
  );
}
