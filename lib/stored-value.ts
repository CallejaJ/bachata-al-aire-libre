"use client";

import { useSyncExternalStore } from "react";

/** Valor de texto guardado en localStorage que avisa a React cuando cambia. */
export function createStoredValue(key: string) {
  const listeners = new Set<() => void>();
  // Respaldo por si el navegador bloquea localStorage.
  let memory: string | null = null;

  return {
    get(): string | null {
      try {
        return localStorage.getItem(key) ?? memory;
      } catch {
        return memory;
      }
    },
    set(value: string) {
      memory = value;
      try {
        localStorage.setItem(key, value);
      } catch {
        // Sin almacenamiento, el valor dura lo que la visita.
      }
      listeners.forEach((notify) => notify());
    },
    subscribe(notify: () => void) {
      listeners.add(notify);
      window.addEventListener("storage", notify);
      return () => {
        listeners.delete(notify);
        window.removeEventListener("storage", notify);
      };
    },
  };
}

/** `undefined` en el servidor y al hidratar; `null` si no hay nada guardado. */
export function useStoredValue(store: ReturnType<typeof createStoredValue>) {
  return useSyncExternalStore<string | null | undefined>(
    store.subscribe,
    store.get,
    () => undefined
  );
}
