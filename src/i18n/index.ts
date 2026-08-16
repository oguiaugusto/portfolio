import { en } from './en';
import { pt } from './pt';

export type Locale = 'en' | 'pt';
export type Translation = Record<keyof typeof en, string>;

export const locales: Locale[] = ['en', 'pt'];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getTranslations(locale: Locale): Translation {
  return locale === 'pt' ? pt : en;
}
