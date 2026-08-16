import type { Translation } from '@/i18n';

type FooterProps = {
  translations: Translation;
};

export function Footer({ translations }: FooterProps) {
  return (
    <footer className="border-border border-t py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <p className="text-muted-foreground text-center text-xs sm:text-left">{translations.footerCopyright}</p>
      </div>
    </footer>
  );
}
