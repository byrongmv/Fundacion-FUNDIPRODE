"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import HeroPlasma from "./HeroPlasma";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const avatares = [
  { src: `${IMG}/Thot.png`, nombre: "Thot" },
  { src: `${IMG}/Themis.png`, nombre: "Themis" },
  { src: `${IMG}/Pax.png`, nombre: "Pax" },
];

export default function HeroPrincipal() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#143626] px-4 py-20 text-center text-white">
      {/* Fondo: shader animado verde existente */}
      <HeroPlasma />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Marca FUNDIPRODE */}
        <div className="text-5xl sm:text-7xl font-extrabold mb-4 tracking-tight drop-shadow-lg">
          FUNDIPRODE
        </div>
        {/* Fila de estadísticas */}
        <div className="mb-6 flex items-center justify-center gap-4 sm:gap-8">
          {[
            { num: "6", lbl: "Proyectos" },
            { num: "+10", lbl: "Juegos y trivias" },
            { num: "4", lbl: "Niveles por juego" },
            { num: "500+", lbl: "Preguntas" },
          ].map((s, i) => (
            <div key={s.lbl} className="flex items-center gap-4 sm:gap-8">
              <div className="text-center">
                <div className="font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold text-[#C99A3A]">
                  {s.num}
                </div>
                <div className="mt-1 font-[family-name:var(--font-body)] text-xs sm:text-sm text-white/70">
                  {s.lbl}
                </div>
              </div>
              {i < 3 && (
                <span className="h-10 w-px bg-white/20" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
        <p className="text-emerald-300 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-8">
          Fundación de Difusión y Promulgación de Derechos
        </p>

        {/* Título */}
        <h1 className="font-[family-name:var(--font-title)] text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-lg">
          Aprende tus derechos.
          <br />
          <span className="text-[#C99A3A]">Jugando. Gratis.</span>
        </h1>

        {/* Subtítulo */}
        <p className="mx-auto mt-6 max-w-2xl font-[family-name:var(--font-body)] text-base sm:text-lg leading-relaxed text-emerald-100">
          La plataforma educativa de FUNDIPRODE donde aprendes tus derechos a
          través de juegos interactivos y cursos certificados.
        </p>

        {/* Botones CTA */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4D8F6B] px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-white shadow-lg transition-all hover:brightness-110 hover:scale-105 active:scale-95"
          >
            Empieza a jugar — Es gratis
          </Link>
          <Link
            href="/proyectos/derechos-en-linea"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-white/70 px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-white transition-all hover:bg-white/10 hover:scale-105 active:scale-95"
          >
            Conoce la plataforma
          </Link>
        </div>

        {/* Avatares flotando (entrada + flotación continua) */}
        <div className="mt-12 flex items-end justify-center gap-6 sm:gap-10">
          {avatares.map((a, i) => (
            <motion.div
              key={a.nombre}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.7, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + i * 0.4,
                  ease: "easeInOut",
                }}
                className="relative h-24 w-24 sm:h-32 sm:w-32"
              >
                <Image
                  src={a.src}
                  alt={a.nombre}
                  fill
                  sizes="128px"
                  className="object-contain drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Botones de acceso (debajo de los avatares) */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/sign-in"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-white bg-white px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-[#143626] shadow-lg transition-all hover:bg-white/90 hover:scale-105 active:scale-95"
          >
            Acceso Gratuito
          </Link>
          <Link
            href="/pago"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#C99A3A] px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-[#143626] shadow-lg transition-all hover:brightness-110 hover:scale-105 active:scale-95"
          >
            Acceso Premium ★
          </Link>
        </div>
      </div>
    </section>
  );
}
