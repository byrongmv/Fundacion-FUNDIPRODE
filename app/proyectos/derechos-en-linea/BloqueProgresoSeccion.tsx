"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trophy, Medal, ArrowRight } from "lucide-react";

// Bloque de progreso dentro de la sección Derechos en Línea (solo autenticados).
// Marca FUNDIPRODE (verde/dorado); sin HUD azul (no es la zona de juego en sí).
export default function BloqueProgresoSeccion({
  porcentaje,
  nivelesCompletados,
  nivelesActivos,
  insigniasObtenidas,
}: {
  porcentaje: number;
  nivelesCompletados: number;
  nivelesActivos: number;
  insigniasObtenidas: number;
}) {
  const [ancho, setAncho] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAncho(porcentaje), 150);
    return () => clearTimeout(t);
  }, [porcentaje]);

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6 sm:p-8 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4D8F6B] text-white shadow">
            <Trophy className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-[family-name:var(--font-title)] text-lg font-bold text-gray-900">
              Tu progreso como Guardián
            </h3>
            <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">
              {nivelesCompletados} de {nivelesActivos} niveles completados
            </p>
          </div>
          <span className="ml-auto font-[family-name:var(--font-title)] text-2xl font-bold text-[#4D8F6B]">
            {porcentaje}%
          </span>
        </div>

        {/* Barra */}
        <div className="h-3.5 w-full overflow-hidden rounded-full bg-emerald-100">
          <div
            className="h-full rounded-full bg-[#4D8F6B] transition-[width] duration-1000 ease-out"
            style={{ width: `${ancho}%` }}
            role="progressbar"
            aria-valuenow={porcentaje}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-sm font-semibold text-[#C99A3A]">
            <Medal className="h-5 w-5" aria-hidden="true" />
            {insigniasObtenidas}{" "}
            {insigniasObtenidas === 1 ? "insignia obtenida" : "insignias obtenidas"}
          </span>
          <Link
            href="/proyectos/derechos-en-linea/mi-perfil"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4D8F6B] px-5 py-2.5 font-[family-name:var(--font-title)] text-sm font-semibold text-white shadow-md transition-all hover:brightness-110"
          >
            Ver mi Perfil de Guardián
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
