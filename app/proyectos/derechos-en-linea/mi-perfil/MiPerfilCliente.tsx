"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";
import {
  Leaf,
  Monitor,
  Scale,
  Shield,
  Baby,
  Award,
  BookOpen,
  Gamepad2,
  Star,
  Lock,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { ResumenPerfil } from "@/lib/progreso";

// Mapa nombre-de-ícono (string del servidor) → componente Lucide.
const ICONOS: Record<string, LucideIcon> = {
  Leaf,
  Monitor,
  Scale,
  Shield,
  Baby,
  Award,
  BookOpen,
  Gamepad2,
  Star,
};

const ORDINALES = ["", "Primer", "Segundo", "Tercer", "Cuarto", "Quinto"];
function intentoTexto(n: number): string {
  return ORDINALES[n] ? `${ORDINALES[n]} intento` : `Intento ${n}`;
}

function formatearFecha(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return d && m && y ? `${d}/${m}/${y}` : iso;
}

export default function MiPerfilCliente({ resumen }: { resumen: ResumenPerfil }) {
  const router = useRouter();

  // Animación de la barra (0% → valor real).
  const [ancho, setAncho] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAncho(resumen.porcentaje), 150);
    return () => clearTimeout(t);
  }, [resumen.porcentaje]);

  // Animación de desbloqueo del certificado.
  const [desbloqueado, setDesbloqueado] = useState(false);
  useEffect(() => {
    if (resumen.certificadoHabilitado) {
      const t = setTimeout(() => setDesbloqueado(true), 450);
      return () => clearTimeout(t);
    }
  }, [resumen.certificadoHabilitado]);

  const [certMsg, setCertMsg] = useState(false);
  function descargarCertificado() {
    setCertMsg(true);
    setTimeout(() => router.push("/proyectos/derechos-en-linea"), 1600);
  }

  return (
    <div className="min-h-dvh bg-gradient-to-b from-emerald-50 via-white to-white px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        {/* Encabezado */}
        <div className="mb-10 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4D8F6B] text-white shadow-md">
            <Trophy className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-[family-name:var(--font-title)] text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Mi Perfil de Guardián
            </h1>
            <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">
              Tu avance, insignias y logros en Derechos en Línea.
            </p>
          </div>
        </div>

        {/* ===== A · BARRA DE PROGRESO GENERAL (sobre 32 niveles) ===== */}
        <section className="mb-10 rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8 shadow-sm">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="font-[family-name:var(--font-title)] text-lg font-semibold text-gray-900">
              Tu camino como Guardián
            </h2>
            <span className="font-[family-name:var(--font-title)] text-2xl font-bold text-[#4D8F6B]">
              {resumen.porcentaje}%
            </span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-emerald-100">
            <div
              className="h-full rounded-full bg-[#4D8F6B] transition-[width] duration-1000 ease-out"
              style={{ width: `${ancho}%` }}
              role="progressbar"
              aria-valuenow={resumen.porcentaje}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <p className="mt-3 font-[family-name:var(--font-body)] text-sm text-gray-600">
            Has completado el{" "}
            <strong className="text-[#4D8F6B]">{resumen.porcentaje}%</strong> de
            tu camino como Guardián de Derechos (
            {resumen.nivelesCompletados} de {resumen.nivelesActivos} niveles ·{" "}
            {resumen.insigniasObtenidas} insignias).
          </p>
        </section>

        {/* ===== B · VITRINA DE INSIGNIAS (agrupadas por módulo) ===== */}
        <section className="mb-10">
          {/* Pax (logros) anima a coleccionar insignias */}
          <div className="mb-5 flex items-center gap-3">
            <Image
              src={`${IMG}/Pax.png`}
              alt="Pax"
              width={96}
              height={96}
              className="h-20 w-auto avatar-float sm:h-24"
            />
            <div>
              <h2 className="font-[family-name:var(--font-title)] text-lg font-semibold text-gray-900">
                Vitrina de insignias
              </h2>
              <p className="font-[family-name:var(--font-body)] text-sm font-semibold text-[#C99A3A]">
                ¡Colecciona todas las insignias!
              </p>
            </div>
          </div>
          <div className="space-y-6">
            {resumen.gruposInsignias.map((g) => {
              const IconoMod = ICONOS[g.icono] ?? Shield;
              return (
                <div
                  key={g.slug}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  {/* Encabezado del módulo */}
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4D8F6B]/10 text-[#4D8F6B]">
                      <IconoMod className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-[family-name:var(--font-title)] text-base font-semibold text-gray-900">
                      {g.moduloNombre}
                    </h3>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
                      {g.tipo === "mooc" ? "MOOC" : "Juego"}
                    </span>
                    {!g.activo && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                        Próximamente
                      </span>
                    )}
                  </div>

                  {/* 4 insignias de nivel */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {g.niveles.map((ins) => (
                      <div
                        key={ins.id}
                        className={`group relative flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-all ${
                          ins.obtenida
                            ? "border-[#C99A3A]/40 bg-gradient-to-b from-[#C99A3A] to-[#b3892f] text-white shadow-[0_0_18px_rgba(201,154,58,0.4)]"
                            : "border-gray-200 bg-gray-100 opacity-60 grayscale"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full ${
                            ins.obtenida ? "bg-white/20 text-white" : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          <IconoMod className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`font-[family-name:var(--font-title)] text-xs font-semibold ${
                            ins.obtenida ? "text-white" : "text-gray-600"
                          }`}
                        >
                          Nivel {ins.nivel}
                        </span>

                        {!ins.obtenida && (
                          <span className="absolute right-1.5 top-1.5 text-gray-400">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        )}
                        {!ins.obtenida && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute -top-1 left-1/2 z-10 w-44 -translate-x-1/2 -translate-y-full rounded-lg bg-gray-900 px-3 py-2 text-xs text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100"
                          >
                            {ins.requisito}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== Logros Especiales ===== */}
        <section className="mb-10">
          <h2 className="mb-5 font-[family-name:var(--font-title)] text-lg font-semibold text-gray-900">
            Logros Especiales
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {resumen.insigniasEspeciales.map((ins) => {
              const Icono = ICONOS[ins.icono] ?? Star;
              return (
                <div
                  key={ins.id}
                  className={`group relative flex flex-col items-center gap-2 rounded-2xl border p-5 text-center transition-all ${
                    ins.obtenida
                      ? "border-[#C99A3A]/40 bg-gradient-to-b from-[#C99A3A] to-[#b3892f] text-white shadow-[0_0_22px_rgba(201,154,58,0.45)]"
                      : "border-gray-200 bg-gray-100 opacity-60 grayscale"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      ins.obtenida ? "bg-white/20 text-white" : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    <Icono className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span
                    className={`font-[family-name:var(--font-title)] text-sm font-semibold ${
                      ins.obtenida ? "text-white" : "text-gray-600"
                    }`}
                  >
                    {ins.nombre}
                  </span>
                  {!ins.obtenida && (
                    <>
                      <span className="absolute right-2 top-2 text-gray-400">
                        <Lock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-2 left-1/2 z-10 w-48 -translate-x-1/2 -translate-y-full rounded-lg bg-gray-900 px-3 py-2 text-xs text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100"
                      >
                        {ins.requisito}
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== C · HISTORIAL DE INTENTOS ===== */}
        <section className="mb-10 rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-5 font-[family-name:var(--font-title)] text-lg font-semibold text-gray-900">
            Historial de intentos
          </h2>
          {resumen.historial.length === 0 ? (
            <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">
              Aún no has completado ningún nivel. ¡Empieza a jugar para registrar
              tu progreso!
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left font-[family-name:var(--font-body)] text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-2.5 pr-4 font-semibold">Módulo</th>
                    <th className="py-2.5 pr-4 font-semibold">Nivel</th>
                    <th className="py-2.5 pr-4 font-semibold">Puntaje</th>
                    <th className="py-2.5 pr-4 font-semibold">Intento</th>
                    <th className="py-2.5 font-semibold">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {resumen.historial.map((h, i) => (
                    <tr key={i} className="border-b border-gray-100 text-gray-700">
                      <td className="py-2.5 pr-4 font-medium text-gray-900">
                        {h.moduloNombre}
                      </td>
                      <td className="py-2.5 pr-4">Nivel {h.nivel}</td>
                      <td className="py-2.5 pr-4">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-[#4D8F6B]">
                          {h.puntaje}%
                        </span>
                      </td>
                      <td className="py-2.5 pr-4">{intentoTexto(h.intento)}</td>
                      <td className="py-2.5 text-gray-500">{formatearFecha(h.fecha)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* ===== D · CERTIFICADO ÚNICO ===== */}
        <section className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-2 font-[family-name:var(--font-title)] text-lg font-semibold text-gray-900">
            Certificado Oficial de Guardián de Derechos
          </h2>

          {resumen.certificadoHabilitado ? (
            <>
              <p className="mb-5 font-[family-name:var(--font-body)] text-sm text-gray-600">
                ¡Felicidades! Completaste los {resumen.nivelesActivos} niveles con
                al menos 70% en tu primer intento.
              </p>
              <button
                onClick={descargarCertificado}
                className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4D8F6B] px-6 py-3 font-[family-name:var(--font-title)] font-semibold text-white shadow-md transition-all hover:brightness-110"
              >
                <Lock
                  className={`h-5 w-5 transition-all duration-500 ${
                    desbloqueado ? "scale-0 opacity-0" : "scale-100 opacity-100"
                  }`}
                  aria-hidden="true"
                />
                <span className={desbloqueado ? "-ml-7 transition-all duration-500" : ""}>
                  Descargar mi Certificado
                </span>
              </button>
              {certMsg && (
                <p
                  role="status"
                  className="mt-4 inline-block rounded-lg bg-amber-50 px-4 py-2 font-[family-name:var(--font-body)] text-sm font-medium text-amber-700"
                >
                  Certificado en construcción — próximamente
                </p>
              )}
            </>
          ) : (
            <>
              <p className="mb-5 font-[family-name:var(--font-body)] text-sm text-gray-600">
                Completa todos los módulos con al menos 70% en tu primer intento
                para obtener tu Certificado Oficial de Guardián de Derechos.
              </p>
              <button
                disabled
                className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full bg-gray-200 px-6 py-3 text-left font-[family-name:var(--font-title)] font-semibold text-gray-500"
              >
                <Lock className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                Completa todos los módulos con al menos 70% en tu primer intento
                para obtener tu Certificado Oficial de Guardián de Derechos.
              </button>
            </>
          )}
        </section>

        {/* Volver */}
        <div className="mt-8">
          <Link
            href="/proyectos/derechos-en-linea"
            className="font-[family-name:var(--font-body)] text-sm font-medium text-[#0089FE] hover:underline"
          >
            ← Volver a Derechos en Línea
          </Link>
        </div>
      </div>
    </div>
  );
}
