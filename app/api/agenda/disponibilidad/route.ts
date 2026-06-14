import { NextRequest } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import type { DatosAgenda } from "@/lib/agenda"
import { MAX_CITAS_DIA, SLOTS_HORA } from "@/lib/agenda"

export const dynamic = "force-dynamic"

const DATA_PATH = path.join(process.cwd(), "data", "citas.json")

async function leerDatos(): Promise<DatosAgenda> {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf-8")
    return JSON.parse(raw)
  } catch {
    return { citas: [] }
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const fecha = searchParams.get("fecha")   // YYYY-MM-DD → slots for that day
  const mes = searchParams.get("mes")       // YYYY-MM → citas count per day

  const data = await leerDatos()
  const confirmadas = data.citas.filter((c) => c.estado === "confirmada")

  // ── Slots for a specific date ───────────────────────────────────────────
  if (fecha) {
    const citasEseDia = confirmadas.filter((c) => c.fecha === fecha)
    const slotsOcupados = citasEseDia.map((c) => c.hora)
    return Response.json({
      slotsOcupados,
      slotsDisponibles: SLOTS_HORA.filter((s) => !slotsOcupados.includes(s)),
      totalCitas: citasEseDia.length,
      diaLleno: citasEseDia.length >= MAX_CITAS_DIA,
    })
  }

  // ── Citas count per day for a given month ──────────────────────────────
  if (mes) {
    const citasMes = confirmadas.filter((c) => c.fecha.startsWith(mes))
    const porDia: Record<string, number> = {}
    for (const cita of citasMes) {
      porDia[cita.fecha] = (porDia[cita.fecha] || 0) + 1
    }
    return Response.json({ porDia })
  }

  return Response.json({ error: "Falta parámetro fecha o mes" }, { status: 400 })
}
