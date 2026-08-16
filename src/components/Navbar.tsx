import Link from 'next/link';

import type { Locale, Translation } from '@/i18n';

import { LanguageSwitcher } from './LanguageSwitcher';

type NavbarProps = {
  locale: Locale;
  translations: Translation;
};

export function Navbar({ locale, translations }: NavbarProps) {
  const links = [
    { href: '#projects', label: translations.navProjects },
    { href: '#about', label: translations.navAbout },
    { href: '#contact', label: translations.navContact },
  ];

  return (
    <header className="border-border border-b">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-5 px-5 py-5 sm:px-8 lg:px-10">
        <Link
          href={`/${locale}`}
          className="text-foreground focus-visible:outline-accent text-sm font-semibold tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Guilherme Santos
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label={translations.navLabel}>
            <ul className="text-muted-foreground flex items-center gap-4 text-sm sm:gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-foreground focus-visible:outline-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-border border-l pl-4 sm:pl-6">
            <LanguageSwitcher locale={locale} translations={translations} />
          </div>
        </div>
      </div>
    </header>
  );
}
