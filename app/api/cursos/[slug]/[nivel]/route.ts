import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { MODULOS_CURSO, NIVEL_GRATIS } from "@/lib/cursos";
import { esPremium } from "@/lib/acceso";

export const dynamic = "force-dynamic";

const CURSOS_DIR = path.join(process.cwd(), "private", "cursos");

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string; nivel: string }> },
) {
  const { slug, nivel } = await params;

  const modulo = MODULOS_CURSO[slug];
  if (!modulo) {
    return new Response("Módulo no encontrado", { status: 404 });
  }

  const n = Number(nivel);
  if (!Number.isInteger(n) || n < 1 || n > 4) {
    return new Response("Nivel inválido", { status: 400 });
  }

  // Niveles 2-4: solo premium/admin, verificado en el servidor.
  if (n > NIVEL_GRATIS && !(await esPremium())) {
    return new Response("Contenido Premium", { status: 403 });
  }

  // slug ya validado contra el mapa → la ruta es de confianza (sin traversal).
  const filePath = path.join(CURSOS_DIR, `${modulo.archivo}-nivel-${n}.html`);
  let html: string;
  try {
    html = await fs.readFile(filePath, "utf-8");
  } catch {
    return new Response("Archivo no encontrado", { status: 404 });
  }

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store", // no cachear contenido premium
    },
  });
}
