import Link from "next/link";

const beneficios = [
  "Acceso 100% a todos los módulos y niveles sin restricciones",
  "Certificados digitales de finalización por cada módulo",
  "Acceso anticipado a nuevos contenidos antes que nadie",
  "Soporte prioritario del equipo FUNDIPRODE",
  "Descarga de materiales y recursos adicionales",
];

export default function PagoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50 py-20 px-4">
      <div className="max-w-xl mx-auto">

        {/* Título */}
        <div className="text-center mb-12">
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Membresía
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Acceso Premium
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Desbloquea todo el contenido de FUNDIPRODE — Derechos en Línea
          </p>
        </div>

        {/* Tarjeta de precio */}
        <div className="bg-white rounded-3xl shadow-xl border border-amber-200/60 overflow-hidden mb-6">
          {/* Franja top */}
          <div className="h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

          <div className="p-8">
            {/* Precio */}
            <div className="text-center mb-10">
              <div className="flex items-end justify-center gap-1 mb-2">
                <span className="text-6xl font-extrabold text-amber-600 leading-none">
                  $9.99
                </span>
                <span className="text-gray-400 text-lg mb-1">/mes</span>
              </div>
              <p className="text-gray-500 text-sm">
                Sin compromisos — cancela cuando quieras
              </p>
            </div>

            {/* Beneficios */}
            <ul className="space-y-4 mb-10">
              {beneficios.map((b) => (
                <li key={b} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-5 h-5 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    ✓
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            {/* Botón PayPal */}
            <button
              disabled
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold py-4 rounded-full text-lg flex items-center justify-center gap-2 opacity-60 cursor-not-allowed shadow-md"
              title="Integración disponible próximamente"
            >
              <span>Pagar con PayPal</span>
            </button>

            <p className="text-center text-gray-400 text-sm mt-4">
              🔒 Integración de pago completa disponible próximamente
            </p>
          </div>
        </div>

        {/* Links secundarios */}
        <div className="text-center text-sm text-gray-500 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="text-emerald-700 hover:text-emerald-900 transition-colors font-medium"
          >
            ← Volver al inicio
          </Link>
          <span className="text-gray-300">|</span>
          <Link
            href="/sign-in"
            className="text-emerald-700 hover:text-emerald-900 transition-colors font-medium"
          >
            Continuar con acceso gratuito
          </Link>
        </div>
      </div>
    </div>
  );
}
