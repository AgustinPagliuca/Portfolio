import type { Metadata } from "next";
import { BASE_PATH, CONTENT, SITE_URL, type Locale } from "./content";

const URLS: Record<Locale, string> = { es: `${SITE_URL}/`, en: `${SITE_URL}/en/` };

export function pageMetadata(locale: Locale): Metadata {
  const { title, description } = CONTENT[locale];
  return {
    title,
    description,
    icons: { icon: `${BASE_PATH}/favicon.svg` },
    alternates: {
      canonical: URLS[locale],
      languages: { ...URLS, "x-default": URLS.es },
    },
    openGraph: {
      title,
      description,
      url: URLS[locale],
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
      images: [`${SITE_URL}/foto-perfil.jpeg`],
    },
  };
}
