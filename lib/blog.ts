import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { Lang } from "./lang";

const blogRoot = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  tags: string[];
  content: string;
  readingTime: string;
}

export interface BlogPostMetadata {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  tags: string[];
  readingTime: string;
}

// Calcular tiempo de lectura (palabras por minuto)
function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min`;
}

// Foto de portada de cada artículo cuando el markdown no define `image`.
const COVERS: Record<string, number> = {
  "bachata-grupos-cruceros-malaga": 9,
  "bailar-bachata-mayor-edad": 20,
  "beneficios-bailar-bachata": 14,
  "cuanto-tiempo-aprender-bachata": 28,
  "diferencia-bachata-salsa": 19,
  "mejores-destinos-bailar-mundo": 25,
  "mejores-lugares-bailar-malaga": 24,
  "necesito-pareja-aprender-bachata": 29,
  "pasos-basicos-bachata-principiantes": 30,
  "ropa-zapatos-bailar-bachata": 26,
};

function getCover(slug: string, image?: string): string {
  if (image) return image;
  const photo = COVERS[slug] ?? 18;
  return `/images/tableau/bachatamalaga${photo}.webp`;
}

function getPostsDirectory(lang: Lang): string {
  return path.join(blogRoot, lang);
}

export async function getAllPosts(lang: Lang = "es"): Promise<BlogPostMetadata[]> {
  const postsDirectory = getPostsDirectory(lang);

  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title,
        date: data.date,
        author: data.author,
        excerpt: data.excerpt,
        image: getCover(slug, data.image),
        tags: data.tags || [],
        readingTime: calculateReadingTime(content),
      };
    });

  // Ordenar posts por fecha (más reciente primero)
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    }
    return -1;
  });
}

export async function getPostBySlug(
  slug: string,
  lang: Lang = "es"
): Promise<BlogPost | null> {
  // El slug llega de la URL: solo se aceptan nombres de archivo del blog.
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  try {
    const postsDirectory = getPostsDirectory(lang);
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    // Convertir markdown a HTML
    const processedContent = await remark().use(html).process(content);
    const contentHtml = processedContent.toString();

    return {
      slug,
      title: data.title,
      date: data.date,
      author: data.author,
      excerpt: data.excerpt,
      image: getCover(slug, data.image),
      tags: data.tags || [],
      content: contentHtml,
      readingTime: calculateReadingTime(content),
    };
  } catch (error) {
    console.error(`Error loading post ${slug} (${lang}):`, error);
    return null;
  }
}

export async function getPostsByTag(
  tag: string,
  lang: Lang = "es"
): Promise<BlogPostMetadata[]> {
  const allPosts = await getAllPosts(lang);
  return allPosts.filter((post) =>
    post.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
  );
}

export async function getAllTags(lang: Lang = "es"): Promise<string[]> {
  const allPosts = await getAllPosts(lang);
  const tagsSet = new Set<string>();

  allPosts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });

  return Array.from(tagsSet).sort();
}

export async function getRelatedPosts(
  currentSlug: string,
  lang: Lang = "es",
  limit = 3
): Promise<BlogPostMetadata[]> {
  const currentPost = await getPostBySlug(currentSlug, lang);
  if (!currentPost) return [];

  const allPosts = await getAllPosts(lang);

  // Filtrar el post actual
  const otherPosts = allPosts.filter((post) => post.slug !== currentSlug);

  // Calcular relevancia basada en tags compartidos
  const postsWithScore = otherPosts.map((post) => {
    const sharedTags = post.tags.filter((tag) =>
      currentPost.tags.includes(tag)
    );
    return {
      post,
      score: sharedTags.length,
    };
  });

  // Ordenar por score y luego por fecha
  const sorted = postsWithScore.sort((a, b) => {
    if (a.score !== b.score) {
      return b.score - a.score;
    }
    return a.post.date < b.post.date ? 1 : -1;
  });

  return sorted.slice(0, limit).map((item) => item.post);
}
