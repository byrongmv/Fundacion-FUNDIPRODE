import Link from "next/link";

const WA_URL =
  "https://wa.me/593995158295?text=Hola%20FUNDIPRODE%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n";
const WA_NUMERO = "https://wa.me/593995158295";

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-gray-50">

      {/* Hero pequeño */}
      <section className="bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">
          Contacto
        </h1>
        <p className="text-emerald-200 text-lg">
          Estamos aquí para ayudarte
        </p>
      </section>

      <div className="py-16 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Tarjeta de contacto principal */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 mb-6">
            {/* Avatar + nombre */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-8">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-extrabold flex-shrink-0 shadow-lg">
                BM
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-gray-900">
                  Asesor Byron Molina Vera
                </h2>
                <p className="text-emerald-700 font-semibold text-sm mt-1">
                  Presidente — FUNDIPRODE
                </p>
              </div>
            </div>

            {/* Datos de contacto */}
            <div className="space-y-4 mb-8">
              {/* WhatsApp */}
              <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl hover:bg-emerald-100 transition-colors duration-200">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                    WhatsApp
                  </p>
                  <a
                    href={WA_NUMERO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold hover:text-emerald-900 transition-colors"
                  >
                    +593 995 158 295
                  </a>
                </div>
              </div>

              {/* Correo */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-200">
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                    Correo electrónico
                  </p>
                  <a
                    href="mailto:fundiprode@outlook.com"
                    className="text-emerald-700 font-semibold hover:text-emerald-900 transition-colors"
                  >
                    fundiprode@outlook.com
                  </a>
                </div>
              </div>
            </div>

            {/* Botón principal WhatsApp */}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 rounded-full text-base transition-all duration-200 shadow-lg hover:scale-105 active:scale-95"
            >
              <span className="text-xl">💬</span>
              Escríbenos por WhatsApp
            </a>
          </div>

          {/* Link de regreso */}
          <div className="text-center">
            <Link
              href="/"
              className="text-emerald-700 hover:text-emerald-900 text-sm transition-colors font-medium"
            >
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
