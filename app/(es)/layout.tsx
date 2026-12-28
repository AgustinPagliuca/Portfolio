import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("es");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="es">{children}</Document>;
}
