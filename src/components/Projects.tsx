import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

import type { Translation } from '@/i18n';

import { Reveal } from './Reveal';

type TranslationKey = keyof Translation;
type ProjectLinkLabelKey = 'projectLiveLink' | 'projectGithubLink' | 'projectDownloadLink';

type Project = {
  index: string;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  image: {
    src: string;
    altKey: TranslationKey;
  };
  technologies: readonly string[];
  links: readonly {
    href: string;
    labelKey: ProjectLinkLabelKey;
  }[];
};

const projects = [
  {
    index: '01',
    nameKey: 'projectAlbumTrackerName',
    descriptionKey: 'projectAlbumTrackerDescription',
    image: {
      src: '/album-tracker.png',
      altKey: 'projectAlbumTrackerImageAlt',
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    links: [
      { href: 'https://albumtracker.guiafsantos.dev/', labelKey: 'projectLiveLink' },
      { href: 'https://github.com/oguiaugusto/album-tracker', labelKey: 'projectGithubLink' },
    ],
  },
  {
    index: '02',
    nameKey: 'projectWebMenuName',
    descriptionKey: 'projectWebMenuDescription',
    image: {
      src: '/web-menu.png',
      altKey: 'projectWebMenuImageAlt',
    },
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma'],
    links: [
      { href: 'https://webmenu.guiafsantos.dev/r/example-restaurant', labelKey: 'projectLiveLink' },
      { href: 'https://github.com/oguiaugusto/web-menu', labelKey: 'projectGithubLink' },
    ],
  },
  {
    index: '03',
    nameKey: 'projectSoloTaskManagerName',
    descriptionKey: 'projectSoloTaskManagerDescription',
    image: {
      src: '/solo-task-manager.png',
      altKey: 'projectSoloTaskManagerImageAlt',
    },
    technologies: ['Electron', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'dnd kit'],
    links: [
      { href: 'https://github.com/oguiaugusto/solo-task-manager', labelKey: 'projectGithubLink' },
      { href: 'https://github.com/oguiaugusto/solo-task-manager/releases', labelKey: 'projectDownloadLink' },
    ],
  },
] satisfies readonly Project[];

type ProjectsProps = {
  translations: Translation;
};

const linkStyles =
  'group inline-flex items-center gap-2 border-b border-border pb-1 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

export function Projects({ translations }: ProjectsProps) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-border border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <header>
            <p className="text-accent-text text-xs font-medium tracking-[0.12em] uppercase">
              {translations.projectsEyebrow}
            </p>
            <h2
              id="projects-heading"
              className="text-foreground mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
            >
              {translations.projectsHeading}
            </h2>
          </header>
        </Reveal>
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32 lg:mt-24 lg:space-y-40">
          {projects.map((project, projectIndex) => {
            const name = translations[project.nameKey];
            const isReversed = projectIndex % 2 === 1;

            return (
              <article
                key={project.index}
                aria-labelledby={`project-${project.index}`}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20"
              >
                <Reveal className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="border-border bg-surface group hover:border-accent/60 relative aspect-video overflow-hidden rounded-lg border transition-colors duration-300">
                    <Image
                      src={project.image.src}
                      alt={translations[project.image.altKey]}
                      fill
                      sizes="(min-width: 1280px) 640px, (min-width: 1024px) 58vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.008] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </div>
                </Reveal>
                <Reveal delay={80} className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="text-muted-foreground text-xs font-medium tracking-[0.1em] uppercase">
                    {project.index} / {name}
                  </p>
                  <h3
                    id={`project-${project.index}`}
                    className="text-foreground mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
                  >
                    {name}
                  </h3>
                  <p className="text-muted-foreground mt-6 text-base leading-7 text-pretty sm:text-lg sm:leading-8">
                    {translations[project.descriptionKey]}
                  </p>
                  <p className="text-muted-foreground mt-6 text-sm leading-7">{project.technologies.join(' · ')}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    {project.links.map((link) => {
                      const label = translations[link.labelKey];

                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${label}: ${name}`}
                          className={linkStyles}
                        >
                          {label}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                            strokeWidth={1.75}
                          />
                        </a>
                      );
                    })}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
