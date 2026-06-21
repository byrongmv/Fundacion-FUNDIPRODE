import { NextRequest } from "next/server";
import { esPremium } from "@/lib/acceso";

export const dynamic = "force-dynamic";

type NivelFull = { id: number; casos: { dilema?: unknown }[] };

// Registro server-side: slug → módulo de datos full (con casos). Solo estos slugs.
const JUEGOS: Record<string, () => Promise<{ NIVELES: NivelFull[]; CATEGORIA: string }>> = {
  ciberseguridad:   () => import("@/data/ciberseguridad"),
  nna:              () => import("@/data/nna"),
  "genero-laboral": () => import("@/data/genero-laboral"),
  ambiental:        () => import("@/data/ambiental"),
  mecanismos:       () => import("@/data/mecanismos"),
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const loader = JUEGOS[slug];
  if (!loader) {
    return Response.json({ error: "Juego no encontrado" }, { status: 404 });
  }

  const premium = await esPremium();
  const mod = await loader();

  const niveles = mod.NIVELES.map((nv) => {
    const accesible = nv.id === 1 || premium; // nivel 1 libre; 2-4 premium
    return {
      ...nv,
      premium: nv.id > 1,
      numCasos: nv.casos.length,
      tieneDilema: nv.casos.some((c) => c.dilema),
      casos: accesible ? nv.casos : null, // contenido premium retenido server-side
    };
  });

  return Response.json(
    { categoria: mod.CATEGORIA, niveles },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
