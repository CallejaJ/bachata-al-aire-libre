import { LANGS, withLang, type Lang } from "./lang";

/** URL canónica y versiones en otros idiomas (hreflang) de una página del blog. */
export function blogAlternates(path: string, lang: Lang) {
  return {
    canonical: withLang(path, lang),
    languages: {
      ...Object.fromEntries(LANGS.map((l) => [l, withLang(path, l)])),
      "x-default": path,
    },
  };
}
