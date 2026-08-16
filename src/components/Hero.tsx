import { ArrowDownRight, Mail } from 'lucide-react';
import Link from 'next/link';

import type { Translation } from '@/i18n';

type HeroProps = {
  translations: Translation;
};

const ctaFocusStyles = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

export function Hero({ translations }: HeroProps) {
  return (
    <main>
      <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="max-w-4xl">
          <div className="text-muted-foreground mb-8 flex items-center gap-3 text-xs font-medium tracking-[0.08em] uppercase sm:mb-10">
            <span className="bg-accent size-2 rounded-full" aria-hidden="true" />
            <span>{translations.heroAvailability}</span>
          </div>
          <h1
            id="hero-title"
            className="text-foreground max-w-4xl text-[clamp(3.25rem,9vw,7.5rem)] leading-[0.9] font-semibold tracking-[-0.065em] text-balance"
          >
            {translations.heroTitle}
          </h1>
          <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-8 text-pretty sm:mt-10 sm:text-xl sm:leading-9">
            {translations.heroDescription}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:items-center">
            <Link
              href="#projects"
              className={`bg-accent text-accent-foreground hover:bg-accent/90 inline-flex min-h-12 items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${ctaFocusStyles}`}
            >
              {translations.heroPrimaryCta}
              <ArrowDownRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="#contact"
              className={`border-border bg-surface text-surface-foreground hover:border-accent hover:bg-muted inline-flex min-h-12 items-center justify-center gap-3 rounded-md border px-5 py-3 text-sm font-semibold transition-colors ${ctaFocusStyles}`}
            >
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {translations.heroSecondaryCta}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
