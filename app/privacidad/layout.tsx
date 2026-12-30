import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Política de Privacidad | Bachata al Aire Libre",
  description: "Política de privacidad de Bachata al Aire Libre, clases de salsa y bachata en Málaga.",
  alternates: { canonical: "/privacidad" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
