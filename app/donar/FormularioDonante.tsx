"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, CreditCard } from "lucide-react";

// WhatsApp para coordinar la donación (botón de la pantalla de confirmación).
const WHATSAPP_COORDINAR =
  "https://wa.me/593995158295?text=Hola%2C+me+registré+como+Donante+Pionero+y+quiero+coordinar+mi+donación";
// Enlace de pago en línea: cuando tengamos la pasarela, cambia SOLO esta línea.
const PAYMENT_LINK = "#";
const POLITICA_URL =
  "https://drive.google.com/file/d/1NkPJEAy1myUCotJaTTfwsR8lMr5h4k-o/view?usp=drive_link";

export default function FormularioDonante() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    mensaje: "",
  });
  const [acepta, setAcepta] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exitoCorreo, setExitoCorreo] = useState<string | null>(null);
  const [pagoMsg, setPagoMsg] = useState(false);

  function actualizar(campo: keyof typeof form, valor: string) {
    setForm((f) => ({ ...f, [campo]: valor }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!acepta) {
      setError("Debes aceptar para que podamos contactarte.");
      return;
    }
    setEnviando(true);
    try {
      const res = await fetch("/api/donantes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, acepta }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "No se pudo enviar. Inténtalo de nuevo.");
        setEnviando(false);
        return;
      }
      // Éxito: se muestra la pantalla de confirmación (sin abrir WhatsApp aún).
      setExitoCorreo(form.correo);
    } catch {
      setError("Ocurrió un error de conexión. Inténtalo de nuevo.");
      setEnviando(false);
    }
  }

  if (exitoCorreo) {
    return (
      <div className="text-center">
        {/* Check verde grande */}
        <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#4D8F6B] text-white shadow-md">
          <CheckCircle2 className="h-11 w-11" aria-hidden="true" />
        </span>
        <h2 className="font-[family-name:var(--font-title)] text-2xl font-bold text-gray-900">
          ¡Gracias por tu interés en apoyar a FUNDIPRODE!
        </h2>
        <p className="mx-auto mt-2 max-w-md font-[family-name:var(--font-body)] text-sm text-gray-600">
          Hemos recibido tu información. ¿Cómo prefieres continuar?
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {/* Botón 1: WhatsApp con la Fundación */}
          <div className="flex flex-col items-center">
            <a
              href={WHATSAPP_COORDINAR}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#4D8F6B] px-5 py-4 font-[family-name:var(--font-title)] font-semibold text-white shadow-md transition-all hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Hablar directamente con la Fundación
            </a>
            <span className="mt-2 font-[family-name:var(--font-body)] text-xs text-gray-500">
              Te atendemos por WhatsApp
            </span>
          </div>

          {/* Botón 2: Donar en línea (pasarela próximamente) */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                if (PAYMENT_LINK === "#") setPagoMsg(true);
                else window.open(PAYMENT_LINK, "_blank", "noopener,noreferrer");
              }}
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#C99A3A] px-5 py-4 font-[family-name:var(--font-title)] font-semibold text-[#143626] shadow-md transition-all hover:brightness-110"
            >
              <CreditCard className="h-5 w-5" aria-hidden="true" />
              Prefiero donar en línea
            </button>
            <span className="mt-2 font-[family-name:var(--font-body)] text-xs text-gray-500">
              PayPal y más opciones próximamente
            </span>
          </div>
        </div>

        {pagoMsg && (
          <p
            role="status"
            className="mt-6 inline-block rounded-lg bg-amber-50 px-4 py-2 font-[family-name:var(--font-body)] text-sm font-medium text-amber-700"
          >
            Próximamente disponible — estamos configurando nuestra pasarela de
            pago
          </p>
        )}
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-[family-name:var(--font-body)] text-sm text-gray-900 outline-none transition-colors focus:border-[#4D8F6B] focus:ring-2 focus:ring-[#4D8F6B]/20";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <h2 className="font-[family-name:var(--font-title)] text-2xl font-bold text-gray-900">
          Conviértete en Donante Pionero
        </h2>
        <p className="mt-1 font-[family-name:var(--font-body)] text-sm text-gray-600">
          Sé parte del primer grupo de personas que hace posible esta plataforma.
        </p>
      </div>

      <div>
        <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
          Nombre completo *
        </label>
        <input
          type="text"
          required
          value={form.nombre}
          onChange={(e) => actualizar("nombre", e.target.value)}
          className={inputCls}
        />
      </div>

      <div>
        <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
          Correo electrónico *
        </label>
        <input
          type="email"
          required
          value={form.correo}
          onChange={(e) => actualizar("correo", e.target.value)}
          className={inputCls}
        />
      </div>

      <div>
        <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
          Teléfono <span className="text-gray-400">(opcional)</span>
        </label>
        <input
          type="tel"
          value={form.telefono}
          onChange={(e) => actualizar("telefono", e.target.value)}
          className={inputCls}
        />
      </div>

      <div>
        <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
          Mensaje <span className="text-gray-400">(opcional)</span>
        </label>
        <textarea
          rows={4}
          value={form.mensaje}
          onChange={(e) => actualizar("mensaje", e.target.value)}
          className={`${inputCls} resize-y`}
        />
      </div>

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={acepta}
          onChange={(e) => setAcepta(e.target.checked)}
          className="mt-1 h-5 w-5 flex-shrink-0 accent-[#4D8F6B]"
        />
        <span className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-700">
          Autorizo a FUNDIPRODE a tratar mis datos personales (nombre, correo y
          teléfono) conforme a la Ley Orgánica de Protección de Datos Personales
          del Ecuador (LOPDP), con la única finalidad de coordinar mi donación y
          mantenerme informado sobre el impacto de mi contribución. Puedo revocar
          este consentimiento escribiendo a byrongmv@gmail.com.{" "}
          <a
            href={POLITICA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0089FE] underline hover:text-[#006fcc]"
          >
            Política de Privacidad
          </a>
        </span>
      </label>

      {error && (
        <p role="alert" className="font-[family-name:var(--font-body)] text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando || !acepta}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#C99A3A] px-6 py-3 font-[family-name:var(--font-title)] font-semibold text-[#143626] shadow-md transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {enviando ? "Enviando…" : "Quiero apoyar a FUNDIPRODE"}
      </button>
    </form>
  );
}
