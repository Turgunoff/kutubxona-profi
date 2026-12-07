"use client";

import { ChevronDown, LibraryBig, Menu, Search, X } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { useBodyScrollLock, useEscape } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { CategoryWithCount } from "@/types/book";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/books", label: "Katalog" },
];

function SearchField({ autoFocus, className }: { autoFocus?: boolean; className?: string }) {
  return (
    <Form action="/books" role="search" className={cn("relative", className)}>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-fg-muted"
      />
      <input
        type="search"
        name="q"
        autoFocus={autoFocus}
        placeholder="Kitob, muallif yoki ISBN…"
        aria-label="Kitob qidirish"
        enterKeyHint="search"
        className="h-10 w-full rounded-xl border border-line bg-surface-2/70 pr-3 pl-10 text-sm text-fg placeholder:text-fg-muted/80 transition outline-none focus:border-brand-400 focus:bg-surface focus:ring-4 focus:ring-brand-500/10"
      />
    </Form>
  );
}

export function Navbar({ categories }: { categories: CategoryWithCount[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setCatOpen(false);
    setSearchOpen(false);
  }, []);

  useBodyScrollLock(menuOpen);
  useEscape(menuOpen || catOpen || searchOpen, closeAll);

  // Kategoriyalar menyusidan tashqarida bosilganda yopish
  useEffect(() => {
    if (!catOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!catRef.current?.contains(e.target as Node)) setCatOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [catOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <Logo />

        {/* Desktop navigatsiya */}
        <nav aria-label="Asosiy menyu" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                isActive(link.href)
                  ? "bg-brand-50 text-brand-800 dark:bg-brand-900/60 dark:text-brand-100"
                  : "text-fg-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              {link.label}
            </Link>
          ))}

          <div ref={catRef} className="relative">
            <button
              type="button"
              aria-expanded={catOpen}
              aria-haspopup="true"
              onClick={() => setCatOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition",
                catOpen ? "bg-surface-2 text-fg" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              Kategoriyalar
              <ChevronDown className={cn("h-4 w-4 transition", catOpen && "rotate-180")} />
            </button>

            {catOpen && (
              <div className="absolute top-full left-0 mt-2 w-[540px] rounded-2xl border border-line bg-surface p-3 shadow-2xl shadow-brand-950/10">
                <div className="grid grid-cols-2 gap-1">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/books?category=${c.slug}`}
                      onClick={() => setCatOpen(false)}
                      className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-surface-2"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white dark:bg-brand-900/70 dark:text-brand-200">
                        <CategoryIcon name={c.icon} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-fg">{c.name}</span>
                        <span className="block text-xs text-fg-muted">{c.bookCount} ta kitob</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/books"
                  onClick={() => setCatOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-surface-2 px-3 py-2.5 text-sm font-medium text-fg transition hover:bg-brand-50 dark:hover:bg-brand-900/50"
                >
                  <LibraryBig className="h-4 w-4" /> Butun katalogni ko‘rish
                </Link>
              </div>
            )}
          </div>
        </nav>

        <SearchField className="ml-auto hidden w-full max-w-sm md:block" />

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Qidiruv"
            aria-expanded={searchOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-fg-muted md:hidden"
          >
            {searchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menyuni ochish"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-fg lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobil qidiruv qatori */}
      {searchOpen && (
        <div className="border-t border-line px-4 py-3 md:hidden" onSubmit={() => setSearchOpen(false)}>
          <SearchField autoFocus />
        </div>
      )}

    </header>

      {/* Mobil menyu (drawer) — header'dan TASHQARIDA: backdrop-blur fixed elementlar uchun containing block yaratadi */}
      <div
        className={cn(
          "fixed inset-0 z-50 overflow-hidden lg:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        inert={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 bg-brand-950/50 backdrop-blur-sm transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menyu"
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-surface shadow-2xl transition-transform duration-300 ease-out",
            menuOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-4">
            <span className="font-serif text-lg font-semibold">Menyu</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Menyuni yopish"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div onSubmit={() => setMenuOpen(false)}>
              <SearchField />
            </div>

            <nav aria-label="Mobil menyu" className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block rounded-xl px-3 py-3 text-base font-medium",
                    isActive(link.href)
                      ? "bg-brand-50 text-brand-800 dark:bg-brand-900/60 dark:text-brand-100"
                      : "text-fg hover:bg-surface-2",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <p className="mt-6 mb-2 px-3 text-xs font-semibold tracking-wider text-fg-muted uppercase">
              Kategoriyalar
            </p>
            <div className="space-y-1">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/books?category=${c.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fg hover:bg-surface-2"
                >
                  <CategoryIcon name={c.icon} className="h-[18px] w-[18px] text-brand-600 dark:text-brand-300" />
                  <span className="flex-1">{c.name}</span>
                  <span className="text-xs text-fg-muted">{c.bookCount}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
