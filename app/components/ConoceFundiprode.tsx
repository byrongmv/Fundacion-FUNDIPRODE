"use client";

// "Conoce FUNDIPRODE" — Container Scroll Animation (estilo Aceternity) adaptado
// al Manual de Marca: fondo claro verde/blanco, marco con sombra verde elegante
// (NO el #222222 oscuro original). Al hacer scroll, el marco se "levanta"
// rotando en 3D. Cliente: usa framer-motion (useScroll/useTransform).

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  useScroll,
  useTransform,
  motion,
  useReducedMotion,
} from "framer-motion";

const IMG_CUENCA =
  "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Logo%20Fundiprode.jpeg";

export default function ConoceFundiprode() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [isMobile, setIsMobile] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? [0.8, 0.95] : [1.04, 1]
  );
  const translate = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <section className="bg-gradient-to-b from-white via-emerald-50/40 to-white">
      <div
        ref={containerRef}
        className="h-[58rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-20"
      >
        <div
          className="w-full relative py-10 md:py-32"
          style={{ perspective: "1000px" }}
        >
          {/* Título */}
          <motion.div
            style={{ translateY: reduce ? 0 : translate }}
            className="max-w-5xl mx-auto text-center mb-8 md:mb-12 px-4"
          >
            <p className="text-emerald-600 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">
              FUNDIPRODE · Cuenca, Ecuador
            </p>
            <h2
              style={{ fontFamily: "var(--font-title), sans-serif" }}
              className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 tracking-tight mb-4"
            >
              Conoce <span className="text-emerald-600">FUNDIPRODE</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Nacida en Cuenca para acercar los derechos a todo el Ecuador.
            </p>
          </motion.div>

          {/* Marco 3D con la imagen */}
          <motion.div
            style={{
              rotateX: reduce ? 0 : rotate,
              scale: reduce ? 1 : scale,
              boxShadow:
                "0 30px 60px -15px rgba(77, 143, 107, 0.35), 0 12px 28px -8px rgba(77, 143, 107, 0.25)",
            }}
            className="max-w-5xl -mt-2 md:-mt-6 mx-auto h-[24rem] sm:h-[30rem] md:h-[40rem] w-full border border-emerald-100 ring-1 ring-emerald-200/60 p-2 md:p-4 bg-white rounded-[30px]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-emerald-50">
              <Image
                src={IMG_CUENCA}
                alt="FUNDIPRODE sobre el paisaje de la ciudad de Cuenca"
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
