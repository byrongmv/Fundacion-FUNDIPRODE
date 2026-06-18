// Lógica del blog (solo servidor: usa fs). Lee artículos Markdown de
// content/blog/ con gray-matter (frontmatter) y remark (Markdown → HTML).
import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type Articulo = {
  slug: string;
  title: string;
  date: string;
  autor: string;
  categoria: string;
  imagen: string;
  resumen: string;
  publicado: boolean;
  contenido: string; // Markdown crudo (para editar en el admin)
};

export type ArticuloConHtml = Articulo & { html: string };

async function archivosMd(): Promise<string[]> {
  try {
    const files = await fs.readdir(BLOG_DIR);
    return files.filter((f) => f.endsWith(".md"));
  } catch {
    return [];
  }
}

function parsear(slug: string, raw: string): Articulo {
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    autor: String(data.autor ?? ""),
    categoria: String(data.categoria ?? ""),
    imagen: String(data.imagen ?? ""),
    resumen: String(data.resumen ?? ""),
    publicado: data.publicado === true,
    contenido: content,
  };
}

export async function listarTodos(): Promise<Articulo[]> {
  const files = await archivosMd();
  const arts = await Promise.all(
    files.map(async (f) => {
      const raw = await fs.readFile(path.join(BLOG_DIR, f), "utf-8");
      return parsear(f.replace(/\.md$/, ""), raw);
    }),
  );
  // Más recientes primero.
  return arts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function listarPublicados(): Promise<Articulo[]> {
  return (await listarTodos()).filter((a) => a.publicado);
}

export async function obtenerArticulo(
  slug: string,
): Promise<ArticuloConHtml | null> {
  try {
    const raw = await fs.readFile(path.join(BLOG_DIR, `${slug}.md`), "utf-8");
    const art = parsear(slug, raw);
    const procesado = await remark().use(html).process(art.contenido);
    return { ...art, html: procesado.toString() };
  } catch {
    return null;
  }
}

// Convierte un título en un slug seguro para nombre de archivo.
export function slugify(texto: string): string {
  return (
    texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "") // quita tildes
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "articulo"
  );
}
