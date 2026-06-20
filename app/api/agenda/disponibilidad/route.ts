import { NextRequest } from "next/server"
import { MAX_CITAS_DIA, SLOTS_HORA } from "@/lib/agenda"
import { sql } from "@/lib/db"
import { origenBloqueado } from "@/lib/security"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  // Capa 3: solo control de origen (lectura, sin rate limit).
  const bloqueo = origenBloqueado(request)
  if (bloqueo) return bloqueo

  const { searchParams } = request.nextUrl
  const fecha = searchParams.get("fecha")   // YYYY-MM-DD → slots de ese día
  const mes = searchParams.get("mes")       // YYYY-MM → conteo de citas por día

  // ── Slots de una fecha concreta ─────────────────────────────────────────
  if (fecha) {
    const filas = await sql`
      select hora from appointments
      where fecha = ${fecha} and estado = 'confirmada'
    `
    const slotsOcupados = filas.map((f) => f.hora as string)
    return Response.json({
      slotsOcupados,
      slotsDisponibles: SLOTS_HORA.filter((s) => !slotsOcupados.includes(s)),
      totalCitas: slotsOcupados.length,
      diaLleno: slotsOcupados.length >= MAX_CITAS_DIA,
    })
  }

  // ── Conteo de citas por día de un mes ──────────────────────────────────
  if (mes) {
    const filas = await sql`
      select to_char(fecha, 'YYYY-MM-DD') as dia, count(*)::int as n
      from appointments
      where estado = 'confirmada' and to_char(fecha, 'YYYY-MM') = ${mes}
      group by fecha
    `
    const porDia: Record<string, number> = {}
    for (const f of filas) porDia[f.dia as string] = f.n as number
    return Response.json({ porDia })
  }

  return Response.json({ error: "Falta parámetro fecha o mes" }, { status: 400 })
}
