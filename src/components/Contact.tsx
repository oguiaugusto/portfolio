import { ArrowUpRight, Mail } from 'lucide-react';

import type { Translation } from '@/i18n';

import { Reveal } from './Reveal';

type SocialLink = {
  label: 'GitHub' | 'LinkedIn';
  href: string;
  icon: string;
};

const emailAddress = 'guiafsantos.dev@gmail.com';

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/oguiaugusto',
    icon: '/icons/github.svg',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/oguiaugusto/',
    icon: '/icons/linkedin.svg',
  },
] satisfies readonly SocialLink[];

type ContactProps = {
  translations: Translation;
};

const focusStyles = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

function SocialIcon({ icon }: Pick<SocialLink, 'icon'>) {
  const mask = `url('${icon}') center / contain no-repeat`;

  return <span aria-hidden="true" className="block size-4 shrink-0 bg-current" style={{ mask, WebkitMask: mask }} />;
}

export function Contact({ translations }: ContactProps) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-border border-t py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-4xl">
          <p className="text-accent-text text-xs font-medium tracking-[0.12em] uppercase">
            {translations.contactEyebrow}
          </p>
          <h2
            id="contact-heading"
            className="text-foreground mt-4 max-w-4xl text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] font-semibold tracking-[-0.055em] text-balance"
          >
            {translations.contactHeading}
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-8 text-pretty sm:text-xl sm:leading-9">
            {translations.contactDescription}
          </p>
          <div className="mt-10 sm:mt-12">
            <a
              href={`mailto:${emailAddress}`}
              className={`bg-accent text-accent-foreground hover:bg-accent/90 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-semibold transition-[background-color,transform] hover:-translate-y-px motion-reduce:transform-none motion-reduce:transition-colors sm:w-auto ${focusStyles}`}
            >
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {translations.contactEmailCta}
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            {socialLinks.map((socialLink) => (
              <a
                key={socialLink.href}
                href={socialLink.href}
                target="_blank"
                rel="noreferrer"
                aria-label={socialLink.label}
                className={`border-border text-foreground hover:border-accent hover:text-accent-text group inline-flex items-center gap-2 border-b pb-1 text-sm font-medium transition-colors ${focusStyles}`}
              >
                <SocialIcon icon={socialLink.icon} />
                {socialLink.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  strokeWidth={1.75}
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
