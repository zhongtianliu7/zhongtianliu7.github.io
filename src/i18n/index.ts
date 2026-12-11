import { en } from './en';
import type { Locale, SiteDictionary } from './types';
import { zh } from './zh';

const dictionaries: Record<Locale, SiteDictionary> = {
  zh,
  en,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}

export * from './types';
