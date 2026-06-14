"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { PROYECTOS_AGENDA, SLOTS_HORA, MAX_CITAS_DIA, formatFecha, formatFechaLarga } from "@/lib/agenda"

/* ─── Types ─────────────────────────────────────────────────────────────── */
type Paso = 1 | 2 | 3 | 4 | 5

const MESES_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
]
const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function getDiasMes(año: number, mes: number): (Date | null)[] {
  const primero = new Date(año, mes, 1)
  const totalDias = new Date(año, mes + 1, 0).getDate()
  // Monday-first: Sun=0 → 6, Mon=1 → 0, …, Sat=6 → 5
  const offset = (primero.getDay() + 6) % 7
  const dias: (Date | null)[] = []
  for (let i = 0; i < offset; i++) dias.push(null)
  for (let d = 1; d <= totalDias; d++) dias.push(new Date(año, mes, d))
  return dias
}

function mananaFecha(): Date {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(0, 0, 0, 0)
  return d
}

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function Stepper({ paso }: { paso: Paso }) {
  const steps = ["Proyecto", "Fecha", "Hora", "Datos", "Confirmar"]
  return (
    <div className="flex items-start justify-between mb-8 px-2">
      {steps.map((label, i) => {
        const n = i + 1
        const done = paso > n
        const active = paso === n
        return (
          <div key={n} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${done ? "bg-emerald-600 text-white"
                  : active ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                  : "bg-gray-100 text-gray-400"}`}
              >
                {done ? "✓" : n}
              </div>
              <span className={`text-xs hidden sm:block font-medium transition-colors ${active || done ? "text-emerald-700" : "text-gray-400"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-1 mb-4 sm:mb-5 transition-all duration-300 ${done ? "bg-emerald-400" : "bg-gray-200"}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

interface CalendarioProps {
  año: number
  mes: number
  fechaSeleccionada: string
  ocupacion: Record<string, number>
  onSelectFecha: (fecha: string) => void
  manana: Date
}

function Calendario({ año, mes, fechaSeleccionada, ocupacion, onSelectFecha, manana }: CalendarioProps) {
  const dias = getDiasMes(año, mes)
  return (
    <div className="bg-gray-50 rounded-2xl p-4">
      <p className="text-sm font-bold text-gray-900 text-center mb-4">
        {MESES_ES[mes]} {año}
      </p>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DIAS_SEMANA.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {dias.map((dia, idx) => {
          if (!dia) return <div key={`e-${idx}`} className="py-2" />

          const fechaStr = formatFecha(dia)
          const esDomingo = dia.getDay() === 0
          const esPasado = dia < manana
          const citasEseDia = ocupacion[fechaStr] ?? 0
          const diaLleno = citasEseDia >= MAX_CITAS_DIA
          const seleccionado = fechaStr === fechaSeleccionada
          const disabled = esDomingo || esPasado || diaLleno

          let cls =
            "text-center py-2 text-sm rounded-lg transition-all duration-150 leading-none "
          if (seleccionado) {
            cls += "bg-emerald-600 text-white font-bold shadow-md"
          } else if (disabled) {
            cls += "text-gray-300 cursor-not-allowed"
            if (diaLleno) cls += " bg-red-50 line-through text-red-300"
          } else {
            cls +=
              "text-gray-700 hover:bg-emerald-100 hover:text-emerald-800 cursor-pointer font-medium"
          }

          return (
            <button
              key={fechaStr}
              type="button"
              disabled={disabled}
              onClick={() => onSelectFecha(fechaStr)}
              className={cls}
              title={
                diaLleno ? "Día completo"
                : esDomingo ? "No disponible"
                : esPasado ? "Fecha pasada"
                : undefined
              }
            >
              {dia.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function AgendaForm() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [paso, setPaso] = useState<Paso>(1)

  // Form data
  const [proyectoId, setProyectoId] = useState("")
  const [proyectoNombre, setProyectoNombre] = useState("")
  const [fecha, setFecha] = useState("")
  const [hora, setHora] = useState("")
  const [nombre, setNombre] = useState("")
  const [correo, setCorreo] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [motivo, setMotivo] = useState("")
  const [acepta, setAcepta] = useState(false)
  const [errores, setErrores] = useState<Record<string, string>>({})

  // Calendar
  const mesHoy = new Date()
  const [mesVisible, setMesVisible] = useState(
    () => new Date(mesHoy.getFullYear(), mesHoy.getMonth(), 1)
  )
  const mesMinimo = new Date(mesHoy.getFullYear(), mesHoy.getMonth(), 1)
  const [ocupacion, setOcupacion] = useState<Record<string, number>>({})
  const [loadingOcupacion, setLoadingOcupacion] = useState(false)

  // Slots
  const [slotsOcupados, setSlotsOcupados] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  // Submit
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const manana = mananaFecha()

  // Pre-select project from URL param
  useEffect(() => {
    const param = searchParams.get("proyecto")
    if (param) {
      const found = PROYECTOS_AGENDA.find((p) => p.id === param)
      if (found) {
        setProyectoId(found.id)
        setProyectoNombre(found.nombre)
        setPaso(2)
      }
    }
  }, [searchParams])

  // Fetch month occupancy
  const fetchOcupacion = useCallback(async (mes: Date) => {
    setLoadingOcupacion(true)
    const mesStr = `${mes.getFullYear()}-${String(mes.getMonth() + 1).padStart(2, "0")}`
    try {
      const res = await fetch(`/api/agenda/disponibilidad?mes=${mesStr}`)
      if (res.ok) {
        const data = await res.json()
        setOcupacion((prev) => ({ ...prev, ...data.porDia }))
      }
    } finally {
      setLoadingOcupacion(false)
    }
  }, [])

  // Fetch when entering step 2 or changing month
  useEffect(() => {
    if (paso === 2) {
      fetchOcupacion(mesVisible)
    }
  }, [paso, mesVisible, fetchOcupacion])

  // Fetch slots when a date is selected
  const fetchSlots = useCallback(async (fechaStr: string) => {
    setLoadingSlots(true)
    setSlotsOcupados([])
    try {
      const res = await fetch(`/api/agenda/disponibilidad?fecha=${fechaStr}`)
      if (res.ok) {
        const data = await res.json()
        setSlotsOcupados(data.slotsOcupados ?? [])
      }
    } finally {
      setLoadingSlots(false)
    }
  }, [])

  const handleSelectFecha = (fechaStr: string) => {
    setFecha(fechaStr)
    setHora("")
    fetchSlots(fechaStr)
    setPaso(3)
  }

  const handleSelectHora = (h: string) => {
    setHora(h)
    setPaso(4)
  }

  const validarPaso4 = (): boolean => {
    const errs: Record<string, string> = {}
    if (!nombre.trim()) errs.nombre = "El nombre es requerido"
    if (!correo.trim()) errs.correo = "El correo es requerido"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) errs.correo = "Correo inválido"
    if (!whatsapp.trim()) errs.whatsapp = "El WhatsApp es requerido"
    else if (!/^\+?[\d\s\-]{7,15}$/.test(whatsapp)) errs.whatsapp = "Número inválido"
    if (!motivo.trim()) errs.motivo = "El motivo es requerido"
    if (!acepta) errs.acepta = "Debes aceptar el tratamiento de datos"
    setErrores(errs)
    return Object.keys(errs).length === 0
  }

  const handleConfirmar = async () => {
    setSubmitting(true)
    setSubmitError("")

    try {
      const res = await fetch("/api/agenda", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          proyecto: proyectoId,
          proyectoNombre,
          fecha,
          hora,
          nombre,
          correo,
          whatsapp,
          motivo,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        setSubmitError(data.error ?? "Error al confirmar la cita. Por favor intenta de nuevo.")
        if (data.tipo === "slot_ocupado") {
          setTimeout(() => {
            setHora("")
            setPaso(3)
            fetchSlots(fecha)
            setSubmitError("")
          }, 2500)
        }
        return
      }

      // Open WhatsApp to FUNDIPRODE (triggered by user click → won't be blocked)
      const fechaLarga = formatFechaLarga(fecha)
      const msgFundiprode = encodeURIComponent(
        `🗓 NUEVA CITA AGENDADA - FUNDIPRODE\n` +
        `Proyecto: ${proyectoNombre}\n` +
        `Fecha: ${fechaLarga}\n` +
        `Hora: ${hora}\n` +
        `Cliente: ${nombre}\n` +
        `WhatsApp cliente: ${whatsapp}\n` +
        `Correo cliente: ${correo}\n` +
        `Motivo: ${motivo}`
      )
      window.open(`https://wa.me/593995158295?text=${msgFundiprode}`, "_blank", "noopener,noreferrer")

      // Navigate to confirmation page
      const params = new URLSearchParams({
        proyecto: proyectoNombre,
        fecha,
        hora,
        nombre,
        correo,
        whatsapp,
        motivo,
      })
      router.push(`/agenda/confirmacion?${params.toString()}`)
    } catch {
      setSubmitError("Error de conexión. Por favor intenta de nuevo.")
    } finally {
      setSubmitting(false)
    }
  }

  /* ── Render helpers ─────────────────────────────────────────────────── */

  function renderPaso1() {
    return (
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Selecciona el proyecto</h2>
        <p className="text-gray-500 text-sm mb-6">¿Sobre qué proyecto quieres agendar tu consulta?</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {PROYECTOS_AGENDA.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setProyectoId(p.id)
                setProyectoNombre(p.nombre)
                setPaso(2)
              }}
              className={`text-left p-4 rounded-2xl border-2 transition-all duration-200 hover:shadow-md
                ${proyectoId === p.id
                  ? "border-emerald-500 bg-emerald-50 shadow-md"
                  : "border-gray-200 hover:border-emerald-300 bg-white"}`}
            >
              <div className="text-3xl mb-2">{p.icono}</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{p.nombre}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{p.descripcion}</p>
            </button>
          ))}
        </div>
      </div>
    )
  }

  function renderPaso2() {
    const mesStr = `${mesVisible.getFullYear()}-${String(mesVisible.getMonth() + 1).padStart(2, "0")}`
    const puedeIrAtras =
      mesVisible.getFullYear() > mesMinimo.getFullYear() ||
      mesVisible.getMonth() > mesMinimo.getMonth()

    return (
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Selecciona la fecha</h2>
        <p className="text-gray-500 text-sm mb-1">
          Disponible de lunes a sábado, con al menos 1 día de anticipación.
        </p>
        <div className="flex items-center gap-2 mb-4 text-xs text-gray-400">
          <span className="w-4 h-4 rounded bg-red-50 border border-red-200 inline-block" />
          <span>Día completo</span>
          <span className="w-4 h-4 rounded bg-emerald-600 inline-block ml-3" />
          <span>Seleccionado</span>
        </div>

        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => setMesVisible(new Date(mesVisible.getFullYear(), mesVisible.getMonth() - 1, 1))}
            disabled={!puedeIrAtras}
            className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ←
          </button>
          <span className="text-sm font-semibold text-gray-700">
            {MESES_ES[mesVisible.getMonth()]} {mesVisible.getFullYear()}
          </span>
          <button
            type="button"
            onClick={() => setMesVisible(new Date(mesVisible.getFullYear(), mesVisible.getMonth() + 1, 1))}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            →
          </button>
        </div>

        {loadingOcupacion ? (
          <div className="text-center py-8 text-gray-400 text-sm">Cargando disponibilidad…</div>
        ) : (
          <Calendario
            año={mesVisible.getFullYear()}
            mes={mesVisible.getMonth()}
            fechaSeleccionada={fecha}
            ocupacion={ocupacion}
            onSelectFecha={handleSelectFecha}
            manana={manana}
          />
        )}

        <button
          type="button"
          onClick={() => setPaso(1)}
          className="mt-6 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          ← Cambiar proyecto
        </button>
      </div>
    )
  }

  function renderPaso3() {
    return (
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Selecciona la hora</h2>
        <p className="text-gray-500 text-sm mb-1">
          Fecha seleccionada:{" "}
          <strong className="text-emerald-700">{formatFechaLarga(fecha)}</strong>
        </p>
        <p className="text-gray-400 text-xs mb-6">Cada cita tiene duración de 45 minutos.</p>

        {loadingSlots ? (
          <div className="text-center py-8 text-gray-400 text-sm">Verificando disponibilidad…</div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {SLOTS_HORA.map((slot) => {
              const ocupado = slotsOcupados.includes(slot)
              const seleccionado = slot === hora
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={ocupado}
                  onClick={() => handleSelectHora(slot)}
                  className={`py-3 rounded-xl text-sm font-semibold transition-all duration-200
                    ${seleccionado
                      ? "bg-emerald-600 text-white shadow-md"
                      : ocupado
                      ? "bg-gray-100 text-gray-300 cursor-not-allowed line-through"
                      : "bg-white border-2 border-gray-200 text-gray-700 hover:border-emerald-400 hover:bg-emerald-50 hover:scale-105"
                    }`}
                >
                  {slot}
                  {ocupado && <span className="block text-xs font-normal mt-0.5">Ocupado</span>}
                </button>
              )
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setPaso(2)}
          className="mt-6 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          ← Cambiar fecha
        </button>
      </div>
    )
  }

  function renderPaso4() {
    const inputCls = (field: string) =>
      `w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors ${
        errores[field]
          ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400"
          : "border-gray-300 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400"
      }`

    return (
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Tus datos de contacto</h2>
        <p className="text-gray-500 text-sm mb-6">
          Cita para el{" "}
          <strong className="text-emerald-700">{formatFechaLarga(fecha)}</strong> a las{" "}
          <strong className="text-emerald-700">{hora}</strong>
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Nombre completo <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. María Pérez"
              className={inputCls("nombre")}
            />
            {errores.nombre && <p className="text-red-500 text-xs mt-1">{errores.nombre}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Correo electrónico <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="correo@ejemplo.com"
              className={inputCls("correo")}
            />
            {errores.correo && <p className="text-red-500 text-xs mt-1">{errores.correo}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Número de WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+593 9XX XXX XXX"
              className={inputCls("whatsapp")}
            />
            {errores.whatsapp && <p className="text-red-500 text-xs mt-1">{errores.whatsapp}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Motivo de la consulta <span className="text-red-500">*</span>
            </label>
            <textarea
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Describe brevemente tu consulta o pregunta principal…"
              rows={3}
              className={inputCls("motivo") + " resize-none"}
            />
            {errores.motivo && <p className="text-red-500 text-xs mt-1">{errores.motivo}</p>}
          </div>

          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={acepta}
                onChange={(e) => setAcepta(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-400"
              />
              <span className="text-xs text-gray-600 leading-relaxed">
                Acepto que mis datos sean usados únicamente para coordinar esta cita con FUNDIPRODE.
              </span>
            </label>
            {errores.acepta && <p className="text-red-500 text-xs mt-1">{errores.acepta}</p>}
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            type="button"
            onClick={() => setPaso(3)}
            className="flex-1 py-3 rounded-full border-2 border-gray-300 text-gray-600 text-sm font-semibold hover:border-gray-400 transition-all duration-200"
          >
            ← Atrás
          </button>
          <button
            type="button"
            onClick={() => {
              if (validarPaso4()) setPaso(5)
            }}
            className="flex-2 flex-grow py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95 shadow-md"
          >
            Ver resumen →
          </button>
        </div>
      </div>
    )
  }

  function renderPaso5() {
    return (
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Resumen de tu cita</h2>
        <p className="text-gray-500 text-sm mb-6">Revisa los datos antes de confirmar.</p>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/60 border border-emerald-200 rounded-2xl p-5 space-y-3 mb-6">
          {[
            { label: "Proyecto", value: proyectoNombre },
            { label: "Fecha", value: formatFechaLarga(fecha) },
            { label: "Hora", value: hora },
            { label: "Nombre", value: nombre },
            { label: "Correo", value: correo },
            { label: "WhatsApp", value: whatsapp },
            { label: "Motivo", value: motivo },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide w-20 flex-shrink-0">
                {label}
              </span>
              <span className="text-sm text-gray-800 leading-relaxed">{value}</span>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-blue-800 text-xs leading-relaxed">
            <strong>📋 Al confirmar:</strong> Se abrirá WhatsApp para notificar a FUNDIPRODE.
            En la página siguiente podrás también enviar confirmación a tu correo y WhatsApp.
          </p>
        </div>

        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
            <p className="text-red-700 text-sm">{submitError}</p>
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPaso(4)}
            className="flex-1 py-3 rounded-full border-2 border-gray-300 text-gray-600 text-sm font-semibold hover:border-gray-400 transition-all duration-200"
          >
            ← Editar datos
          </button>
          <button
            type="button"
            onClick={handleConfirmar}
            disabled={submitting}
            className="flex-grow flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {submitting ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Confirmando…
              </>
            ) : (
              "✅ Confirmar Cita"
            )}
          </button>
        </div>
      </div>
    )
  }

  /* ── Render ──────────────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="text-emerald-700 hover:text-emerald-900 text-sm transition-colors">
            ← Volver al inicio
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-4 mb-1 tracking-tight">
            Agendar Cita
          </h1>
          <p className="text-gray-500 text-sm">
            FUNDIPRODE · Lunes a Sábado · 10:00 – 18:00
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8">
          <Stepper paso={paso} />

          {paso === 1 && renderPaso1()}
          {paso === 2 && renderPaso2()}
          {paso === 3 && renderPaso3()}
          {paso === 4 && renderPaso4()}
          {paso === 5 && renderPaso5()}
        </div>
      </div>
    </div>
  )
}
