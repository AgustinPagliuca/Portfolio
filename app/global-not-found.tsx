import type { Metadata } from "next";
import { Document } from "@/components/document";
import { BASE_PATH } from "@/lib/content";

export const metadata: Metadata = { title: "Página no encontrada | Page not found" };

const LINK = "font-semibold text-accent underline underline-offset-4 hover:text-ink";

export default function GlobalNotFound() {
  return (
    <Document lang="es">
      <main className="mx-auto flex min-h-dvh max-w-[560px] flex-col justify-center gap-6 px-5">
        <h1 className="text-3xl font-bold">Esta página no existe</h1>
        <p>
          <a href={`${BASE_PATH}/`} className={LINK}>
            Ir al portfolio
          </a>
        </p>
        <p lang="en" className="text-muted">
          This page doesn’t exist.{" "}
          <a href={`${BASE_PATH}/en/`} className={LINK}>
            Go to the portfolio
          </a>
        </p>
      </main>
    </Document>
  );
}
