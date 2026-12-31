"use client";

import { createStoredValue, useStoredValue } from "./stored-value";

export type Consent = "granted" | "denied";

// Pasado este plazo se vuelve a preguntar.
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const raw = createStoredValue("cookie-consent");

// Se guarda como "granted:1767139200000" (decisión y fecha).
const store = {
  ...raw,
  get() {
    const [choice, savedAt] = (raw.get() ?? "").split(":");
    if (choice !== "granted" && choice !== "denied") return null;
    return Date.now() - Number(savedAt) < MAX_AGE_MS ? choice : null;
  },
};

export function setConsent(choice: Consent) {
  const previous = store.get();
  raw.set(`${choice}:${Date.now()}`);
  // Un script ya cargado no se puede retirar: al revocar se recarga la página.
  if (previous === "granted" && choice === "denied") window.location.reload();
}

/** `undefined` mientras hidrata, `null` si aún no ha decidido. */
export function useConsent() {
  return useStoredValue(store) as Consent | null | undefined;
}
