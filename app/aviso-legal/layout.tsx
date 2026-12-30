import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Aviso Legal | Bachata al Aire Libre",
  description: "Aviso legal de Bachata al Aire Libre, clases de salsa y bachata en Málaga.",
  alternates: { canonical: "/aviso-legal" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
