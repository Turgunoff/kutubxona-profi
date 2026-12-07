"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

/* ------------------------------------------------------------------ */
/* localStorage bilan sinxron holat (SSR/gidratsiya uchun xavfsiz)      */
/* ------------------------------------------------------------------ */

const listeners = new Map<string, Set<() => void>>();
const snapshotCache = new Map<string, { raw: string | null; value: unknown }>();
const memoryFallback = new Map<string, string>();

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryFallback.get(key) ?? null;
  }
}

function writeRaw(key: string, raw: string) {
  memoryFallback.set(key, raw);
  try {
    window.localStorage.setItem(key, raw);
  } catch {
    /* Safari private rejimi va h.k. — xotirada qoladi */
  }
}

function emit(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

function readValue<T>(key: string, fallback: T): T {
  const raw = readRaw(key);
  const cached = snapshotCache.get(key);
  if (cached && cached.raw === raw) return cached.value as T;

  let value: T = fallback;
  if (raw !== null) {
    try {
      const parsed = JSON.parse(raw) as T;
      value =
        fallback && typeof fallback === "object" && !Array.isArray(fallback)
          ? { ...fallback, ...parsed }
          : parsed;
    } catch {
      value = fallback;
    }
  }
  snapshotCache.set(key, { raw, value });
  return value;
}

/**
 * `useState` kabi, lekin qiymat localStorage'da saqlanadi.
 * MUHIM: `fallback` barqaror (modul darajasidagi konstanta) bo'lishi kerak.
 */
export function usePersistentState<T>(
  key: string,
  fallback: T,
): [T, (next: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (onChange: () => void) => {
      let set = listeners.get(key);
      if (!set) listeners.set(key, (set = new Set()));
      set.add(onChange);
      const onStorage = (e: StorageEvent) => e.key === key && onChange();
      window.addEventListener("storage", onStorage);
      return () => {
        set.delete(onChange);
        window.removeEventListener("storage", onStorage);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => readValue(key, fallback),
    () => fallback,
  );

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = readValue(key, fallback);
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      writeRaw(key, JSON.stringify(resolved));
      emit(key);
    },
    [key, fallback],
  );

  return [value, setValue];
}

/* ------------------------------------------------------------------ */
/* Sayt mavzusi (light / dark)                                          */
/* ------------------------------------------------------------------ */

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function useTheme() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* e'tiborsiz */
    }
  }, []);

  return { isDark, toggle };
}

/* ------------------------------------------------------------------ */
/* Modal/Drawer ochiq paytda sahifa skrollini to'xtatish                */
/* ------------------------------------------------------------------ */

export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

/** Escape bosilganda yopish. */
export function useEscape(active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return;
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onEscape();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active, onEscape]);
}
