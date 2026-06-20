import { NextRequest } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { origenBloqueado, rateLimited, getIp, UNA_HORA } from "@/lib/security";

export const dynamic = "force-dynamic";

const DonanteSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio").max(120),
  correo: z.string().trim().email("El correo no es válido"),
  telefono: z.string().trim().max(30).optional().default(""),
  mensaje: z.string().trim().max(1000).optional().default(""),
  acepta: z.literal(true, { message: "Falta el consentimiento" }),
});

export async function POST(request: NextRequest) {
  // Capa 3: rechaza orígenes no autorizados y limita a 5 envíos por IP/hora.
  const bloqueo = origenBloqueado(request);
  if (bloqueo) return bloqueo;
  const limite = rateLimited(`donantes:${getIp(request)}`, 5, UNA_HORA);
  if (limite) return limite;

  // Capa 5: validación estricta con Zod (corta payloads y datos mal formados).
  const parsed = DonanteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
      { status: 400 },
    );
  }
  const { nombre, correo, telefono, mensaje, acepta } = parsed.data;

  // consentimiento = acepta (Zod garantiza que es true); se sella la fecha.
  const filas = await sql`
    insert into donors (nombre, correo, telefono, mensaje, consentimiento, consentimiento_en)
    values (${nombre}, ${correo}, ${telefono || null}, ${mensaje || null}, ${acepta}, now())
    returning id, nombre, correo, telefono, mensaje, creada_en
  `;

  return Response.json({ ok: true, donante: filas[0] });
}
