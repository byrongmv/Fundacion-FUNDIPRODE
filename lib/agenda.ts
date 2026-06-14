// Shared types and constants for the appointment system.
// This file is imported by both client components and server-side API routes.
// Do NOT import 'fs' or other Node.js-only modules here.

export const PROYECTOS_AGENDA = [
  {
    id: "derechos-en-linea",
    nombre: "Derechos en Línea",
    descripcion: "MOOCs interactivos sobre derechos ciudadanos del Ecuador.",
    icono: "⚖️",
  },
  {
    id: "escuela-itinerante",
    nombre: "Escuela Itinerante de Derechos",
    descripcion: "Formación jurídica presencial en comunidades rurales.",
    icono: "🏫",
  },
  {
    id: "mueve-emprende",
    nombre: "Mueve & Emprende",
    descripcion: "Emprendimiento, derechos laborales y cultura de paz.",
    icono: "💼",
  },
  {
    id: "yanapay-digital",
    nombre: "Yanapay Digital",
    descripcion: "Acceso digital a justicia para comunidades vulnerables.",
    icono: "📱",
  },
  {
    id: "consulta-general",
    nombre: "Consulta General FUNDIPRODE",
    descripcion: "Consulta libre sobre derechos o servicios de la fundación.",
    icono: "🏛️",
  },
] as const

export const SLOTS_HORA = [
  "10:00", "10:45", "11:30", "12:15", "13:00",
  "13:45", "14:30", "15:15", "16:00", "16:45", "17:15",
] as const

export const MAX_CITAS_DIA = 3

export type EstadoCita = "confirmada" | "cancelada"

export type Cita = {
  id: string
  proyecto: string
  proyectoNombre: string
  fecha: string       // YYYY-MM-DD
  hora: string        // HH:MM
  nombre: string
  correo: string
  whatsapp: string
  motivo: string
  estado: EstadoCita
  creadaEn: string    // ISO string
}

export type DatosAgenda = {
  citas: Cita[]
}

/** Formats a Date to YYYY-MM-DD in local time (avoids UTC offset issues). */
export function formatFecha(fecha: Date): string {
  const y = fecha.getFullYear()
  const m = String(fecha.getMonth() + 1).padStart(2, "0")
  const d = String(fecha.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

/** Formats a YYYY-MM-DD string to a long Spanish date string. */
export function formatFechaLarga(str: string): string {
  const [y, mo, d] = str.split("-").map(Number)
  const fecha = new Date(y, mo - 1, d)
  const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ]
  return `${dias[fecha.getDay()]}, ${d} de ${meses[mo - 1]} de ${y}`
}
