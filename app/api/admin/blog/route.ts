import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";
import { esAdmin } from "@/lib/admin";
import { slugify } from "@/lib/blog";

export const dynamic = "force-dynamic";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const IMAGEN_DEFECTO =
  "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png";

// Solo se aceptan slugs seguros (evita path traversal).
function slugSeguro(slug: string): string | null {
  return /^[a-z0-9-]+$/.test(slug) ? slug : null;
}

function hoyISO(): string {
  return new Date().toISOString().slice(0, 10);
}

// POST — crea un artículo nuevo.
export async function POST(request: NextRequest) {
  if (!(await esAdmin())) {
    return new Response(null, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Cuerpo inválido" }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  if (!title) {
    return Response.json({ ok: false, error: "Falta el título" }, { status: 400 });
  }

  const slug = slugify(title);
  const filePath = path.join(BLOG_DIR, `${slug}.md`);

  const md = matter.stringify(String(body.contenido ?? ""), {
    title,
    date: hoyISO(),
    autor: "FUNDIPRODE",
    categoria: String(body.categoria ?? "Novedades"),
    imagen: IMAGEN_DEFECTO,
    resumen: String(body.resumen ?? ""),
    publicado: body.publicado === true,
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

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Cuerpo inválido" }, { status: 400 });
  }

  const slug = slugSeguro(String(body.slug ?? ""));
  if (!slug) {
    return Response.json({ ok: false, error: "Slug inválido" }, { status: 400 });
  }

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

  const data = existente.data;
  const nuevoData = {
    title: body.title !== undefined ? String(body.title) : data.title,
    date: data.date ?? hoyISO(),
    autor: data.autor ?? "FUNDIPRODE",
    categoria:
      body.categoria !== undefined ? String(body.categoria) : data.categoria,
    imagen: data.imagen ?? IMAGEN_DEFECTO,
    resumen: body.resumen !== undefined ? String(body.resumen) : data.resumen,
    publicado:
      typeof body.publicado === "boolean" ? body.publicado : data.publicado,
  };
  const contenido =
    body.contenido !== undefined ? String(body.contenido) : existente.content;

  const md = matter.stringify(contenido, nuevoData);
  await fs.writeFile(filePath, md, "utf-8");

  return Response.json({ ok: true, slug });
}
