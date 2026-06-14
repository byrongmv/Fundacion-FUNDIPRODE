import { Suspense } from "react"
import AgendaForm from "./AgendaForm"

export const metadata = {
  title: "Agendar Cita | FUNDIPRODE",
  description: "Agenda una cita de consulta con el equipo de FUNDIPRODE.",
}

export default function AgendaPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 text-sm">Cargando agenda…</p>
          </div>
        </div>
      }
    >
      <AgendaForm />
    </Suspense>
  )
}
