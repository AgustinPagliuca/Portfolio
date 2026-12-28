"use client";

import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/lib/content";

/** Una sección pasa a ser la actual cuando su borde de arriba cruza esta altura. */
const ACTIVE_LINE = 220;

function currentSection(): SectionId {
  const { scrollHeight } = document.documentElement;
  // La última puede no llegar nunca a la línea: el final de la página la activa.
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 4) {
    return "contacto";
  }
  const passed = SECTIONS.filter((id) => {
    const section = document.getElementById(id);
    return section !== null && section.getBoundingClientRect().top < ACTIVE_LINE;
  });
  return passed.at(-1) ?? SECTIONS[0];
}

export function SectionMenu({
  label,
  names,
}: {
  label: string;
  names: Record<SectionId, string>;
}) {
  const [active, setActive] = useState<SectionId>(SECTIONS[0]);

  useEffect(() => {
    const update = () => setActive(currentSection());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label={label} className="mt-10 hidden flex-col items-start min-[900px]:flex">
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === active ? "location" : undefined}
          className="group flex min-h-11 items-center gap-3 font-medium text-muted hover:text-ink aria-[current]:font-bold aria-[current]:text-ink"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-line transition-colors group-aria-[current]:bg-accent"
          />
          {names[id]}
        </a>
      ))}
    </nav>
  );
}
