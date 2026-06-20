import { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import {
  type RegistroProgreso,
  leerProgresoUsuario,
  insertarProgreso,
} from "@/lib/progreso";

export const dynamic = "force-dynamic";

// GET /api/progreso — registros del usuario autenticado.
// El userId se toma de la sesión de Clerk (auth()), nunca del cliente, para
// que nadie pueda leer el progreso de otra persona.
export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ ok: false, error: "No autenticado" }, { status: 401 });
  }

  const registros = await leerProgresoUsuario(userId);
  return Response.json({ ok: true, registros });
}

// POST /api/progreso — registra un nuevo intento del usuario autenticado.
// El userId proviene SIEMPRE de auth() (se ignora cualquier userId del body).
export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ ok: false, error: "No autenticado" }, { status: 401 });
  }

  let body: Partial<RegistroProgreso>;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Cuerpo de la solicitud inválido" },
      { status: 400 },
    );
  }

  const { modulo, tipo, nivel, puntaje, totalPreguntas } = body;

  // Validación de campos requeridos
  if (
    !modulo ||
    !tipo ||
    typeof nivel !== "number" ||
    typeof puntaje !== "number" ||
    typeof totalPreguntas !== "number"
  ) {
    return Response.json(
      { ok: false, error: "Faltan campos requeridos o tienen tipo inválido" },
      { status: 400 },
    );
  }

  // respuestasCorrectas: usa el valor del cliente si vino; si no, lo deriva.
  const respuestasCorrectas =
    typeof body.respuestasCorrectas === "number"
      ? body.respuestasCorrectas
      : Math.round((puntaje / 100) * totalPreguntas);

  const registro = await insertarProgreso({
    userId,
    modulo,
    tipo,
    nivel,
    puntaje,
    totalPreguntas,
    respuestasCorrectas,
    completado: typeof body.completado === "boolean" ? body.completado : true,
  });

  return Response.json({ ok: true, registro });
}
