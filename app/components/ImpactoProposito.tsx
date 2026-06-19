"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Users,
  Rocket,
  Languages,
  ShieldCheck,
  Handshake,
  Gamepad2,
  Sparkles,
  Quote,
  Target,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

// Íconos por proyecto (el servidor pasa el nombre; aquí se resuelve).
const ICONOS: Record<string, LucideIcon> = {
  Users,
  Rocket,
  Languages,
  ShieldCheck,
  Handshake,
  Gamepad2,
};

export type ImpactoPropositoProps = {
  proyecto: string;
  icono: string; // clave de ICONOS
  beneficia: string;
  impacta: string;
  acento: "verde" | "dorado";
  contexto: { dato?: string; texto: string; fuente?: string };
  odsPrincipales: string[];
  odsTransversales: string[];
  cta: string;
  ctaHref: string;
  // "hud" = fondo azul #06283D (solo zona de juegos / Derechos en Línea).
  // "claro" (por defecto) = fondo claro de marca para el resto de proyectos.
  tema?: "claro" | "hud";
};

export default function ImpactoProposito({
  proyecto,
  icono,
  beneficia,
  impacta,
  acento,
  contexto,
  odsPrincipales,
  odsTransversales,
  cta,
  ctaHref,
  tema = "claro",
}: ImpactoPropositoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Entrada al hacer scroll (fade + slide-up), una sola vez.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Icono = ICONOS[icono] ?? Users;
  const colorAcento = acento === "dorado" ? "#C99A3A" : "#4D8F6B";
  const esHud = tema === "hud";

  // Paleta de la sección según el tema (claro vs. HUD azul sólido #06283D).
  const t = esHud
    ? {
        seccion: "bg-[#06283D]",
        titulo: "text-white",
        cardBg: "border border-[#0089FE]/25 bg-[#0a3550]/60",
        cardTitulo: "text-white",
        cardTexto: "text-[#9FC0D6]",
        iconoWrap: "bg-[#0089FE]/15 text-[#4FA8FF]",
        odsTitulo: "text-white",
        odsLabel: "text-[#9FC0D6]/70",
        chipTrans:
          "border border-[#E1FAB8]/40 bg-white/5 text-[#E1FAB8]",
      }
    : {
        seccion: "bg-[#f2faf5]",
        titulo: "text-gray-900",
        cardBg: "border border-emerald-100 bg-white",
        cardTitulo: "text-gray-900",
        cardTexto: "text-gray-600",
        iconoWrap: "bg-[#4D8F6B]/10 text-[#4D8F6B]",
        odsTitulo: "text-gray-900",
        odsLabel: "text-gray-400",
        chipTrans:
          "border border-[#4D8F6B]/50 bg-[#4D8F6B]/5 text-[#2E6B4F]",
      };

  const reveal = (_i: number) =>
    `transition-all duration-700 ease-out motion-reduce:transition-none ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
    }`;
  const delay = (i: number) => ({ transitionDelay: `${i * 110}ms` });

  return (
    <section
      ref={ref}
      className={`${t.seccion} px-4 py-20`}
      aria-label={`Impacto y propósito de ${proyecto}`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Encabezado */}
        <div className={reveal(0)} style={delay(0)}>
          <p className="font-[family-name:var(--font-body)] text-xs font-bold uppercase tracking-[0.2em] text-[#C99A3A]">
            Impacto y Propósito
          </p>
          <h2
            className={`mt-2 font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold tracking-tight ${t.titulo}`}
          >
            Por qué existe este proyecto
          </h2>
        </div>

        {/* Beneficia + Impacta */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* ¿A quién beneficia? */}
          <div
            className={`rounded-3xl p-7 shadow-sm ${t.cardBg} ${reveal(1)}`}
            style={delay(1)}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${t.iconoWrap}`}
            >
              <Icono className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3
              className={`mt-4 font-[family-name:var(--font-title)] text-lg font-bold ${t.cardTitulo}`}
            >
              ¿A quién beneficia?
            </h3>
            <p
              className={`mt-2 font-[family-name:var(--font-body)] text-sm leading-relaxed ${t.cardTexto}`}
            >
              {beneficia}
            </p>
          </div>

          {/* Cómo impacta (borde izquierdo de acento) */}
          <div
            className={`rounded-3xl p-7 shadow-sm ${t.cardBg} ${reveal(2)}`}
            style={{ ...delay(2), borderLeft: `5px solid ${colorAcento}` }}
          >
            <h3
              className={`flex items-center gap-2 font-[family-name:var(--font-title)] text-lg font-bold ${t.cardTitulo}`}
            >
              <Sparkles className="h-5 w-5" style={{ color: colorAcento }} aria-hidden="true" />
              Cómo impacta
            </h3>
            <p
              className={`mt-2 font-[family-name:var(--font-body)] text-sm leading-relaxed ${t.cardTexto}`}
            >
              {impacta}
            </p>
          </div>
        </div>

        {/* El contexto — bloque destacado (verde de marca en ambos temas) */}
        <div
          className={`mt-6 overflow-hidden rounded-3xl bg-[#2E6B4F] p-8 sm:p-10 text-white shadow-md ${reveal(3)}`}
          style={delay(3)}
        >
          <p className="flex items-center gap-2 font-[family-name:var(--font-body)] text-xs font-bold uppercase tracking-[0.18em] text-[#E1FAB8]">
            <Quote className="h-4 w-4" aria-hidden="true" /> El contexto
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
            {contexto.dato && (
              <span className="font-[family-name:var(--font-title)] text-5xl sm:text-6xl font-extrabold leading-none text-[#C99A3A]">
                {contexto.dato}
              </span>
            )}
            <p className="font-[family-name:var(--font-body)] text-base sm:text-lg leading-relaxed text-emerald-50">
              {contexto.texto}
              {contexto.fuente && (
                <span className="mt-2 block font-[family-name:var(--font-body)] text-sm italic text-[#E1FAB8]/80">
                  (Fuente: {contexto.fuente})
                </span>
              )}
            </p>
          </div>
        </div>

        {/* ODS */}
        <div className={`mt-10 ${reveal(4)}`} style={delay(4)}>
          <h3
            className={`flex items-center gap-2 font-[family-name:var(--font-title)] text-base font-bold ${t.odsTitulo}`}
          >
            <Target className="h-5 w-5 text-[#4D8F6B]" aria-hidden="true" />
            Objetivos de Desarrollo Sostenible
          </h3>
          <div className="mt-4">
            <p
              className={`mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider ${t.odsLabel}`}
            >
              Principales
            </p>
            <div className="flex flex-wrap gap-2">
              {odsPrincipales.map((o) => (
                <span
                  key={o}
                  className="rounded-full bg-[#4D8F6B] px-3.5 py-1.5 font-[family-name:var(--font-body)] text-xs font-semibold text-white shadow-sm"
                >
                  {o}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <p
              className={`mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider ${t.odsLabel}`}
            >
              Transversales
            </p>
            <div className="flex flex-wrap gap-2">
              {odsTransversales.map((o) => (
                <span
                  key={o}
                  className={`rounded-full px-3.5 py-1.5 font-[family-name:var(--font-body)] text-xs font-semibold ${t.chipTrans}`}
                >
                  {o}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Llamado a la acción */}
        <div className={`mt-10 ${reveal(5)}`} style={delay(5)}>
          <Link
            href={ctaHref}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 font-[family-name:var(--font-title)] font-semibold shadow-md transition-all hover:brightness-110 hover:scale-[1.02] active:scale-95"
            style={{ backgroundColor: colorAcento, color: acento === "dorado" ? "#1A1206" : "#ffffff" }}
          >
            {cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
