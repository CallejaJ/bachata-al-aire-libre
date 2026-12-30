import type { Metadata } from "next";

const BLOG_LANGS = ["es", "en", "de", "fr"] as const;

// El español es el idioma por defecto y no lleva parámetro.
function withLang(path: string, lang: string): string {
  return lang === "es" ? path : `${path}?lang=${lang}`;
}

/** URL canónica y versiones en otros idiomas (hreflang) de una página del blog. */
export function blogAlternates(
  path: string,
  lang?: string
): Metadata["alternates"] {
  const current = BLOG_LANGS.find((l) => l === lang) ?? "es";
  return {
    canonical: withLang(path, current),
    languages: {
      ...Object.fromEntries(BLOG_LANGS.map((l) => [l, withLang(path, l)])),
      "x-default": path,
    },
  };
}
