import {
  ArrowRight,
  BookMarked,
  BookOpenText,
  Expand,
  Layers,
  ListTree,
  Type,
  Users,
  SunMoon,
  PenLine,
} from "lucide-react";
import Link from "next/link";
import { BookCard } from "@/components/books/BookCard";
import { BookCarousel } from "@/components/books/BookCarousel";
import { BookCover } from "@/components/books/BookCover";
import { HeroSearch } from "@/components/home/HeroSearch";
import { SectionHeader } from "@/components/home/SectionHeader";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { formatNumber } from "@/lib/utils";
import {
  getCategories,
  getLibraryStats,
  getNewBooks,
  getPopularBooks,
  getReadableBooks,
} from "@/services/bookService";

export default async function HomePage() {
  const [stats, categories, popular, latest, readable] = await Promise.all([
    getLibraryStats(),
    getCategories(),
    getPopularBooks(10),
    getNewBooks(6),
    getReadableBooks(),
  ]);

  const categoryNames = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
  const heroCovers = popular.slice(0, 3);
  const featured = readable[0];

  const statItems = [
    { label: "Kitoblar", value: stats.totalBooks, icon: BookMarked },
    { label: "Yo‘nalishlar", value: stats.categories, icon: Layers },
    { label: "Mualliflar", value: stats.authors, icon: PenLine },
    { label: "Talabalar", value: stats.students, icon: Users },
  ];

  return (
    <>
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="bg-ruled absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-brand-600/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-gold-500/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:pt-20 lg:pb-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Profi University elektron kutubxonasi
            </p>
            <h1 className="mt-5 font-serif text-[34px] leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[56px]">
              Bilim manbalari — <span className="text-gold-300 italic">bir qidiruv</span> narida
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100/85 sm:text-lg">
              Darsliklar, ilmiy adabiyotlar va badiiy asarlarni toping hamda yuklab olmasdan
              saytning o‘zida o‘qing — istalgan qurilmada, istalgan vaqtda.
            </p>

            <div className="mt-8 max-w-2xl">
              <HeroSearch />
            </div>
          </div>

          {/* Muqovalar kompozitsiyasi */}
          <div className="relative mx-auto hidden h-[420px] w-full max-w-md lg:block" aria-hidden>
            {heroCovers[1] && (
              <div className="absolute top-10 left-0 w-44 -rotate-[9deg]">
                <BookCover book={heroCovers[1]} size="md" />
              </div>
            )}
            {heroCovers[2] && (
              <div className="absolute top-12 right-0 w-44 rotate-[8deg]">
                <BookCover book={heroCovers[2]} size="md" />
              </div>
            )}
            {heroCovers[0] && (
              <div className="absolute top-0 left-1/2 w-52 -translate-x-1/2 drop-shadow-2xl">
                <BookCover book={heroCovers[0]} size="md" priority />
              </div>
            )}
          </div>
        </div>

        {/* Statistika */}
        <div className="relative mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {statItems.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur sm:gap-4 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-300 sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                </span>
                <div className="min-w-0">
                  <dd className="font-serif text-2xl leading-none font-semibold sm:text-3xl">
                    {formatNumber(value)}
                  </dd>
                  <dt className="mt-1 text-xs text-brand-100/75 sm:text-sm">{label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:space-y-20 sm:px-6 sm:py-20 lg:px-8">
        {/* ------------------------- OMMABOP ------------------------- */}
        <section aria-labelledby="popular-title">
          <SectionHeader
            id="popular-title"
            eyebrow="Talabalar tanlovi"
            title="Ommabop kitoblar"
            href="/books?sort=popular"
            reserveArrows
          />
          <BookCarousel books={popular} categoryNames={categoryNames} label="Ommabop kitoblar" />
        </section>

        {/* ------------------------- KATEGORIYALAR ------------------------- */}
        <section aria-labelledby="categories-title">
          <SectionHeader
            id="categories-title"
            eyebrow="Fanlar va yo‘nalishlar"
            title="Kategoriyalar"
            description="O‘zingizga kerakli yo‘nalishni tanlang va shu sohadagi barcha adabiyotlarni ko‘ring."
          />
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/books?category=${c.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5 sm:p-5 dark:hover:border-brand-600"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white dark:bg-brand-900/70 dark:text-brand-200 dark:group-hover:bg-brand-500">
                    <CategoryIcon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="mt-4 font-semibold text-fg">{c.name}</span>
                  <span className="mt-1 hidden text-sm leading-snug text-fg-muted sm:line-clamp-2">
                    {c.description}
                  </span>
                  <span className="mt-auto flex items-center justify-between pt-4 text-xs font-medium text-fg-muted">
                    {c.bookCount} ta kitob
                    <ArrowRight
                      className="h-4 w-4 text-brand-600 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 dark:text-brand-300"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------- YANGI ------------------------- */}
        <section aria-labelledby="new-title">
          <SectionHeader
            id="new-title"
            eyebrow="Fondga yangi qo‘shildi"
            title="Yangi kitoblar"
            href="/books?sort=new"
          />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {latest.map((book) => (
              <BookCard key={book.id} book={book} categoryName={categoryNames[book.categorySlug]} />
            ))}
          </div>
        </section>

        {/* ------------------------- READER CTA ------------------------- */}
        {featured && (
          <section
            aria-labelledby="reader-title"
            className="overflow-hidden rounded-3xl border border-line bg-surface"
          >
            <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase dark:text-gold-400">
                  Web Reader
                </p>
                <h2
                  id="reader-title"
                  className="mt-2 font-serif text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
                >
                  Yuklab olmasdan — saytning o‘zida o‘qing
                </h2>
                <p className="mt-3 text-fg-muted">
                  Qulay o‘qish rejimi telefonda ham, kompyuterda ham bir xil ishlaydi. Qayerda
                  to‘xtaganingiz eslab qolinadi.
                </p>
                <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                  {[
                    { icon: Type, text: "Shrift o‘lchamini sozlash" },
                    { icon: SunMoon, text: "Oq, sepia va tungi rejim" },
                    { icon: ListTree, text: "Mundarija bo‘yicha o‘tish" },
                    { icon: Expand, text: "To‘liq ekran rejimi" },
                  ].map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 text-fg">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/70 dark:text-brand-200">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {readable.map((b, i) => (
                    <Link
                      key={b.slug}
                      href={`/read/${b.slug}`}
                      className={
                        i === 0
                          ? "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 text-sm font-semibold text-white transition hover:bg-brand-800 dark:bg-brand-500 dark:hover:bg-brand-400"
                          : "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line px-5 text-sm font-semibold text-fg transition hover:border-brand-300"
                      }
                    >
                      <BookOpenText className="h-4 w-4" aria-hidden />
                      {b.title}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Reader ko'rinishi namunasi */}
              <div aria-hidden className="relative mx-auto w-full max-w-md">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-brand-100 dark:bg-brand-900/60" />
                <div className="relative rounded-2xl border border-[#e6dcc3] bg-[#f6efdd] p-6 text-[#4a3a28] shadow-xl sm:p-8">
                  <div className="flex items-center justify-between text-[11px] tracking-wide text-[#8a755a] uppercase">
                    <span>{featured.title}</span>
                    <span>Sepia rejimi</span>
                  </div>
                  <p className="mt-6 font-serif text-xl font-semibold">1-bob. Dasturlash nima?</p>
                  <p className="mt-4 font-serif text-[15px] leading-7">
                    Kompyuter juda tez, lekin o‘z-o‘zidan hech narsa qila olmaydigan qurilma. U
                    faqat aniq va bir ma’noli buyruqlarni bajaradi. Dastur — ana shunday
                    buyruqlarning tartiblangan to‘plami…
                  </p>
                  <div className="mt-6 h-1 overflow-hidden rounded-full bg-[#e6dcc3]">
                    <div className="h-full w-1/6 rounded-full bg-[#a7834b]" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
