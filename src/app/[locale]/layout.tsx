import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { getTranslations, isLocale, locales } from '@/i18n';

import '../globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    return {};
  }

  const translations = getTranslations(localeParam);
  const title = `Guilherme Santos | ${translations.metaTitle}`;

  return {
    metadataBase: new URL('https://guiafsantos.dev'),
    title,
    description: translations.metaDescription,
    alternates: {
      canonical: `/${localeParam}`,
      languages: {
        en: '/en',
        'pt-BR': '/pt',
      },
    },
    openGraph: {
      type: 'website',
      url: `/${localeParam}`,
      title,
      description: translations.metaDescription,
      siteName: 'Guilherme Santos',
      locale: localeParam === 'pt' ? 'pt_BR' : 'en_US',
      alternateLocale: localeParam === 'pt' ? ['en_US'] : ['pt_BR'],
    },
    twitter: {
      card: 'summary',
      title,
      description: translations.metaDescription,
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  return (
    <html lang={localeParam === 'pt' ? 'pt-BR' : 'en'} className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
