"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useRole } from "../../../hooks/useRole";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

type Nivel = {
  numero: number;
  etiqueta: string;
  audiencia: string;
  libre: boolean;
};

type Modulo = {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  niveles: Nivel[];
};

const niveles: Nivel[] = [
  { numero: 1, etiqueta: "Nivel 1", audiencia: "Niñas/os 6–11 años", libre: true },
  { numero: 2, etiqueta: "Nivel 2", audiencia: "Jóvenes 12–17 años", libre: false },
  { numero: 3, etiqueta: "Nivel 3", audiencia: "Adultos", libre: false },
  { numero: 4, etiqueta: "Nivel 4", audiencia: "Avanzado", libre: false },
];

const modulos: Modulo[] = [
  {
    id: "ambiental",
    nombre: "Derechos Ambientales",
    descripcion:
      "Conoce los derechos de la naturaleza y cómo proteger el medio ambiente desde el marco jurídico ecuatoriano.",
    icono: "🌿",
    niveles,
  },
  {
    id: "ciberseguridad",
    nombre: "Ciberseguridad y Derechos Digitales",
    descripcion:
      "Aprende sobre tus derechos en el entorno digital, privacidad en línea y cómo protegerte de amenazas cibernéticas.",
    icono: "🔐",
    niveles,
  },
  {
    id: "genero-laboral",
    nombre: "Derechos de Género y Laborales",
    descripcion:
      "Herramientas para la defensa de derechos en el trabajo, igualdad de género y no discriminación.",
    icono: "👩‍⚖️",
    niveles,
  },
  {
    id: "mecanismos",
    nombre: "Mecanismos de Protección",
    descripcion:
      "Descubre las acciones constitucionales y recursos legales disponibles para defender tus derechos fundamentales.",
    icono: "🛡️",
    niveles,
  },
  {
    id: "nna",
    nombre: "Derechos de Niños, Niñas y Adolescentes",
    descripcion:
      "Marco legal especial y mecanismos de protección para niños, niñas y adolescentes en Ecuador.",
    icono: "👶",
    niveles,
  },
];

export default function MoocsPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const role = useRole();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded || !isSignedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isPremium = role === "premium" || role === "admin";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/proyectos/derechos-en-linea"
            className="text-emerald-700 hover:text-emerald-900 text-sm transition-colors"
          >
            ← Derechos en Línea
          </Link>
        </div>

        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
          <div className="relative h-14 w-14 bg-white rounded-xl shadow-sm overflow-hidden flex-shrink-0">
            <Image
              src={`${IMG}/Logo%20proyecto%20derechos%20en%20linea.jpeg`}
              alt="Derechos en Línea"
              fill
              className="object-contain p-1"
              priority
            />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Módulos MOOC</h1>
            <p className="text-gray-500 text-sm">
              Selecciona un módulo y elige tu nivel de aprendizaje.
            </p>
          </div>
        </div>

        {/* Leyenda de acceso */}
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full">
            ✅ Nivel 1 — Libre para todos
          </span>
          {isPremium ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-full">
              ★ Premium — Acceso completo (Niveles 2, 3 y 4)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-gray-100 text-gray-500 border border-gray-200 px-3 py-1.5 rounded-full">
              🔒 Niveles 2, 3 y 4 — Solo Premium
            </span>
          )}
        </div>

        {/* Grid de módulos */}
        <div className="grid gap-6">
          {modulos.map((modulo, i) => (
            <div
              key={modulo.id}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-emerald-200 transition-all"
            >
              {/* Cabecera del módulo */}
              <div className="flex items-start gap-4 mb-5">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="text-3xl">{modulo.icono}</span>
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 mb-1">{modulo.nombre}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed">{modulo.descripcion}</p>
                </div>
              </div>

              {/* Botones de nivel — navegan a la ruta del visor */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {modulo.niveles.map((nivel) => {
                  const accesible = nivel.libre || isPremium;
                  return (
                    <Link
                      key={nivel.numero}
                      href={`/proyectos/derechos-en-linea/moocs/${modulo.id}/${nivel.numero}`}
                      className={`flex flex-col items-center justify-center gap-1 px-3 py-3 rounded-xl text-xs font-semibold border transition-all ${
                        accesible
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow-sm"
                          : "bg-gray-50 text-gray-400 border-gray-200 hover:border-amber-300 hover:bg-amber-50"
                      }`}
                    >
                      {!accesible && <span className="text-base">🔒</span>}
                      <span>{nivel.etiqueta}</span>
                      <span
                        className={`font-normal text-[10px] leading-tight text-center ${
                          accesible ? "text-emerald-100" : "text-gray-400"
                        }`}
                      >
                        {nivel.audiencia}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Pie */}
        <p className="text-center text-xs text-gray-400 mt-8">
          {!isPremium && (
            <>
              ¿Quieres acceso completo?{" "}
              <Link href="/pago" className="text-amber-600 hover:text-amber-700 font-semibold">
                Ver planes Premium →
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
