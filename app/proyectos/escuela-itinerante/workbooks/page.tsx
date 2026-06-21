"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";

/* ── Rutas base ── */
const IMG    = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";
const PDF    = "/Workbooks%20para%20proyecto%20escuela%20itinerante%20de%20derechos";
const WA     = "https://wa.me/593995158295";
const PRECIO = 2.99;

/* ── Definición de los 5 workbooks ── */
const workbooks = [
  {
    id: "ambiental",
    nombre: "Derecho Ambiental",
    descripcion:
      "Guía práctica sobre los derechos de la naturaleza, responsabilidad ambiental y mecanismos de protección ecológica en Ecuador.",
    icono: "🌿",
    archivo: "workbook_derecho_ambiental.pdf",
    gratis: false,
  },
  {
    id: "derechos-en-linea",
    nombre: "Derechos en Línea",
    descripcion:
      "Cuaderno de trabajo complementario a los módulos MOOC: ejercicios, casos prácticos y reflexiones sobre derechos ciudadanos.",
    icono: "💻",
    archivo: "workbook_derechos_en_linea%20(1).pdf",
    gratis: false,
  },
  {
    id: "nna",
    nombre: "Derechos de NNA",
    descripcion:
      "Material pedagógico sobre los derechos y garantías de niños, niñas y adolescentes, con actividades para educadores y familias.",
    icono: "👶",
    archivo: "workbook_derechos_nna.pdf",
    gratis: true, // GRATIS para todos
  },
  {
    id: "genero-laboral",
    nombre: "Género y Trabajo",
    descripcion:
      "Herramientas para identificar y defender derechos laborales, con enfoque de género e igualdad en el entorno laboral ecuatoriano.",
    icono: "👩‍⚖️",
    archivo: "workbook_genero_laboral.pdf",
    gratis: false,
  },
  {
    id: "mecanismos",
    nombre: "Mecanismos de Protección",
    descripcion:
      "Guía de acciones constitucionales y recursos legales disponibles para defender derechos fundamentales ante el Estado.",
    icono: "🛡️",
    archivo: "workbook_mecanismos.pdf",
    gratis: false,
  },
];

/* ── Tipo del formulario de versión impresa ── */
type FormImpreso = {
  cantidad: number;
  nombre: string;
  direccion: string;
  ciudad: string;
  telefono: string;
};

const FORM_VACIO: FormImpreso = {
  cantidad: 1,
  nombre: "",
  direccion: "",
  ciudad: "",
  telefono: "",
};

/* ══════════════════════════════════════════════════
   COMPONENTE PRINCIPAL
══════════════════════════════════════════════════ */
export default function WorkbooksPage() {
  const { user } = useUser();

  /* Verificación de rol Premium */
  const role = user?.publicMetadata?.role as string | undefined;
  const isPremium = role === "premium" || role === "admin";

  /* Estado de los modales */
  const [modalPremium, setModalPremium] = useState<string | null>(null); // nombre del workbook bloqueado
  const [modalImpreso, setModalImpreso] = useState<string | null>(null); // nombre del workbook impreso
  const [form, setForm]                 = useState<FormImpreso>(FORM_VACIO);
  const [paypalClicked, setPaypalClicked] = useState(false);

  /* Total calculado en tiempo real */
  const total = (PRECIO * form.cantidad).toFixed(2);

  /* ── Cerrar cualquier modal ── */
  function cerrar() {
    setModalPremium(null);
    setModalImpreso(null);
    setForm(FORM_VACIO);
    setPaypalClicked(false);
  }

  /* ── Abrir modal impreso y resetear estado ── */
  function abrirImpreso(nombre: string) {
    setModalImpreso(nombre);
    setForm(FORM_VACIO);
    setPaypalClicked(false);
  }

  /* ── URL de WhatsApp para pago ── */
  function urlWACompra(nombreWb: string) {
    const texto =
      `Hola FUNDIPRODE, quiero comprar ${form.cantidad} ejemplar(es) impreso(s) del workbook ${nombreWb}. ` +
      `Total: $${total} (sin envío). ` +
      `Mis datos: Nombre: ${form.nombre}, Dirección: ${form.direccion}, ` +
      `Ciudad: ${form.ciudad}, Tel: ${form.telefono}. Adjunto comprobante de pago.`;
    return `${WA}?text=${encodeURIComponent(texto)}`;
  }

  /* ── URL de WhatsApp para asesor ── */
  function urlWAAsesor(nombreWb: string) {
    const texto =
      `Hola FUNDIPRODE, quiero información sobre el workbook impreso ${nombreWb}. ` +
      `Me gustaría coordinar el pago y envío con un asesor.`;
    return `${WA}?text=${encodeURIComponent(texto)}`;
  }

  /* ── Manejo del clic en PayPal (placeholder) ── */
  function handlePaypal(nombreWb: string) {
    setPaypalClicked(true);
    window.open(urlWACompra(nombreWb), "_blank", "noopener,noreferrer");
  }

  /* ══════════════════════════════════════════════
     JSX
  ══════════════════════════════════════════════ */
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/proyectos/escuela-itinerante"
            className="text-emerald-700 hover:text-emerald-900 text-sm transition-colors"
          >
            ← Escuela Itinerante
          </Link>
        </div>

        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
          <div className="relative h-14 w-14 bg-white rounded-xl shadow-sm overflow-hidden flex-shrink-0">
            <Image
              src={`${IMG}/Logo%20Proyecto%20Escuela%20Itinerante%20de%20Derechos.jpeg`}
              alt="Escuela Itinerante"
              fill
              className="object-contain p-1"
              priority
            />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Cuadernos de Trabajo</h1>
            <p className="text-gray-500 text-sm">
              Material pedagógico complementario — disponible en formato digital y físico.
            </p>
          </div>
        </div>

        {/* Leyenda de acceso */}
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full">
            📄 Digital — Derechos de NNA gratis · Otros $2.99 con Premium
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-full">
            📦 Impreso — $2.99 + envío · disponible para todos
          </span>
        </div>

        {/* ── Grid de tarjetas ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {workbooks.map((wb) => {
            /* Determina si el usuario puede descargar digitalmente */
            const puedeDescargar = wb.gratis || isPremium;
            // Gratis (NNA): archivo público directo. Premium: API que verifica rol server-side.
            const pdfUrl = wb.gratis ? `${PDF}/${wb.archivo}` : `/api/workbooks/${wb.id}`;

            return (
              <div
                key={wb.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Badge GRATIS */}
                {wb.gratis && (
                  <div className="flex justify-end mb-1">
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                      GRATIS
                    </span>
                  </div>
                )}

                {/* Ícono temático */}
                <div className="text-5xl mb-3">{wb.icono}</div>

                <h2 className="text-base font-bold text-gray-900 mb-2">{wb.nombre}</h2>
                <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">
                  {wb.descripcion}
                </p>

                {/* ── Botones ── */}
                <div className="flex flex-col gap-2">

                  {/* BOTÓN VERSIÓN DIGITAL */}
                  {puedeDescargar ? (
                    /* Descarga directa */
                    <a
                      href={pdfUrl}
                      download
                      className="flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                      {wb.gratis ? "📄 Descargar Gratis" : "📄 Descargar PDF"}
                    </a>
                  ) : (
                    /* Bloqueado — abre modal Premium */
                    <button
                      onClick={() => setModalPremium(wb.nombre)}
                      className="flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                      🔒 Versión Digital — Premium
                    </button>
                  )}

                  {/* BOTÓN VERSIÓN IMPRESA — disponible para todos */}
                  <button
                    onClick={() => abrirImpreso(wb.nombre)}
                    className="flex items-center justify-center gap-2 border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-sm font-semibold px-4 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                  >
                    📦 Versión Impresa
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Nota de pie */}
        <p className="text-center text-xs text-gray-400 mt-10">
          ¿Necesitas un pedido institucional o en cantidad?{" "}
          <a
            href="mailto:fundiprode@outlook.com"
            className="text-emerald-600 hover:text-emerald-700 font-semibold"
          >
            Escríbenos
          </a>
        </p>

        {/* Pie informativo legal */}
        <p className="text-center text-xs text-gray-400 border-t border-gray-200 mt-8 pt-6">
          El contenido de esta página es informativo y no constituye asesoría legal.
        </p>
      </div>

      {/* ══════════════════════════════════════════════
          MODAL — UPGRADE A PREMIUM
      ══════════════════════════════════════════════ */}
      {modalPremium && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4"
          onClick={cerrar}
        >
          <div
            className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Contenido Premium</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-1">
              Este workbook es exclusivo para miembros Premium.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Activa tu membresía por{" "}
              <strong className="text-emerald-700">$9.99/mes</strong>{" "}
              y accede a los 5 workbooks.
            </p>
            <p className="text-gray-400 text-xs mb-5 font-medium">{modalPremium}</p>
            <div className="flex flex-col gap-3">
              <Link
                href="/pago"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95"
              >
                Activar Premium →
              </Link>
              <button
                onClick={cerrar}
                className="text-gray-400 hover:text-gray-600 text-sm transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════
          MODAL — VERSIÓN IMPRESA (dos opciones)
      ══════════════════════════════════════════════ */}
      {modalImpreso && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4 py-6 overflow-y-auto"
          onClick={cerrar}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-md shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera del modal */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">📦 Versión Impresa</h3>
                <p className="text-emerald-700 text-xs font-semibold mt-0.5">{modalImpreso}</p>
              </div>
              <button
                onClick={cerrar}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label="Cerrar"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-5 flex flex-col gap-6">

              {/* ─────────────────────────────────────────
                  OPCIÓN 1: Pagar ahora y coordinar envío
              ───────────────────────────────────────── */}
              <div>
                <p className="text-sm font-bold text-gray-900 mb-3">
                  💳 Pagar ahora y coordinar envío
                </p>

                {/* Aviso importante */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                  <p className="text-amber-800 text-xs leading-relaxed">
                    <strong>⚠️ IMPORTANTE:</strong> El precio de $2.99 <strong>NO incluye costo de envío</strong>.
                    Una vez realizado el pago, coordinarás el envío directamente con nuestro equipo vía WhatsApp.
                    Si no llegas a un acuerdo sobre el costo de envío, se realizará la <strong>devolución total</strong>.
                  </p>
                </div>

                {/* Formulario */}
                <div className="flex flex-col gap-3">

                  {/* Cantidad + Total */}
                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Cantidad de ejemplares
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={form.cantidad}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            cantidad: Math.min(10, Math.max(1, Number(e.target.value))),
                          })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="pb-0.5 flex-shrink-0">
                      <p className="text-xs text-gray-500">Total a pagar</p>
                      <p className="text-lg font-extrabold text-emerald-700">${total}</p>
                    </div>
                  </div>

                  {/* Nombre */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Nombre completo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. María Pérez"
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  {/* Dirección */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Dirección de envío <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Calle, número, referencia"
                      value={form.direccion}
                      onChange={(e) => setForm({ ...form, direccion: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  {/* Ciudad + Teléfono */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Ciudad <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Cuenca"
                        value={form.ciudad}
                        onChange={(e) => setForm({ ...form, ciudad: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Teléfono <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="09X XXX XXXX"
                        value={form.telefono}
                        onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Mensaje post-click PayPal */}
                {paypalClicked && (
                  <div className="mt-3 bg-blue-50 border border-blue-200 rounded-xl p-3">
                    <p className="text-blue-800 text-xs leading-relaxed">
                      <strong>Procesando pago...</strong> Integración PayPal próximamente.
                      <br />
                      Por ahora serás redirigido a WhatsApp para coordinar el pago.
                    </p>
                  </div>
                )}

                {/* Botón PayPal */}
                <button
                  onClick={() => handlePaypal(modalImpreso)}
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-5 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95"
                >
                  💛 Pagar con PayPal — ${total}
                </button>
              </div>

              {/* Separador */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 font-medium">o también</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* ─────────────────────────────────────────
                  OPCIÓN 2: Hablar con un asesor
              ───────────────────────────────────────── */}
              <div>
                <p className="text-sm font-bold text-gray-900 mb-1">💬 Hablar con un asesor</p>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">
                  Coordina directamente con nuestro equipo el pago y el costo de envío
                  sin comprometerte por adelantado.
                </p>
                <a
                  href={urlWAAsesor(modalImpreso)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-5 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95 w-full"
                >
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  📱 Ir a WhatsApp
                </a>
              </div>
            </div>

            {/* Pie del modal */}
            <div className="px-6 pb-5">
              <button
                onClick={cerrar}
                className="w-full text-gray-400 hover:text-gray-600 text-xs transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
