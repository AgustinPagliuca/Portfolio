import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
