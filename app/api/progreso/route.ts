import { NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import {
  type RegistroProgreso,
  leerTodoProgreso,
  guardarTodoProgreso,
} from "@/lib/progreso";

export const dynamic = "force-dynamic";

// GET /api/progreso — devuelve los registros del usuario autenticado.
// El userId se toma de la sesión de Clerk (auth()), nunca del cliente, para
// que nadie pueda leer el progreso de otra persona.
export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ ok: false, error: "No autenticado" }, { status: 401 });
  }

  const data = await leerTodoProgreso();
  const registros = data.filter((r) => r.userId === userId);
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

  const data = await leerTodoProgreso();

  // ¿Ya hay registros para este userId + modulo + nivel?
  const previos = data.filter(
    (r) => r.userId === userId && r.modulo === modulo && r.nivel === nivel,
  );
  const intento =
    previos.length === 0 ? 1 : Math.max(...previos.map((r) => r.intento)) + 1;

  // respuestasCorrectas: usa el valor del cliente si vino; si no, lo deriva.
  const respuestasCorrectas =
    typeof body.respuestasCorrectas === "number"
      ? body.respuestasCorrectas
      : Math.round((puntaje / 100) * totalPreguntas);

  const registro: RegistroProgreso = {
    userId,
    modulo,
    tipo,
    nivel,
    intento,
    puntaje,
    totalPreguntas,
    respuestasCorrectas,
    completado: typeof body.completado === "boolean" ? body.completado : true,
    fecha: new Date().toISOString(),
  };

  data.push(registro);
  await guardarTodoProgreso(data);

  return Response.json({ ok: true, registro });
}
