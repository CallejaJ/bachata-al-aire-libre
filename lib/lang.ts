export const LANGS = ["es", "en", "de", "fr"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "es";

/** Convierte cualquier valor externo (URL, almacenamiento) en un idioma válido. */
export function parseLang(value: unknown): Lang {
  return LANGS.find((lang) => lang === value) ?? DEFAULT_LANG;
}

/** Añade ?lang= a una ruta. El español es el idioma por defecto y no lo lleva. */
export function withLang(path: string, lang: Lang): string {
  return lang === DEFAULT_LANG ? path : `${path}?lang=${lang}`;
}
