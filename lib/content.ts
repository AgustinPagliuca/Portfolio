import type { StaticImageData } from "next/image";
import cinecore from "@/assets/cinecore.jpg";
import cuentita from "@/assets/cuentita.jpg";
import espacioDermico from "@/assets/espacio-dermico.jpg";
import oudora from "@/assets/oudora.jpg";
import tikiTiki from "@/assets/tiki-tiki.jpg";

export type Locale = "es" | "en";

/** El mismo que en `next.config.ts`: los archivos de `public/` lo necesitan a mano. */
export const BASE_PATH = "/Portfolio";
export const SITE_URL = `https://agustinpagliuca.github.io${BASE_PATH}`;
export const EMAIL = "agustinpagliuca1@gmail.com";
export const GITHUB = "https://github.com/AgustinPagliuca";
export const LINKEDIN = "https://www.linkedin.com/in/agustin-pagliuca-6836b7237/";

/** El orden es el de la página: el menú y las secciones salen de acá. */
export const SECTIONS = ["sobre-mi", "proyectos", "experiencia", "contacto"] as const;
export type SectionId = (typeof SECTIONS)[number];

type ProjectId = "cuentita" | "oudora" | "cinecore" | "tikiTiki" | "espacioDermico";
type ProjectKind = "client" | "personal" | "team";

/** Lo que no cambia con el idioma. */
export const PROJECTS: {
  id: ProjectId;
  name: string;
  kind: ProjectKind;
  /** Al menos uno de los dos. Sin `code`, el repositorio es privado. */
  site?: string;
  code?: string;
  image: StaticImageData;
  tech: string;
}[] = [
  {
    id: "cuentita",
    name: "Cuentita",
    kind: "personal",
    site: "https://cuentita-finanzas.vercel.app",
    image: cuentita,
    tech: "Next.js, TypeScript, PostgreSQL, Supabase, Tailwind",
  },
  {
    id: "oudora",
    name: "Oudora",
    kind: "client",
    site: "https://oudora-teal.vercel.app/",
    code: "https://github.com/AgustinPagliuca/Oudora",
    image: oudora,
    tech: "Astro, TypeScript, Supabase, PostgreSQL",
  },
  {
    id: "cinecore",
    name: "CineCore",
    kind: "personal",
    code: "https://github.com/AgustinPagliuca/CineCore",
    image: cinecore,
    tech: "C#, ASP.NET Core MVC, EF Core, SQL Server",
  },
  {
    id: "tikiTiki",
    name: "Tiki-Tiki Studios",
    kind: "team",
    site: "https://tiki-tiki-studios-web-page.vercel.app",
    code: "https://github.com/AgustinPagliuca/Tiki-Tiki-Studios-Web-Page",
    image: tikiTiki,
    tech: "Next.js, React, TypeScript, CSS Modules",
  },
  {
    id: "espacioDermico",
    name: "Espacio Dérmico",
    kind: "client",
    site: "https://espaciodermico.com.ar/",
    code: "https://github.com/AgustinPagliuca/EspacioDermico",
    image: espacioDermico,
    tech: "React, Vite, Tailwind",
  },
];

type Content = {
  title: string;
  description: string;
  portraitAlt: string;
  languageLabel: string;
  menuLabel: string;
  menu: Record<SectionId, string>;
  role: string;
  tagline: string;
  cv: { label: string; file: string };
  about: [string, ...string[]];
  projectsTitle: string;
  projectKinds: Record<ProjectKind, string>;
  projectLinks: { site: string; code: string };
  projects: Record<ProjectId, { alt: string; text: string }>;
  experienceTitle: string;
  experience: { dates: string; title: string; place: string; text: string }[];
  techTitle: string;
  tech: { area: string; items: string }[];
  contactTitle: string;
  contactText: string;
};

export const CONTENT: Record<Locale, Content> = {
  es: {
    title: "Agustín Pagliuca, desarrollador fullstack",
    description:
      "Desarrollador fullstack en Buenos Aires. React y Next.js en el front, C#/.NET y PostgreSQL en el back.",
    portraitAlt: "Retrato de Agustín Pagliuca",
    languageLabel: "Idioma",
    menuLabel: "Secciones",
    menu: {
      "sobre-mi": "Sobre mí",
      proyectos: "Proyectos",
      experiencia: "Experiencia",
      contacto: "Contacto",
    },
    role: "Desarrollador fullstack",
    tagline:
      "Hago productos web completos, de la interfaz a la base de datos. En Buenos Aires.",
    cv: { label: "Descargar CV", file: "Agustin_Pagliuca_CV_Fullstack_ES.pdf" },
    about: [
      "Soy desarrollador fullstack y estudio Analista de Sistemas en ORT. Trabajo con React y Next.js en el front, y con C#/.NET en el back.",
      "Hoy pongo el foco en PostgreSQL: políticas de acceso por fila, funciones y triggers, con tests sobre el esquema. Tengo experiencia en equipos con Scrum y Jira.",
      "Estoy disponible para sumarme a un equipo o tomar proyectos freelance.",
    ],
    projectsTitle: "Proyectos",
    projectKinds: { client: "Cliente real", personal: "Proyecto personal", team: "Proyecto en equipo" },
    projectLinks: { site: "Sitio", code: "Código" },
    projects: {
      cuentita: {
        alt: "Pantalla de Cuentita en un teléfono: una meta de viaje con el 60 % ahorrado",
        text: "App para llevar la plata. Cada persona registra sus gastos, ingresos y metas en privado, y comparte solo lo que decide. Calcula si llegás a la meta a tiempo, ajustada por inflación.",
      },
      oudora: {
        alt: "Portada de Oudora: el nombre junto a un frasco de perfume con flores secas",
        text: "Tienda de perfumería de nicho. Tiene catálogo por marcas, un formulario que lleva el pedido armado a WhatsApp y un panel de administración propio.",
      },
      cinecore: {
        alt: "Portada de CineCore: filas de butacas con dos lugares elegidos",
        text: "Sistema de reservas para un complejo de cines. Los clientes eligen hasta 8 butacas en un mapa de la sala, y los empleados administran películas, salas y funciones.",
      },
      tikiTiki: {
        alt: "Portada de Tiki-Tiki Studios con su juego Vetus Rex",
        text: "Sitio de un estudio independiente de videojuegos de Argentina, en español e inglés. Presenta al estudio y su primer juego, Vetus Rex.",
      },
      espacioDermico: {
        alt: "Portada de Espacio Dérmico con un tratamiento facial",
        text: "Sitio de un centro de estética en Santos Lugares, con una página por servicio y turnos por WhatsApp.",
      },
    },
    experienceTitle: "Experiencia y estudios",
    experience: [
      {
        dates: "2025 a hoy",
        title: "Analista de Sistemas, en curso",
        place: "ORT Argentina",
        text: "Arquitectura de software, bases de datos y metodologías de desarrollo, con proyectos prácticos.",
      },
      {
        dates: "2024 a hoy",
        title: "Desarrollador fullstack freelance",
        place: "Independiente",
        text: "Sitios y apps para clientes: interfaces con React y Tailwind, bases de datos en PostgreSQL, e integración de APIs REST.",
      },
      {
        dates: "2022 a 2024",
        title: "Formación en programación",
        place: "EducacionIT, Coderhouse y CC Rojas",
        text: "JavaScript avanzado, responsive web design e introducción a la programación.",
      },
    ],
    techTitle: "Tecnologías e idiomas",
    tech: [
      { area: "Frontend", items: "React, Next.js, TypeScript, Tailwind" },
      { area: "Backend", items: "C#, .NET, ASP.NET Core, Next.js" },
      { area: "Datos", items: "PostgreSQL, Supabase, SQL Server, EF Core" },
      { area: "Idiomas", items: "Español nativo, inglés avanzado (C1, certificado EF SET)" },
    ],
    contactTitle: "Hablemos",
    contactText: "Escribime por un puesto, un proyecto o una consulta.",
  },
  en: {
    title: "Agustín Pagliuca, full-stack developer",
    description:
      "Full-stack developer based in Buenos Aires. React and Next.js on the front end, C#/.NET and PostgreSQL on the back end.",
    portraitAlt: "Portrait of Agustín Pagliuca",
    languageLabel: "Language",
    menuLabel: "Sections",
    menu: {
      "sobre-mi": "About me",
      proyectos: "Projects",
      experiencia: "Experience",
      contacto: "Contact",
    },
    role: "Full-stack developer",
    tagline:
      "I build complete web products, from the interface to the database. Based in Buenos Aires.",
    cv: { label: "Download CV", file: "Agustin_Pagliuca_Resume_Fullstack_EN.pdf" },
    about: [
      "I’m a full-stack developer studying Systems Analysis at ORT. I work with React and Next.js on the front end, and C#/.NET on the back end.",
      "Right now I’m focused on PostgreSQL: row-level security policies, functions and triggers, with tests on the schema. I have worked in teams using Scrum and Jira.",
      "I’m available to join a team or take on freelance projects.",
    ],
    projectsTitle: "Projects",
    projectKinds: { client: "Real client", personal: "Personal project", team: "Team project" },
    projectLinks: { site: "Website", code: "Code" },
    projects: {
      cuentita: {
        alt: "Cuentita on a phone: a travel goal with 60% saved",
        text: "A money tracking app. Each person logs their spending, income and goals in private, and shares only what they choose. It works out whether you will reach a goal on time, adjusted for inflation.",
      },
      oudora: {
        alt: "Oudora cover: the name next to a perfume bottle with dried flowers",
        text: "A niche perfume store, with a catalog by brand, a form that sends the finished order to WhatsApp, and its own admin panel.",
      },
      cinecore: {
        alt: "CineCore cover: rows of cinema seats with two selected",
        text: "A booking system for a cinema complex. Customers pick up to 8 seats on a map of the room, and staff manage movies, screens and showtimes.",
      },
      tikiTiki: {
        alt: "Tiki-Tiki Studios home page with its game Vetus Rex",
        text: "Website for an independent game studio from Argentina, in Spanish and English. It introduces the studio and its first game, Vetus Rex.",
      },
      espacioDermico: {
        alt: "Espacio Dérmico home page showing a facial treatment",
        text: "Website for a beauty clinic in Santos Lugares, Buenos Aires, with a page for each service and booking through WhatsApp.",
      },
    },
    experienceTitle: "Experience and education",
    experience: [
      {
        dates: "2025 to now",
        title: "Systems Analyst (Associate Degree), in progress",
        place: "ORT Argentina",
        text: "Software architecture, databases and development methodologies, with hands-on projects.",
      },
      {
        dates: "2024 to now",
        title: "Freelance full-stack developer",
        place: "Self-employed",
        text: "Websites and apps for clients: interfaces with React and Tailwind, PostgreSQL databases, and REST API integration.",
      },
      {
        dates: "2022 to 2024",
        title: "Programming courses",
        place: "EducacionIT, Coderhouse and CC Rojas",
        text: "Advanced JavaScript, responsive web design and introduction to programming.",
      },
    ],
    techTitle: "Technologies and languages",
    tech: [
      { area: "Frontend", items: "React, Next.js, TypeScript, Tailwind" },
      { area: "Backend", items: "C#, .NET, ASP.NET Core, Next.js" },
      { area: "Data", items: "PostgreSQL, Supabase, SQL Server, EF Core" },
      { area: "Languages", items: "Native Spanish, advanced English (C1, EF SET certified)" },
    ],
    contactTitle: "Get in touch",
    contactText: "Write to me about a role, a project or a question.",
  },
};
