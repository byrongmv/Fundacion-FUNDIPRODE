import { NextRequest } from "next/server"
import type { Cita } from "@/lib/agenda"
import { MAX_CITAS_DIA } from "@/lib/agenda"
import { sql } from "@/lib/db"
import { origenBloqueado, rateLimited, getIp, UNA_HORA } from "@/lib/security"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  // Capa 3: rechaza orígenes no autorizados y limita a 10 reservas por IP/hora.
  const bloqueo = origenBloqueado(request)
  if (bloqueo) return bloqueo
  const limite = rateLimited(`agenda:${getIp(request)}`, 10, UNA_HORA)
  if (limite) return limite

  let body: Partial<Cita>
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false, error: "Cuerpo de la solicitud inválido" }, { status: 400 })
  }

  // proyectoNombre ya no se guarda: se deriva de `proyecto` (lib/agenda.ts).
  const { proyecto, fecha, hora, nombre, correo, whatsapp, motivo } = body

  if (!proyecto || !fecha || !hora || !nombre || !correo || !whatsapp || !motivo) {
    return Response.json({ ok: false, error: "Faltan campos requeridos" }, { status: 400 })
  }

  // Validate date format (YYYY-MM-DD)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return Response.json({ ok: false, error: "Formato de fecha inválido" }, { status: 400 })
  }

  // Check: día no lleno.
  // ponytail: conteo + insert no es atómico → en concurrencia alta podría
  // sobre-reservar 1 (mismo comportamiento que la versión JSON). Subir a una
  // transacción con lock solo si el cupo diario llega a importar de verdad.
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

  // El índice único parcial (uniq_slot_confirmado) rechaza un slot ya tomado,
  // incluso en una carrera entre dos reservas simultáneas.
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
