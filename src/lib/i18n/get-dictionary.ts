import id from "./id";
import en from "./en";
import { defaultLocale, isLocale, type Locale } from "./config";
import type { Dict } from "./dict";

const dictionaries: Record<Locale, Dict> = { id, en };

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export { isLocale, defaultLocale };
export type { Locale, Dict };
