import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Book } from "@/types/book";

type CoverSize = "sm" | "md" | "lg";

const TITLE_SIZE: Record<CoverSize, string> = {
  sm: "text-[13px] sm:text-sm",
  md: "text-base sm:text-lg",
  lg: "text-lg sm:text-xl lg:text-2xl",
};

const AUTHOR_SIZE: Record<CoverSize, string> = {
  sm: "text-[10px]",
  md: "text-xs",
  lg: "text-sm",
};

/**
 * Kitob muqovasi. `coverUrl` bo'lsa — rasm, aks holda kitob ranglaridan
 * generatsiya qilingan "matbaa" uslubidagi muqova chiziladi (tashqi rasm kerak emas).
 */
export function BookCover({
  book,
  size = "md",
  className,
  priority,
}: {
  book: Pick<Book, "title" | "subtitle" | "author" | "cover" | "coverUrl">;
  size?: CoverSize;
  className?: string;
  priority?: boolean;
}) {
  const base = cn(
    "relative aspect-[2/3] w-full overflow-hidden rounded-[6px_12px_12px_6px] shadow-[0_1px_2px_rgb(0_0_0/0.12),0_8px_24px_-8px_rgb(18_24_57/0.35)]",
    className,
  );

  if (book.coverUrl) {
    return (
      <div className={base}>
        <Image
          src={book.coverUrl}
          alt={`${book.title} — muqova`}
          fill
          sizes="(max-width: 640px) 45vw, 240px"
          className="object-cover"
          priority={priority}
        />
      </div>
    );
  }

  const { from, to, ink } = book.cover;

  return (
    <div
      role="img"
      aria-label={`${book.title} — muqova`}
      className={base}
      style={{ background: `linear-gradient(155deg, ${from} 0%, ${to} 100%)`, color: ink }}
    >
      {/* Umurtqa (spine) soyasi va yorug'lik */}
      <span className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
      <span className="absolute inset-y-0 left-[7%] w-px bg-white/25" />

      {/* Bezak: ramka va doiralar */}
      <span
        className="absolute inset-[9%] left-[14%] rounded-sm border opacity-40"
        style={{ borderColor: ink }}
      />
      <span
        className="absolute -right-[18%] -bottom-[12%] aspect-square w-[70%] rounded-full opacity-[0.13]"
        style={{ background: ink }}
      />
      <span
        className="absolute -right-[4%] bottom-[10%] aspect-square w-[38%] rounded-full border opacity-25"
        style={{ borderColor: ink }}
      />

      <div className="absolute inset-[13%] left-[19%] flex flex-col">
        <span
          className="h-[3px] w-6 rounded-full opacity-80"
          style={{ background: ink }}
          aria-hidden
        />
        <p
          className={cn(
            "mt-[10%] font-serif leading-[1.15] font-semibold text-balance break-words",
            TITLE_SIZE[size],
          )}
        >
          {book.title}
        </p>
        {book.subtitle && size !== "sm" && (
          <p className={cn("mt-2 leading-snug opacity-75", AUTHOR_SIZE[size])}>{book.subtitle}</p>
        )}
        <p className={cn("mt-auto font-medium tracking-wide uppercase opacity-85", AUTHOR_SIZE[size])}>
          {book.author}
        </p>
      </div>

      {/* Qog'oz teksturasi uchun yengil yaltiroqlik */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20" />
    </div>
  );
}
