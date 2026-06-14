"use client";

import { use, useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useRole } from "../../../../../hooks/useRole";

const JUEGOS = "/JUEGOS%20del%20proyecto%20derechos%20en%20linea";

// archivo = base name sin .html (espacio en ciberseguridad codificado como %20)
const MODULOS: Record<string, { nombre: string; archivo: string }> = {
  ambiental: {
    nombre: "Derechos Ambientales",
    archivo: "derechos_en_linea_ambiental",
  },
  ciberseguridad: {
    nombre: "Ciberseguridad y Derechos Digitales",
    archivo: "derechos_en_linea_ciberseguridad%20(2)",
  },
  "genero-laboral": {
    nombre: "Derechos de Género y Laborales",
    archivo: "derechos_en_linea_genero_laboral",
  },
  mecanismos: {
    nombre: "Mecanismos de Protección",
    archivo: "derechos_en_linea_mecanismos",
  },
  nna: {
    nombre: "Derechos de NNA",
    archivo: "derechos_en_linea_nna",
  },
};

const NIVEL_LABEL: Record<string, string> = {
  "1": "Niñas/os 6–11 años",
  "2": "Jóvenes 12–17 años",
  "3": "Adultos",
  "4": "Avanzado",
};

const ROLE_BADGE = {
  free:    { label: "Gratuito",   bg: "bg-gray-600" },
  premium: { label: "Premium ★", bg: "bg-amber-500" },
  admin:   { label: "Admin",      bg: "bg-emerald-500" },
};

export default function ModuloViewer({
  params,
}: {
  params: Promise<{ modulo: string; nivel: string }>;
}) {
  const { modulo: moduloSlug, nivel: nivelStr } = use(params);
  const { isSignedIn, isLoaded } = useAuth();
  const role = useRole();
  const router = useRouter();

  const moduloData = MODULOS[moduloSlug];
  const nivelNum = parseInt(nivelStr, 10);
  const isValidNivel = nivelNum >= 1 && nivelNum <= 4;
  const isPremium = role === "premium" || role === "admin";
  const canAccess = nivelNum === 1 || isPremium;

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  // Spinner mientras Clerk carga o redirige
  if (!isLoaded || !isSignedIn) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Módulo o nivel inválido
  if (!moduloData || !isValidNivel) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-gray-500">Módulo o nivel no encontrado.</p>
        <Link
          href="/proyectos/derechos-en-linea/moocs"
          className="text-emerald-700 hover:underline text-sm"
        >
          ← Volver a los módulos
        </Link>
      </div>
    );
  }

  const badge = ROLE_BADGE[role];
  // Apunta al archivo -nivel-N.html que arranca directamente en ese nivel
  const iframeSrc = `${JUEGOS}/${moduloData.archivo}-nivel-${nivelNum}.html`;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">

      {/* ── Header mínimo ── */}
      <header className="flex items-center gap-3 px-4 h-12 bg-emerald-900 text-white flex-shrink-0">
        <Link
          href="/proyectos/derechos-en-linea/moocs"
          className="flex items-center gap-1 text-emerald-300 hover:text-white text-sm font-medium transition-colors flex-shrink-0"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Volver
        </Link>

        <div className="w-px h-5 bg-emerald-700 flex-shrink-0" />

        <div className="flex-1 min-w-0 flex items-center gap-2">
          <span className="text-sm font-semibold truncate">{moduloData.nombre}</span>
          <span className="hidden sm:inline bg-emerald-700 text-emerald-200 text-xs px-2 py-0.5 rounded-full flex-shrink-0">
            Nivel {nivelNum} — {NIVEL_LABEL[nivelStr]}
          </span>
        </div>

        <span
          className={`${badge.bg} text-white text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0`}
        >
          {badge.label}
        </span>
      </header>

      {/* ── Iframe o paywall ── */}
      {canAccess ? (
        <iframe
          src={iframeSrc}
          className="flex-1 w-full border-0"
          title={`${moduloData.nombre} — Nivel ${nivelNum}`}
          allow="fullscreen"
        />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 px-4 bg-gray-50">
          <div className="bg-white rounded-2xl border border-amber-200 p-8 max-w-sm w-full text-center shadow-sm">
            <div className="text-5xl mb-4">🔒</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Contenido Premium</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-1">
              Activa Premium para acceder a este nivel.
            </p>
            <p className="text-gray-400 text-xs mb-6">
              Nivel {nivelNum} — {NIVEL_LABEL[nivelStr]}
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/pago"
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm"
              >
                Ver planes Premium →
              </Link>
              <Link
                href="/proyectos/derechos-en-linea/moocs"
                className="text-gray-400 hover:text-gray-600 text-sm transition-colors"
              >
                ← Volver a los módulos
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
