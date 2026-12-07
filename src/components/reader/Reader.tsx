"use client";

import {
  ArrowLeft,
  BookCheck,
  ChevronLeft,
  ChevronRight,
  Info,
  ListTree,
  Maximize,
  Minimize,
  Minus,
  Plus,
  Type,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Link from "next/link";
import {
  type FormEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useEscape, usePersistentState, useTheme } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { Book, ContentBlock, PaginatedBook } from "@/types/book";
import {
  DEFAULT_SETTINGS,
  FONT_MAX,
  FONT_MIN,
  FONT_STEP,
  MODE_LABELS,
  MODE_THEMES,
  type ReaderSettings,
  type ReadingMode,
} from "./readerThemes";

type ReaderBook = Pick<Book, "slug" | "title" | "author" | "language">;

const MODES: ReadingMode[] = ["light", "sepia", "dark"];

/* ------------------------------------------------------------------ */

function Block({ block, codeBg }: { block: ContentBlock; codeBg: string }) {
  switch (block.type) {
    case "heading":
      return <h3 className="mt-[1.8em] mb-[0.6em] text-[1.2em] leading-snug font-semibold">{block.text}</h3>;
    case "quote":
      return (
        <blockquote className="my-[1.4em] border-l-[3px] border-current/30 pl-[1em] italic opacity-90">
          <p>«{block.text}»</p>
          {block.cite && <footer className="mt-[0.4em] text-[0.8em] not-italic opacity-70">— {block.cite}</footer>}
        </blockquote>
      );
    case "list":
      return (
        <ul className="my-[1em] list-disc space-y-[0.4em] pl-[1.4em] marker:opacity-50">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre
          className={cn(
            "my-[1.2em] overflow-x-auto rounded-lg px-[1em] py-[0.8em] font-mono text-[0.78em] leading-relaxed",
            codeBg,
          )}
        >
          <code>{block.text}</code>
        </pre>
      );
    default:
      return <p className="mb-[1em]">{block.text}</p>;
  }
}

/* ------------------------------------------------------------------ */

type FullscreenDoc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => void };

export function Reader({ book, data }: { book: ReaderBook; data: PaginatedBook }) {
  const total = data.pages.length;

  const [settings, setSettings] = usePersistentState<ReaderSettings>(
    "profi-reader:settings",
    DEFAULT_SETTINGS,
  );
  const [storedPage, setStoredPage] = usePersistentState<number>(`profi-reader:page:${book.slug}`, 1);
  const page = Math.min(Math.max(1, Math.floor(storedPage) || 1), total);
  const current = data.pages[page - 1];

  const [tocOpen, setTocOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [immersive, setImmersive] = useState(false);
  const [pageDraft, setPageDraft] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const { isDark: siteIsDark } = useTheme();
  const mode: ReadingMode =
    settings.mode === "auto" ? (siteIsDark ? "dark" : "light") : settings.mode;
  const theme = MODE_THEMES[mode];

  /* ---------- Navigatsiya ---------- */

  const goTo = useCallback(
    (n: number) => {
      if (!Number.isFinite(n)) return;
      setStoredPage(Math.min(Math.max(1, Math.round(n)), total));
    },
    [setStoredPage, total],
  );
  const next = useCallback(() => goTo(page + 1), [goTo, page]);
  const prev = useCallback(() => goTo(page - 1), [goTo, page]);

  // Sahifa almashganda matn boshiga qaytish
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [page]);

  // Klaviatura: ← → (input ichida yozilayotganda emas)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest("input, select, textarea")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") next();
      else if (e.key === "ArrowLeft" || e.key === "PageUp") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Mobil: chapga/o'ngga surish (swipe)
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || window.getSelection()?.toString()) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) next();
      else prev();
    }
  };

  const submitPage = (e?: FormEvent) => {
    e?.preventDefault();
    if (pageDraft !== null) goTo(parseInt(pageDraft, 10));
    setPageDraft(null);
  };

  /* ---------- Sozlamalar ---------- */

  const changeFont = useCallback(
    (delta: number) =>
      setSettings((s) => ({
        ...s,
        fontSize: Math.min(FONT_MAX, Math.max(FONT_MIN, s.fontSize + delta)),
      })),
    [setSettings],
  );

  const closeOverlays = useCallback(() => {
    setSettingsOpen(false);
    setTocOpen(false);
  }, []);
  useEscape(settingsOpen || tocOpen, closeOverlays);

  useEffect(() => {
    if (!settingsOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!settingsRef.current?.contains(e.target as Node)) setSettingsOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [settingsOpen]);

  /* ---------- To'liq ekran ---------- */

  useEffect(() => {
    const onChange = () => {
      const doc = document as FullscreenDoc;
      setIsFullscreen(Boolean(doc.fullscreenElement ?? doc.webkitFullscreenElement));
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    const doc = document as FullscreenDoc;
    const el = rootRef.current as FullscreenEl | null;
    if (immersive) {
      setImmersive(false);
      return;
    }
    try {
      if (doc.fullscreenElement ?? doc.webkitFullscreenElement) {
        if (doc.exitFullscreen) await doc.exitFullscreen();
        else doc.webkitExitFullscreen?.();
      } else if (el?.requestFullscreen && document.fullscreenEnabled) {
        await el.requestFullscreen();
      } else if (el?.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else {
        // iPhone Safari: Fullscreen API yo'q — panellarni yashiruvchi "immersiv" rejim
        setImmersive(true);
      }
    } catch {
      setImmersive(true);
    }
  };

  const fullscreenActive = isFullscreen || immersive;

  /* ---------- UI ---------- */

  const iconBtn = cn(
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition disabled:opacity-35 disabled:pointer-events-none",
    theme.hover,
  );

  const progress = (page / total) * 100;
  const isLast = page === total;
  const currentTocIndex = data.toc.findIndex((t) => t.chapterId === current.chapterId);

  return (
    <div
      ref={rootRef}
      className={cn("fixed inset-0 flex flex-col overflow-hidden transition-colors duration-300", theme.root, theme.selection)}
    >
      {/* ======================= Yuqori panel ======================= */}
      {!immersive && (
        <header
          className={cn(
            "relative z-30 flex min-h-14 shrink-0 items-center gap-1 border-b px-2 pt-[env(safe-area-inset-top)] backdrop-blur sm:gap-2 sm:px-4",
            theme.bar,
            theme.border,
          )}
        >
          <Link href={`/books/${book.slug}`} className={iconBtn} aria-label="Kitob sahifasiga qaytish">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            className={cn(iconBtn, tocOpen && theme.accentText)}
            aria-label="Mundarija"
            aria-expanded={tocOpen}
            title="Mundarija"
          >
            <ListTree className="h-5 w-5" />
          </button>

          <div className="mx-1 min-w-0 flex-1 text-center">
            <p className="truncate text-sm leading-tight font-semibold">{book.title}</p>
            <p className={cn("truncate text-xs leading-tight", theme.muted)}>{current.chapterTitle}</p>
          </div>

          <div className="hidden items-center sm:flex">
            <button
              type="button"
              onClick={() => changeFont(-FONT_STEP)}
              disabled={settings.fontSize <= FONT_MIN}
              className={iconBtn}
              aria-label="Matnni kichiklashtirish"
              title="Kichiklashtirish"
            >
              <ZoomOut className="h-5 w-5" />
            </button>
            <span className={cn("w-10 text-center text-xs tabular-nums", theme.muted)}>
              {Math.round((settings.fontSize / DEFAULT_SETTINGS.fontSize) * 100)}%
            </span>
            <button
              type="button"
              onClick={() => changeFont(FONT_STEP)}
              disabled={settings.fontSize >= FONT_MAX}
              className={iconBtn}
              aria-label="Matnni kattalashtirish"
              title="Kattalashtirish"
            >
              <ZoomIn className="h-5 w-5" />
            </button>
          </div>

          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              className={cn(iconBtn, settingsOpen && theme.accentText)}
              aria-label="O‘qish sozlamalari"
              aria-expanded={settingsOpen}
              title="Sozlamalar"
            >
              <Type className="h-5 w-5" />
            </button>

            {settingsOpen && (
              <div
                className={cn(
                  "absolute top-full right-0 mt-2 w-[min(18rem,calc(100vw-1rem))] rounded-2xl border p-4 shadow-2xl",
                  theme.panel,
                  theme.border,
                )}
                role="dialog"
                aria-label="O‘qish sozlamalari"
              >
                <p className={cn("text-xs font-semibold tracking-wider uppercase", theme.muted)}>
                  Shrift o‘lchami
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => changeFont(-FONT_STEP)}
                    disabled={settings.fontSize <= FONT_MIN}
                    className={cn(iconBtn, "border", theme.border)}
                    aria-label="Kichiklashtirish"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-serif text-lg tabular-nums">{settings.fontSize}px</span>
                  <button
                    type="button"
                    onClick={() => changeFont(FONT_STEP)}
                    disabled={settings.fontSize >= FONT_MAX}
                    className={cn(iconBtn, "border", theme.border)}
                    aria-label="Kattalashtirish"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <p className={cn("mt-5 text-xs font-semibold tracking-wider uppercase", theme.muted)}>Shrift</p>
                <div className={cn("mt-2 grid grid-cols-2 gap-1 rounded-xl border p-1", theme.border)}>
                  {(["serif", "sans"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setSettings((s) => ({ ...s, font: f }))}
                      aria-pressed={settings.font === f}
                      className={cn(
                        "h-9 rounded-lg text-sm transition",
                        f === "serif" ? "font-serif" : "font-sans",
                        settings.font === f ? theme.accentBg : theme.hover,
                      )}
                    >
                      {f === "serif" ? "Serif" : "Sans"}
                    </button>
                  ))}
                </div>

                <p className={cn("mt-5 text-xs font-semibold tracking-wider uppercase", theme.muted)}>
                  O‘qish rejimi
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {MODES.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSettings((s) => ({ ...s, mode: m }))}
                      aria-pressed={mode === m}
                      className="flex flex-col items-center gap-1.5 text-xs"
                    >
                      <span
                        className={cn(
                          "flex h-11 w-full items-center justify-center rounded-xl border-2 font-serif text-base",
                          MODE_THEMES[m].swatch,
                          MODE_THEMES[m].root,
                          mode === m && "ring-2 ring-brand-500 ring-offset-2 ring-offset-transparent",
                        )}
                      >
                        Aa
                      </span>
                      {MODE_LABELS[m]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className={iconBtn}
            aria-label={fullscreenActive ? "To‘liq ekrandan chiqish" : "To‘liq ekran"}
            title={fullscreenActive ? "To‘liq ekrandan chiqish" : "To‘liq ekran"}
          >
            {fullscreenActive ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
          </button>
        </header>
      )}

      {/* Progress chizig'i */}
      <div className={cn("h-[3px] shrink-0", theme.progressTrack)} aria-hidden>
        <div
          className={cn("h-full transition-[width] duration-300", mode === "sepia" ? "bg-[#a7834b]" : "bg-brand-500")}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="relative flex min-h-0 flex-1">
        {/* ======================= Mundarija ======================= */}
        {tocOpen && (
          <>
            <div
              className="absolute inset-0 z-10 bg-black/30 lg:hidden"
              onClick={() => setTocOpen(false)}
              aria-hidden
            />
            <aside
              className={cn(
                "absolute inset-y-0 left-0 z-20 flex w-80 max-w-[85%] flex-col border-r shadow-2xl lg:static lg:max-w-none lg:shadow-none",
                theme.panel,
                theme.border,
              )}
              aria-label="Mundarija"
            >
              <div className={cn("flex items-center justify-between border-b px-4 py-3", theme.border)}>
                <h2 className="font-serif text-lg font-semibold">Mundarija</h2>
                <button type="button" onClick={() => setTocOpen(false)} className={iconBtn} aria-label="Mundarijani yopish">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto overscroll-contain p-2">
                <ol>
                  {data.toc.map((item, i) => {
                    const active = i === currentTocIndex;
                    return (
                      <li key={item.chapterId}>
                        <button
                          type="button"
                          onClick={() => {
                            goTo(item.page);
                            if (window.matchMedia("(max-width: 1023px)").matches) setTocOpen(false);
                          }}
                          aria-current={active ? "true" : undefined}
                          className={cn(
                            "flex w-full items-baseline gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition",
                            active ? theme.accentBg : theme.hover,
                          )}
                        >
                          <span className="flex-1 leading-snug">{item.title}</span>
                          <span className={cn("shrink-0 text-xs tabular-nums", !active && theme.muted)}>
                            {item.page}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
              <p className={cn("border-t px-4 py-3 text-xs", theme.border, theme.muted)}>
                {book.author} · {total} sahifa
              </p>
            </aside>
          </>
        )}

        {/* ======================= Matn ======================= */}
        <main
          ref={scrollRef}
          className="min-w-0 flex-1 overflow-y-auto overscroll-contain"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <article
            lang={book.language}
            className={cn(
              "mx-auto max-w-[68ch] px-5 pt-8 pb-16 leading-[1.75] sm:px-8 sm:pt-12",
              settings.font === "serif" ? "font-serif" : "font-sans",
            )}
            style={{ fontSize: settings.fontSize }}
            aria-live="polite"
          >
            {data.isPreview && page === 1 && (
              <div
                className={cn(
                  "mb-8 flex gap-3 rounded-xl border p-4 font-sans text-[0.8em] leading-relaxed",
                  theme.border,
                  theme.codeBg,
                )}
              >
                <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                <p>
                  Bu kitobning to‘liq matni hali onlayn joylanmagan — quyida tanishuv sahifalari
                  ko‘rsatilmoqda.
                </p>
              </div>
            )}

            {current.isChapterStart ? (
              <header className="mb-[1.6em]">
                <p className={cn("font-sans text-[0.7em] font-semibold tracking-[0.18em] uppercase", theme.muted)}>
                  {book.author}
                </p>
                <h2 className="mt-[0.4em] text-[1.65em] leading-tight font-semibold">{current.chapterTitle}</h2>
                <div className="mt-[0.8em] h-[2px] w-12 rounded-full bg-current opacity-25" />
              </header>
            ) : null}

            {current.blocks.map((block, i) => (
              <Block key={`${page}-${i}`} block={block} codeBg={theme.codeBg} />
            ))}

            {isLast && (
              <div className={cn("mt-12 rounded-2xl border p-6 text-center font-sans", theme.border)}>
                <BookCheck className={cn("mx-auto h-8 w-8", theme.accentText)} aria-hidden />
                <p className="mt-3 text-[0.95em] font-semibold">
                  {data.isPreview ? "Tanishuv sahifalari tugadi" : "Kitob tugadi. Tabriklaymiz!"}
                </p>
                <div className="mt-4 flex flex-col justify-center gap-2 text-[0.8em] sm:flex-row">
                  <Link
                    href={`/books/${book.slug}`}
                    className={cn("rounded-xl px-4 py-2.5 font-semibold", theme.accentBg)}
                  >
                    Kitob sahifasiga qaytish
                  </Link>
                  <Link href="/books" className={cn("rounded-xl border px-4 py-2.5 font-semibold", theme.border, theme.hover)}>
                    Boshqa kitoblar
                  </Link>
                </div>
              </div>
            )}

            <p className={cn("mt-12 text-center font-sans text-xs tabular-nums", theme.muted)}>
              — {page} —
            </p>
          </article>
        </main>
      </div>

      {/* ======================= Pastki panel ======================= */}
      {!immersive ? (
        <footer
          className={cn(
            "z-10 flex shrink-0 items-center justify-between gap-2 border-t px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:px-4",
            theme.bar,
            theme.border,
          )}
        >
          <button
            type="button"
            onClick={prev}
            disabled={page <= 1}
            className={cn(
              "inline-flex h-11 items-center gap-1 rounded-xl px-3 text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-35 sm:px-4",
              theme.hover,
            )}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">Oldingi</span>
          </button>

          <form onSubmit={submitPage} className="flex items-center gap-2 text-sm">
            <label htmlFor="reader-page" className="sr-only">
              Sahifa raqami
            </label>
            <input
              id="reader-page"
              type="number"
              inputMode="numeric"
              min={1}
              max={total}
              value={pageDraft ?? String(page)}
              onFocus={(e) => {
                setPageDraft(String(page));
                e.currentTarget.select();
              }}
              onChange={(e) => setPageDraft(e.target.value)}
              onBlur={() => submitPage()}
              className={cn(
                "h-10 w-14 rounded-lg border bg-transparent text-center font-semibold tabular-nums outline-none focus:ring-2 focus:ring-brand-500",
                theme.border,
              )}
            />
            <span className={cn("tabular-nums", theme.muted)}>/ {total}</span>
          </form>

          <button
            type="button"
            onClick={next}
            disabled={isLast}
            className={cn(
              "inline-flex h-11 items-center gap-1 rounded-xl px-3 text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-35 sm:px-4",
              theme.accentBg,
            )}
          >
            <span className="hidden sm:inline">Keyingi</span>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </footer>
      ) : (
        /* Immersiv rejim (iPhone): ixcham suzuvchi boshqaruv */
        <div
          className={cn(
            "absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border p-1 shadow-xl backdrop-blur",
            theme.bar,
            theme.border,
          )}
        >
          <button type="button" onClick={prev} disabled={page <= 1} className={cn(iconBtn, "rounded-full")} aria-label="Oldingi sahifa">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="px-2 text-sm tabular-nums">
            {page} / {total}
          </span>
          <button type="button" onClick={next} disabled={isLast} className={cn(iconBtn, "rounded-full")} aria-label="Keyingi sahifa">
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setImmersive(false)}
            className={cn(iconBtn, "rounded-full")}
            aria-label="To‘liq ekrandan chiqish"
          >
            <Minimize className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
