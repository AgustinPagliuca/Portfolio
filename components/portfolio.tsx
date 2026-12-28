import Image from "next/image";
import type { ReactNode } from "react";
import portrait from "@/assets/agustin.jpg";
import { BASE_PATH, CONTENT, EMAIL, GITHUB, LINKEDIN, PROJECTS, type Locale } from "@/lib/content";
import { LanguageSwitch } from "./language-switch";
import { SectionMenu } from "./section-menu";

const TEXT_LINK =
  "inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-ink";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = CONTENT[locale];
  const [lead, ...about] = t.about;

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-x-[clamp(40px,7vw,104px)] px-[clamp(20px,4vw,48px)] min-[900px]:flex-row min-[900px]:items-start">
      <header className="min-w-0 pt-[clamp(40px,6vw,88px)] min-[900px]:sticky min-[900px]:top-0 min-[900px]:flex-[1_1_360px] min-[900px]:pb-10">
        <div className="flex items-start justify-between gap-4">
          <Image
            src={portrait}
            alt={t.portraitAlt}
            preload
            className="size-22 rounded-full object-cover object-[50%_32%]"
          />
          <LanguageSwitch locale={locale} />
        </div>
        <h1 className="mt-6 text-[clamp(40px,4vw,54px)] leading-[1.02] font-bold tracking-[-0.03em]">
          Agustín Pagliuca
        </h1>
        <p className="mt-3.5 text-xl leading-[1.35] font-semibold">{t.role}</p>
        <p className="mt-2.5 max-w-[30ch] text-balance text-muted">{t.tagline}</p>

        <SectionMenu label={t.menuLabel} names={t.menu} />

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`${BASE_PATH}/${t.cv.file}`}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 items-center rounded-lg bg-ink px-5.5 font-semibold text-white transition-colors hover:bg-accent"
          >
            {t.cv.label}
          </a>
          <a href={GITHUB} target="_blank" rel="noopener" className={TEXT_LINK}>
            GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener" className={TEXT_LINK}>
            LinkedIn
          </a>
        </div>
      </header>

      <main className="flex min-w-0 flex-col gap-[clamp(64px,7vw,96px)] py-[clamp(48px,6vw,88px)] min-[900px]:flex-[1.7_1_480px]">
        <section id="sobre-mi" aria-label={t.menu["sobre-mi"]} className="flex flex-col gap-4.5 text-[19px]">
          <p>{lead}</p>
          {about.map((paragraph) => (
            <p key={paragraph} className="text-muted">
              {paragraph}
            </p>
          ))}
        </section>

        <section id="proyectos">
          <SectionTitle>{t.projectsTitle}</SectionTitle>
          <div className="mt-7 flex flex-col gap-11">
            {PROJECTS.map((project) => (
              <article key={project.id}>
                {/* Texto primero en el HTML: en el celular la imagen va abajo. */}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex flex-col items-start gap-x-6 gap-y-4 sm:flex-row-reverse"
                >
                  <div className="min-w-0 sm:flex-1">
                    <h3 className="-mt-1 flex items-center gap-2 text-xl leading-[1.4] font-bold underline-offset-[5px] group-hover:underline">
                      {project.name}
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        strokeWidth="2"
                        className="stroke-accent"
                      >
                        <path d="M4 12L12 4M5.5 4H12v6.5" />
                      </svg>
                    </h3>
                    <p className="mt-1.5 text-base leading-[1.6] text-muted">{t.projects[project.id].text}</p>
                    <p className="mt-2 text-[15px] font-semibold text-accent">{project.tech}</p>
                  </div>
                  <Image
                    src={project.image}
                    alt={t.projects[project.id].alt}
                    className="aspect-16/10 w-54 shrink-0 rounded-md object-cover object-left transition-opacity group-hover:opacity-90"
                  />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="experiencia">
          <SectionTitle>{t.experienceTitle}</SectionTitle>
          <div className="mt-7 flex flex-col gap-8">
            {t.experience.map((item) => (
              <div key={item.title} className="flex flex-col gap-x-6 gap-y-1 sm:flex-row">
                <p className="w-30 shrink-0 text-[15px] leading-7 text-muted">{item.dates}</p>
                <div className="min-w-0">
                  <h3 className="text-[19px] leading-7 font-bold">{item.title}</h3>
                  <p className="font-semibold text-accent">{item.place}</p>
                  <p className="mt-1.5 text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-13 mb-4 text-[22px] font-bold">{t.techTitle}</h3>
          <dl>
            {t.tech.map(({ area, items }) => (
              <div key={area} className="flex flex-col gap-x-6 border-t border-line py-3.5 sm:flex-row">
                <dt className="w-30 shrink-0 font-bold">{area}</dt>
                <dd className="text-muted">{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contacto" className="border-t border-line pt-10">
          <SectionTitle>{t.contactTitle}</SectionTitle>
          <p className="mt-2.5 text-muted">{t.contactText}</p>
          <a href={`mailto:${EMAIL}`} className={`${TEXT_LINK} mt-2 text-[clamp(18px,2vw,24px)]`}>
            {EMAIL}
          </a>
        </section>
      </main>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-3xl leading-[1.15] font-bold tracking-[-0.015em]">{children}</h2>;
}
