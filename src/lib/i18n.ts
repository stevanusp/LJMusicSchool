import type { Dictionary, Locale } from "./types";
import { en } from "./dictionaries/en";
import { id } from "./dictionaries/id";

export const locales: Locale[] = ["en", "id"];
export const defaultLocale: Locale = "en";

export const dictionaries: Record<Locale, Dictionary> = { en, id };

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

export function getDictionary(locale: string): Dictionary {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}

/**
 * Prefix a path with the active locale, e.g. localize("en", "/programs") -> "/en/programs"
 */
export function localize(locale: string, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}