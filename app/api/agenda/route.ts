import { NextRequest } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import type { DatosAgenda, Cita } from "@/lib/agenda"
import { MAX_CITAS_DIA } from "@/lib/agenda"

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

async function guardarDatos(data: DatosAgenda): Promise<void> {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true })
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf-8")
}

export async function POST(request: NextRequest) {
  let body: Partial<Cita>
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false, error: "Cuerpo de la solicitud inválido" }, { status: 400 })
  }

  const { proyecto, proyectoNombre, fecha, hora, nombre, correo, whatsapp, motivo } = body

  // Validate required fields
  if (!proyecto || !proyectoNombre || !fecha || !hora || !nombre || !correo || !whatsapp || !motivo) {
    return Response.json({ ok: false, error: "Faltan campos requeridos" }, { status: 400 })
  }

  // Validate date format (YYYY-MM-DD)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return Response.json({ ok: false, error: "Formato de fecha inválido" }, { status: 400 })
  }

  // Read current state of appointments (re-read on every POST for race-condition resistance)
  const data = await leerDatos()
  const confirmadas = data.citas.filter((c) => c.estado === "confirmada")

  // Check: day not full
  const citasEseDia = confirmadas.filter((c) => c.fecha === fecha)
  if (citasEseDia.length >= MAX_CITAS_DIA) {
    return Response.json(
      { ok: false, error: "El día ya está completo. Por favor selecciona otro día.", tipo: "dia_lleno" },
      { status: 409 }
    )
  }

  // Check: slot not taken
  const slotOcupado = citasEseDia.some((c) => c.hora === hora)
  if (slotOcupado) {
    return Response.json(
      {
        ok: false,
        error: "Lo sentimos, ese horario acaba de ser reservado. Por favor selecciona otro.",
        tipo: "slot_ocupado",
      },
      { status: 409 }
    )
  }

  // Create new appointment
  const nuevaCita: Cita = {
    id: `cita_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    proyecto: proyecto!,
    proyectoNombre: proyectoNombre!,
    fecha: fecha!,
    hora: hora!,
    nombre: nombre!,
    correo: correo!,
    whatsapp: whatsapp!,
    motivo: motivo!,
    estado: "confirmada",
    creadaEn: new Date().toISOString(),
  }

  data.citas.push(nuevaCita)
  await guardarDatos(data)

  return Response.json({ ok: true, cita: nuevaCita })
}
