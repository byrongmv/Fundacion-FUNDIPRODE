"use client";

// "Tus Guías de Aprendizaje" (Pax, Themis, Thot) con efectos pro.
// Cliente: el spotlight necesita seguir el cursor (onMouseMove → variables CSS).
// Mantiene el diseño institucional (fondo claro, verdes); solo añade efectos.

import Image from "next/image";
import s from "./guiasAprendizaje.module.css";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const GUIAS = [
  {
    nombre: "Pax",
    img: `${IMG}/Pax.png`,
    alt: "Pax — el ave de la justicia",
    desc: "El ave de la justicia. Tu compañero en el viaje hacia el conocimiento de los derechos. Pax te guía con sabiduría y valentía por cada módulo.",
  },
  {
    nombre: "Themis",
    img: `${IMG}/Themis.png`,
    alt: "Themis — diosa de la ley",
    desc: "La diosa de la ley y la justicia. Themis te enseña los principios fundamentales del derecho con rigor, claridad y vocación pedagógica.",
  },
  {
    nombre: "Thot",
    img: `${IMG}/Thot.png`,
    alt: "Thot — dios del conocimiento",
    desc: "El dios del conocimiento y la escritura. Thot transforma conceptos complejos en aprendizaje claro, práctico y memorable.",
  },
];

// Pasa la posición del cursor (relativa a la tarjeta) a variables CSS --mx/--my
function seguirCursor(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function GuiasAprendizaje() {
  return (
    <>
      <h3 className="text-2xl font-bold text-center text-gray-900 mb-10 tracking-tight">
        Tus Guías de Aprendizaje
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        {GUIAS.map((g) => (
          <div
            key={g.nombre}
            onMouseMove={seguirCursor}
            className={`border border-emerald-200 rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400 transition-all duration-300 ${s.card}`}
          >
            <div className={`relative h-44 w-44 mx-auto mb-5 ${s.avatar}`}>
              <Image
                src={g.img}
                alt={g.alt}
                fill
                sizes="176px"
                className="object-contain"
              />
            </div>
            <h4 className="text-lg font-bold text-emerald-700 mb-2">{g.nombre}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{g.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
}
