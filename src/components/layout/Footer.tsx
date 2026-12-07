import Link from "next/link";
import type { CategoryWithCount } from "@/types/book";
import { Logo } from "./Logo";

export function Footer({ categories }: { categories: CategoryWithCount[] }) {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">
            Profi University elektron kutubxonasi — darsliklar, o‘quv qo‘llanmalar va badiiy
            adabiyotni bir joyda qidiring va saytning o‘zida o‘qing.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-fg">Yo‘nalishlar</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/books?category=${c.slug}`}
                  className="text-fg-muted transition hover:text-brand-700 dark:hover:text-brand-200"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-fg">Kutubxona</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/books" className="text-fg-muted transition hover:text-brand-700 dark:hover:text-brand-200">
                Katalog
              </Link>
            </li>
            <li>
              <Link
                href="/books?sort=popular"
                className="text-fg-muted transition hover:text-brand-700 dark:hover:text-brand-200"
              >
                Ommabop kitoblar
              </Link>
            </li>
            <li>
              <Link href="/books?sort=new" className="text-fg-muted transition hover:text-brand-700 dark:hover:text-brand-200">
                Yangi qo‘shilganlar
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Profi University. Barcha huquqlar himoyalangan.</p>
          <p>kutubxona.profiuniversity.uz</p>
        </div>
      </div>
    </footer>
  );
}
