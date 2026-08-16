import Link from 'next/link';

import type { Locale, Translation } from '@/i18n';

type LanguageSwitcherProps = {
  locale: Locale;
  translations: Translation;
};

export function LanguageSwitcher({ locale, translations }: LanguageSwitcherProps) {
  const otherLocale: Locale = locale === 'en' ? 'pt' : 'en';

  return (
    <nav aria-label={translations.languageSwitcherLabel} className="flex items-center gap-1 text-xs font-medium">
      <span className="bg-surface text-foreground rounded-md px-2 py-1.5" aria-current="page">
        {locale.toUpperCase()}
        <span className="sr-only"> — {translations.currentLanguageLabel}</span>
      </span>
      <span aria-hidden="true" className="text-border">
        /
      </span>
      <Link
        href={`/${otherLocale}`}
        hrefLang={otherLocale === 'pt' ? 'pt-BR' : 'en'}
        lang={otherLocale === 'pt' ? 'pt-BR' : 'en'}
        className="text-muted-foreground hover:text-foreground focus-visible:outline-accent rounded-md px-2 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {otherLocale.toUpperCase()}
        <span className="sr-only"> — {translations.otherLanguageLabel}</span>
      </Link>
    </nav>
  );
}
