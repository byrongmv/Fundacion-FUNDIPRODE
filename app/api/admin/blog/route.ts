import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";
import { z } from "zod";
import { esAdmin } from "@/lib/admin";
import { slugify } from "@/lib/blog";

export const dynamic = "force-dynamic";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const IMAGEN_DEFECTO =
  "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png";

function hoyISO(): string {
  return new Date().toISOString().slice(0, 10);
}

// Esquemas Zod (Capa 5). slug restringido a [a-z0-9-] → evita path traversal.
const PostSchema = z.object({
  title: z.string().trim().min(1, "Falta el título").max(200),
  contenido: z.string().max(100000).default(""),
  categoria: z.string().trim().max(60).default("Novedades"),
  resumen: z.string().trim().max(500).default(""),
  publicado: z.boolean().default(false),
});

const PutSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/, "Slug inválido"),
  title: z.string().trim().min(1).max(200).optional(),
  contenido: z.string().max(100000).optional(),
  categoria: z.string().trim().max(60).optional(),
  resumen: z.string().trim().max(500).optional(),
  publicado: z.boolean().optional(),
});

// POST — crea un artículo nuevo.
export async function POST(request: NextRequest) {
  if (!(await esAdmin())) {
    return new Response(null, { status: 403 });
  }

  const parsed = PostSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
      { status: 400 },
    );
  }
  const { title, contenido, categoria, resumen, publicado } = parsed.data;

  const slug = slugify(title);
  const filePath = path.join(BLOG_DIR, `${slug}.md`);

  const md = matter.stringify(contenido, {
    title,
    date: hoyISO(),
    autor: "FUNDIPRODE",
    categoria,
    imagen: IMAGEN_DEFECTO,
    resumen,
    publicado,
  });

  await fs.mkdir(BLOG_DIR, { recursive: true });
  await fs.writeFile(filePath, md, "utf-8");

  return Response.json({ ok: true, slug });
}

// PUT — actualiza un artículo existente (incluye publicar/despublicar).
export async function PUT(request: NextRequest) {
  if (!(await esAdmin())) {
    return new Response(null, { status: 403 });
  }

  const parsed = PutSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
      { status: 400 },
    );
  }
  const { slug, title, categoria, resumen, publicado, contenido } = parsed.data;

  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  let existente: matter.GrayMatterFile<string>;
  try {
    existente = matter(await fs.readFile(filePath, "utf-8"));
  } catch {
    return Response.json(
      { ok: false, error: "Artículo no encontrado" },
      { status: 404 },
    );
  }

  // Solo se sobrescriben los campos que vinieron (?? mantiene lo existente).
  const data = existente.data;
  const nuevoData = {
    title: title ?? data.title,
    date: data.date ?? hoyISO(),
    autor: data.autor ?? "FUNDIPRODE",
    categoria: categoria ?? data.categoria,
    imagen: data.imagen ?? IMAGEN_DEFECTO,
    resumen: resumen ?? data.resumen,
    publicado: publicado ?? data.publicado,
  };
  const contenidoFinal = contenido ?? existente.content;

  const md = matter.stringify(contenidoFinal, nuevoData);
  await fs.writeFile(filePath, md, "utf-8");

  return Response.json({ ok: true, slug });
}
