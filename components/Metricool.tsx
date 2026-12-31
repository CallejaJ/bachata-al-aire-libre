"use client";

import Script from "next/script";
import { useConsent } from "@/lib/consent";

declare global {
  interface Window {
    beTracker?: { t: (options: { hash: string }) => void };
  }
}

/** Estadísticas de Metricool. Solo se cargan si el visitante las acepta. */
export function Metricool() {
  if (useConsent() !== "granted") return null;

  return (
    <Script
      src="https://tracker.metricool.com/resources/be.js"
      onLoad={() =>
        window.beTracker?.t({ hash: "dcf4983526bc78ffa819bc82abe6eafa" })
      }
    />
  );
}
