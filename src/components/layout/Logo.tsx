import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("h-9 w-9", className)}>
      <rect width="40" height="40" rx="10" className="fill-brand-800 dark:fill-brand-600" />
      {/* Ochiq kitob */}
      <path
        d="M9 13.5c3.6-1.4 7.4-1.2 11 1v14c-3.6-2.2-7.4-2.4-11-1v-14Z"
        className="fill-white/95"
      />
      <path
        d="M31 13.5c-3.6-1.4-7.4-1.2-11 1v14c3.6-2.2 7.4-2.4 11-1v-14Z"
        className="fill-white/75"
      />
      {/* Oltin xatcho'p */}
      <path d="M24.5 11h3.5v9l-1.75-1.4-1.75 1.4v-9Z" className="fill-gold-400" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex shrink-0 items-center gap-2.5 rounded-lg", className)}
      aria-label="Profi Kutubxona — bosh sahifa"
    >
      <LogoMark />
      <span className="leading-none">
        <span className="block font-serif text-lg font-semibold tracking-tight text-fg">
          Profi Kutubxona
        </span>
        <span className="mt-0.5 hidden text-[11px] font-medium tracking-wide text-fg-muted uppercase sm:block">
          Profi University
        </span>
      </span>
    </Link>
  );
}
