import { NextRequest } from "next/server"
import { z } from "zod"
import { MAX_CITAS_DIA, SLOTS_HORA } from "@/lib/agenda"
import { sql } from "@/lib/db"
import { origenBloqueado, rateLimited, getIp, UNA_HORA } from "@/lib/security"

export const dynamic = "force-dynamic"

const CitaSchema = z.object({
  proyecto: z.string().trim().min(1).max(60),
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Formato de fecha inválido"),
  hora: z.enum(SLOTS_HORA, { message: "Hora no válida" }),
  nombre: z.string().trim().min(1, "El nombre es obligatorio").max(120),
  correo: z.string().trim().email("El correo no es válido"),
  whatsapp: z.string().trim().regex(/^\+?\d{7,15}$/, "WhatsApp no válido"),
  motivo: z.string().trim().min(1, "El motivo es obligatorio").max(500),
})

export async function POST(request: NextRequest) {
  // Capa 3: rechaza orígenes no autorizados y limita a 10 reservas por IP/hora.
  const bloqueo = origenBloqueado(request)
  if (bloqueo) return bloqueo
  const limite = rateLimited(`agenda:${getIp(request)}`, 10, UNA_HORA)
  if (limite) return limite

  // Capa 5: validación estricta con Zod (incluye hora ∈ SLOTS_HORA).
  const parsed = CitaSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
      { status: 400 },
    )
  }
  const { proyecto, fecha, hora, nombre, correo, whatsapp, motivo } = parsed.data

  // Check: día no lleno.
  // ponytail: conteo + insert no es atómico → en concurrencia alta podría
  // sobre-reservar 1. El choque de slot SÍ es a prueba de carreras (índice único).
  const [{ total }] = await sql`
    select count(*)::int as total
    from appointments
    where fecha = ${fecha} and estado = 'confirmada'
  `
  if (total >= MAX_CITAS_DIA) {
    return Response.json(
      { ok: false, error: "El día ya está completo. Por favor selecciona otro día.", tipo: "dia_lleno" },
      { status: 409 }
    )
  }

  // El índice único parcial (uniq_slot_confirmado) rechaza un slot ya tomado.
  try {
    const filas = await sql`
      insert into appointments (proyecto, fecha, hora, nombre, correo, whatsapp, motivo, estado)
      values (${proyecto}, ${fecha}, ${hora}, ${nombre}, ${correo}, ${whatsapp}, ${motivo}, 'confirmada')
      returning id, proyecto, fecha, hora, nombre, correo, whatsapp, motivo, estado, creada_en
    `
    return Response.json({ ok: true, cita: filas[0] })
  } catch (err) {
    // 23505 = unique_violation → el slot acaba de ser reservado.
    if ((err as { code?: string }).code === "23505") {
      return Response.json(
        {
          ok: false,
          error: "Lo sentimos, ese horario acaba de ser reservado. Por favor selecciona otro.",
          tipo: "slot_ocupado",
        },
        { status: 409 }
      )
    }
    throw err
  }
}
