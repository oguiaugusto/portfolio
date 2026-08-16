import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { getTranslations, isLocale, locales } from '@/i18n';

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    return {};
  }

  const translations = getTranslations(localeParam);

  return {
    title: `Guilherme Santos | ${translations.metaTitle}`,
    description: translations.metaDescription,
    alternates: {
      canonical: `/${localeParam}`,
      languages: {
        en: '/en',
        'pt-BR': '/pt',
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  return <div lang={localeParam === 'pt' ? 'pt-BR' : 'en'}>{children}</div>;
}
