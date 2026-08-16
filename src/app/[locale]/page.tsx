import { notFound } from 'next/navigation';

import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Projects } from '@/components/Projects';
import { getTranslations, isLocale } from '@/i18n';

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const translations = getTranslations(localeParam);

  return (
    <>
      <Navbar locale={localeParam} translations={translations} />
      <main>
        <Hero translations={translations} />
        <Projects translations={translations} />
        <About translations={translations} />
        <Contact translations={translations} />
      </main>
      <Footer translations={translations} />
    </>
  );
}
