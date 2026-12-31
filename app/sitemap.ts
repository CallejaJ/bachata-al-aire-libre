import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { LANGS, withLang } from "@/lib/lang";

const BASE_URL = "https://www.bachataalairelibre.com";

/** Una entrada por idioma, cada una con enlaces a sus traducciones. */
function translated(
  path: string,
  entry: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LANGS.map((lang) => [lang, `${BASE_URL}${withLang(path, lang)}`])
  );
  return LANGS.map((lang) => ({
    ...entry,
    url: languages[lang],
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    ...translated("/blog", { changeFrequency: "weekly", priority: 0.9 }),
    ...posts.flatMap((post) =>
      translated(`/blog/${post.slug}`, {
        lastModified: new Date(post.date),
        changeFrequency: "monthly",
        priority: 0.7,
      })
    ),
    ...["/aviso-legal", "/privacidad", "/cookies"].map((path) => ({
      url: `${BASE_URL}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
