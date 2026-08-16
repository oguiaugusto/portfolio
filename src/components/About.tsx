import { Database } from 'lucide-react';

import type { Translation } from '@/i18n';

import { Reveal } from './Reveal';

type Technology = {
  name: string;
  icon: string;
};

const technologies = [
  { name: 'React', icon: '/icons/react.svg' },
  { name: 'TypeScript', icon: '/icons/typescript.svg' },
  { name: 'Node.js', icon: '/icons/nodejs.svg' },
  { name: 'Next.js', icon: '/icons/nextjs.svg' },
  { name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
  { name: 'SQL Server', icon: 'database' },
  { name: 'Tailwind CSS', icon: '/icons/tailwindcss.svg' },
  { name: 'Prisma', icon: '/icons/prisma.svg' },
] satisfies readonly Technology[];

type AboutProps = {
  translations: Translation;
};

function TechnologyIcon({ icon }: Pick<Technology, 'icon'>) {
  if (icon === 'database') {
    return <Database aria-hidden="true" className="size-9 shrink-0" strokeWidth={1.5} />;
  }

  const mask = `url('${icon}') center / contain no-repeat`;
  return <span aria-hidden="true" className="block size-9 shrink-0 bg-current" style={{ mask, WebkitMask: mask }} />;
}

export function About({ translations }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-border border-t py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <header>
            <p className="text-accent-text text-xs font-medium tracking-[0.12em] uppercase">
              {translations.aboutEyebrow}
            </p>
            <h2
              id="about-heading"
              className="text-foreground mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
            >
              {translations.aboutHeading}
            </h2>
          </header>
        </Reveal>
        <Reveal className="mt-14 max-w-3xl lg:mt-16">
          <p className="text-foreground text-lg leading-8 font-normal text-pretty">
            {translations.aboutFirstParagraph}
          </p>
          <p className="text-muted-foreground mt-6 text-lg leading-8 font-normal text-pretty">
            {translations.aboutSecondParagraph}
          </p>
        </Reveal>
        <Reveal delay={80} className="border-border mx-auto mt-14 max-w-4xl border-t pt-10 sm:mt-16 sm:pt-12">
          <h3 className="text-muted-foreground text-center text-xs font-medium tracking-[0.12em] uppercase">
            {translations.aboutTechnologiesHeading}
          </h3>
          <ul
            className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-12"
            aria-label={translations.aboutTechnologiesHeading}
          >
            {technologies.map((technology) => (
              <li key={technology.name} className="group flex flex-col items-center text-center">
                <span className="text-muted-foreground group-hover:text-accent transition-[color,transform] duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-colors">
                  <TechnologyIcon icon={technology.icon} />
                </span>
                <span className="text-muted-foreground group-hover:text-foreground mt-4 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none">
                  {technology.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
