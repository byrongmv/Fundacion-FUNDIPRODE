"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { formatFechaLarga } from "@/lib/agenda"

export default function ConfirmacionContent() {
  const sp = useSearchParams()

  const proyecto = sp.get("proyecto") ?? ""
  const fecha = sp.get("fecha") ?? ""
  const hora = sp.get("hora") ?? ""
  const nombre = sp.get("nombre") ?? ""
  const correo = sp.get("correo") ?? ""
  const whatsapp = sp.get("whatsapp") ?? ""
  const motivo = sp.get("motivo") ?? ""

  const fechaLarga = fecha ? formatFechaLarga(fecha) : ""

  // WA message to client
  const msgCliente = encodeURIComponent(
    `✅ Cita confirmada con FUNDIPRODE\n` +
    `Proyecto: ${proyecto}\n` +
    `Fecha: ${fechaLarga}\n` +
    `Hora: ${hora}\n` +
    `Si necesitas reagendar escríbenos: +593995158295\n` +
    `o al correo: fundiprode@outlook.com`
  )

  // mailto to FUNDIPRODE
  const mailFundiprodeBody = encodeURIComponent(
    `NUEVA CITA AGENDADA - FUNDIPRODE\n\n` +
    `Proyecto: ${proyecto}\n` +
    `Fecha: ${fechaLarga}\n` +
    `Hora: ${hora}\n` +
    `Cliente: ${nombre}\n` +
    `WhatsApp cliente: ${whatsapp}\n` +
    `Correo cliente: ${correo}\n` +
    `Motivo: ${motivo}`
  )
  const mailFundiprode =
    `mailto:fundiprode@outlook.com` +
    `?subject=${encodeURIComponent(`Nueva cita agendada - ${nombre}`)}` +
    `&body=${mailFundiprodeBody}`

  // mailto to client
  const mailClienteBody = encodeURIComponent(
    `Hola ${nombre},\n\n` +
    `Tu cita con FUNDIPRODE ha sido confirmada.\n\n` +
    `Proyecto: ${proyecto}\n` +
    `Fecha: ${fechaLarga}\n` +
    `Hora: ${hora}\n\n` +
    `Si necesitas reagendar, escríbenos a +593995158295 o a fundiprode@outlook.com.\n\n` +
    `¡Hasta pronto!\nEquipo FUNDIPRODE`
  )
  const mailCliente =
    `mailto:${encodeURIComponent(correo)}` +
    `?subject=${encodeURIComponent("Confirmación de tu cita con FUNDIPRODE")}` +
    `&body=${mailClienteBody}`

  const waClienteNum = whatsapp.replace(/[^0-9]/g, "")

  if (!proyecto || !fecha || !hora) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md">
          <div className="text-5xl mb-4">❓</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Sin datos de cita</h1>
          <p className="text-gray-500 text-sm mb-6">
            No se encontraron los datos de confirmación. Por favor agenda una cita.
          </p>
          <Link
            href="/agenda"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105"
          >
            Ir a Agenda
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50 py-10 px-4">
      <div className="max-w-xl mx-auto">

        {/* Success header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
            ¡Cita Confirmada!
          </h1>
          <p className="text-gray-500 text-sm">
            Tu cita ha sido agendada exitosamente con FUNDIPRODE.
          </p>
        </div>

        {/* Summary card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-6">
          <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs">📋</span>
            Detalles de tu cita
          </h2>
          <div className="space-y-3 divide-y divide-gray-100">
            {[
              { label: "Proyecto", value: proyecto, icon: "🎯" },
              { label: "Fecha", value: fechaLarga, icon: "📅" },
              { label: "Hora", value: hora, icon: "🕐" },
              { label: "Nombre", value: nombre, icon: "👤" },
              { label: "Correo", value: correo, icon: "✉️" },
              { label: "WhatsApp", value: whatsapp, icon: "📱" },
            ].map(({ label, value, icon }) => (
              <div key={label} className="flex items-start gap-3 pt-3 first:pt-0">
                <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
                  <p className="text-sm text-gray-800 font-medium leading-relaxed">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notification buttons */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-6">
          <h2 className="text-base font-bold text-gray-900 mb-2">Enviar notificaciones</h2>
          <p className="text-gray-500 text-xs mb-5 leading-relaxed">
            Usa los botones para enviar los detalles de tu cita. La notificación a FUNDIPRODE por WhatsApp ya fue enviada al confirmar.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* WA to FUNDIPRODE */}
            <a
              href={`https://wa.me/593995158295?text=${encodeURIComponent(
                `🗓 NUEVA CITA AGENDADA - FUNDIPRODE\n` +
                `Proyecto: ${proyecto}\n` +
                `Fecha: ${fechaLarga}\n` +
                `Hora: ${hora}\n` +
                `Cliente: ${nombre}\n` +
                `WhatsApp cliente: ${whatsapp}\n` +
                `Correo cliente: ${correo}\n` +
                `Motivo: ${motivo}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-all hover:scale-105 active:scale-95"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WA a FUNDIPRODE
            </a>

            {/* Mailto to FUNDIPRODE */}
            <a
              href={mailFundiprode}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold transition-all hover:scale-105 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Correo a FUNDIPRODE
            </a>
          </div>

          <div className="mt-4 bg-yellow-50 border border-yellow-400 rounded-xl p-4">
            <p className="text-yellow-800 text-xs leading-relaxed">
              <strong>⚠️ Importante:</strong> Para garantizar la confirmación de tu cita, debes enviar la notificación a FUNDIPRODE usando al menos uno de los botones de arriba. Sin esta notificación, FUNDIPRODE no podrá verificar ni asegurar que tu cita quede registrada.
            </p>
          </div>
        </div>

        {/* Footer nav */}
        <div className="text-center space-y-3">
          <Link
            href="/agenda"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 active:scale-95 shadow-md"
          >
            Agendar otra cita
          </Link>
          <div>
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
