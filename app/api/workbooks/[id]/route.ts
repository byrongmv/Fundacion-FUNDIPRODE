import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { WORKBOOKS_PREMIUM } from "@/lib/workbooks";
import { esPremium } from "@/lib/acceso";

export const dynamic = "force-dynamic";

const WORKBOOKS_DIR = path.join(process.cwd(), "private", "workbooks");

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const wb = WORKBOOKS_PREMIUM[id];
  if (!wb) {
    return new Response("Workbook no encontrado", { status: 404 });
  }

  // Todos los del mapa son premium → verificación server-side.
  if (!(await esPremium())) {
    return new Response("Contenido Premium", { status: 403 });
  }

  // id ya validado contra el mapa → ruta de confianza (sin traversal).
  const filePath = path.join(WORKBOOKS_DIR, wb.archivo);
  let pdf: Buffer;
  try {
    pdf = await fs.readFile(filePath);
  } catch {
    return new Response("Archivo no encontrado", { status: 404 });
  }

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${wb.archivo}"`,
      "Cache-Control": "private, no-store", // no cachear contenido premium
    },
  });
}
