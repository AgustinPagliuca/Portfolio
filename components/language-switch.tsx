import { BASE_PATH, CONTENT, type Locale } from "@/lib/content";

const OPTIONS: { locale: Locale; label: string; name: string; href: string }[] = [
  { locale: "es", label: "ES", name: "Español", href: `${BASE_PATH}/` },
  { locale: "en", label: "EN", name: "English", href: `${BASE_PATH}/en/` },
];

export function LanguageSwitch({ locale }: { locale: Locale }) {
  return (
    <nav
      aria-label={CONTENT[locale].languageLabel}
      className="flex rounded-md border border-ink p-px text-[13px] leading-none font-semibold"
    >
      {OPTIONS.map((option) => (
        // Enlace común y no `Link`: cada idioma tiene su layout raíz, así que siempre
        // recarga y no hay nada que precargar. El `before` agranda la zona para tocar.
        <a
          key={option.locale}
          href={option.href}
          hrefLang={option.locale}
          lang={option.locale}
          aria-label={`${option.label}, ${option.name}`}
          aria-current={option.locale === locale ? "page" : undefined}
          className="relative flex h-6 w-8 items-center justify-center rounded-[4px] transition-colors before:absolute before:-inset-y-2.5 before:inset-x-0 hover:text-accent aria-[current]:bg-ink aria-[current]:text-white"
        >
          {option.label}
        </a>
      ))}
    </nav>
  );
}
