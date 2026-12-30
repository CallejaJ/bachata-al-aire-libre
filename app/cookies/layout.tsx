import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Política de Cookies | Bachata al Aire Libre",
  description: "Política de cookies de Bachata al Aire Libre, clases de salsa y bachata en Málaga.",
  alternates: { canonical: "/cookies" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
