import { Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/content";
import "@/app/globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

/** Cada idioma tiene su layout raíz para que `<html lang>` salga bien del build. */
export function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html lang={lang} className={schibsted.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
