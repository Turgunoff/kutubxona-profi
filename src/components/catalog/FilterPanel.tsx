"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import {
  FORMAT_OPTIONS,
  LANGUAGE_LABELS,
  LANGUAGE_OPTIONS,
  YEAR_RANGE_LABELS,
  cn,
} from "@/lib/utils";
import type { BookFilters, BookFormat, CategoryWithCount, Language, YearRange } from "@/types/book";

export type CatalogFilters = Required<BookFilters>;

const YEAR_OPTIONS = Object.keys(YEAR_RANGE_LABELS) as YearRange[];

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0 [&>legend+*]:clear-both">
      <legend className="float-left mb-3 w-full text-xs font-semibold tracking-wider text-fg-muted uppercase">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function OptionRow({
  type,
  name,
  checked,
  onChange,
  label,
  count,
}: {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-fg transition hover:bg-surface-2">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={cn(
          "flex h-[18px] w-[18px] shrink-0 items-center justify-center border transition peer-focus-visible:ring-2 peer-focus-visible:ring-brand-400",
          type === "radio" ? "rounded-full" : "rounded-[5px]",
          checked
            ? "border-brand-700 bg-brand-700 text-white dark:border-brand-400 dark:bg-brand-500"
            : "border-line bg-surface",
        )}
        aria-hidden
      >
        {checked &&
          (type === "radio" ? (
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          ) : (
            <Check className="h-3 w-3" strokeWidth={3} />
          ))}
      </span>
      <span className={cn("flex-1", checked && "font-semibold")}>{label}</span>
      {count !== undefined && <span className="text-xs text-fg-muted tabular-nums">{count}</span>}
    </label>
  );
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function FilterPanel({
  filters,
  categories,
  totalBooks,
  onChange,
  idPrefix,
}: {
  filters: CatalogFilters;
  categories: CategoryWithCount[];
  totalBooks: number;
  onChange: (patch: Partial<CatalogFilters>) => void;
  /** Bir sahifada ikki panel (desktop + drawer) bo'lgani uchun radio name'lar farqlanadi. */
  idPrefix: string;
}) {
  return (
    <div>
      <Group title="Kategoriya">
        <div className="-mx-2 space-y-0.5">
          <OptionRow
            type="radio"
            name={`${idPrefix}-category`}
            checked={!filters.category}
            onChange={() => onChange({ category: "" })}
            label="Barcha yo‘nalishlar"
            count={totalBooks}
          />
          {categories.map((c) => (
            <OptionRow
              key={c.slug}
              type="radio"
              name={`${idPrefix}-category`}
              checked={filters.category === c.slug}
              onChange={() => onChange({ category: c.slug })}
              label={c.name}
              count={c.bookCount}
            />
          ))}
        </div>
      </Group>

      <Group title="Til">
        <div className="-mx-2 space-y-0.5">
          {LANGUAGE_OPTIONS.map((lang: Language) => (
            <OptionRow
              key={lang}
              type="checkbox"
              name={`${idPrefix}-lang`}
              checked={filters.languages.includes(lang)}
              onChange={() => onChange({ languages: toggle(filters.languages, lang) })}
              label={LANGUAGE_LABELS[lang]}
            />
          ))}
        </div>
      </Group>

      <Group title="Nashr yili">
        <div className="-mx-2 space-y-0.5">
          {YEAR_OPTIONS.map((range) => (
            <OptionRow
              key={range}
              type="radio"
              name={`${idPrefix}-year`}
              checked={filters.yearRange === range}
              onChange={() => onChange({ yearRange: range })}
              label={YEAR_RANGE_LABELS[range]}
            />
          ))}
        </div>
      </Group>

      <Group title="Format">
        <div className="flex gap-2">
          {FORMAT_OPTIONS.map((format: BookFormat) => {
            const active = filters.formats.includes(format);
            return (
              <button
                key={format}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ formats: toggle(filters.formats, format) })}
                className={cn(
                  "h-9 flex-1 rounded-lg border text-sm font-semibold transition",
                  active
                    ? "border-brand-700 bg-brand-700 text-white dark:border-brand-500 dark:bg-brand-500"
                    : "border-line bg-surface text-fg hover:border-brand-300",
                )}
              >
                {format}
              </button>
            );
          })}
        </div>
      </Group>
    </div>
  );
}
