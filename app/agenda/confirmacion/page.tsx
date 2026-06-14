import { Suspense } from "react"
import ConfirmacionContent from "./ConfirmacionContent"

export const metadata = {
  title: "Cita Confirmada | FUNDIPRODE",
  description: "Tu cita con FUNDIPRODE ha sido confirmada exitosamente.",
}

export default function ConfirmacionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 text-sm">Cargando confirmación…</p>
          </div>
        </div>
      }
    >
      <ConfirmacionContent />
    </Suspense>
  )
}
