"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import {
  Gamepad2,
  Trophy,
  CheckCircle2,
  Play,
  UserPlus,
  Unlock,
  Award,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

// Sección destacada de "Derechos en Línea" en la portada (banner + cómo
// funciona). El banner usa el HUD azul #06283D (zona de juegos); el resto, la
// marca FUNDIPRODE (verde/dorado). El botón "Mis Logros" solo aparece con sesión.

const destacados: { Icono: LucideIcon; texto: string }[] = [
  { Icono: Gamepad2, texto: "5 mundos interactivos" },
  { Icono: Trophy, texto: "Insignias y certificados" },
  { Icono: CheckCircle2, texto: "Nivel 1 gratis" },
];

const pasos: {
  Icono: LucideIcon;
  titulo: string;
  texto: string;
}[] = [
  { Icono: Play, titulo: "Explora", texto: "Accede al Nivel 1 de cualquier juego sin registrarte" },
  { Icono: UserPlus, titulo: "Regístrate", texto: "Crea tu cuenta gratis en 30 segundos" },
  { Icono: Unlock, titulo: "Aprende", texto: "Desbloquea todos los niveles con Premium" },
  { Icono: Award, titulo: "Certifícate", texto: "Completa al 100% y descarga tu certificado oficial" },
];

export default function SeccionDerechosEnLinea() {
  const { isSignedIn } = useAuth();

  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-6xl">
        {/* ===== 3.1 · BANNER (HUD azul) ===== */}
        <div className="relative overflow-hidden rounded-3xl bg-[#06283D] px-6 py-12 sm:px-12 sm:py-16 text-center shadow-xl">
          {/* Glow decorativo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#0089FE]/20 blur-3xl"
          />

          <div className="relative">
            <h2 className="font-[family-name:var(--font-title)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Derechos en Línea
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-[family-name:var(--font-body)] text-base sm:text-lg text-[#9FC0D6]">
              Aprende tus derechos jugando. Gana insignias. Certifícate.
            </p>

            {/* 3 destacados */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
              {destacados.map(({ Icono, texto }) => (
                <span
                  key={texto}
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-sm font-medium text-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0089FE]/15 text-[#4FA8FF]">
                    <Icono className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {texto}
                </span>
              ))}
            </div>

            {/* Botones */}
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#C99A3A] px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-[#06283D] shadow-md transition-all hover:brightness-110"
              >
                Empieza a jugar — Es gratis
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {isSignedIn && (
                <Link
                  href="/proyectos/derechos-en-linea/mi-perfil"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-white transition-all hover:bg-white/10"
                >
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Mis Logros
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ===== 3.2 · CÓMO FUNCIONA (4 pasos) ===== */}
        <div className="mt-14">
          <h3 className="text-center font-[family-name:var(--font-title)] text-2xl font-bold tracking-tight text-gray-900">
            ¿Cómo funciona?
          </h3>

          <div className="mt-8 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
            {pasos.map(({ Icono, titulo, texto }, i) => (
              <div key={titulo} className="flex flex-col items-center gap-4 lg:flex-1 lg:flex-row">
                <div className="flex flex-1 flex-col items-center rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4D8F6B] text-white shadow">
                    <Icono className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-[family-name:var(--font-title)] text-base font-bold text-gray-900">
                    <span className="text-[#C99A3A]">{i + 1}.</span> {titulo}
                  </span>
                  <p className="mt-2 font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-600">
                    {texto}
                  </p>
                </div>

                {/* Flecha conectora (oculta tras el último; gira en móvil) */}
                {i < pasos.length - 1 && (
                  <ArrowRight
                    className="h-6 w-6 flex-shrink-0 rotate-90 text-[#4D8F6B] lg:rotate-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
