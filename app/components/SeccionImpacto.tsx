"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Quote } from "lucide-react";

// Sección de impacto: contadores animados (al hacer scroll), testimonios y FAQ.
// Marca FUNDIPRODE (verde/dorado). Sin HUD azul.

const contadores = [
  { objetivo: 500, sufijo: "+", etiqueta: "Estudiantes activos" },
  { objetivo: 6, sufijo: "", etiqueta: "Proyectos activos" },
  { objetivo: 40, sufijo: "", etiqueta: "Niveles de aprendizaje" },
  { objetivo: 10, sufijo: "", etiqueta: "Insignias por ganar" },
];

const testimonios = [
  {
    texto:
      "Esta plataforma me ayudó a entender mis derechos como trabajador de una forma que ningún libro logró.",
    nombre: "Carlos M.",
    desc: "34 años, Cuenca",
    iniciales: "CM",
  },
  {
    texto:
      "Mis hijos ahora conocen sus derechos y saben cómo defenderlos. El juego de NNA es increíble.",
    nombre: "María V.",
    desc: "Madre de familia, Azuay",
    iniciales: "MV",
  },
  {
    texto:
      "Como docente, recomiendo Derechos en Línea a todos mis estudiantes. Es didáctico y gratuito.",
    nombre: "Prof. Ana R.",
    desc: "Cañar",
    iniciales: "AR",
  },
];

const faqs = [
  {
    q: "¿Es realmente gratis?",
    a: "Sí. El Nivel 1 de todos los módulos es completamente gratuito. Los niveles 2, 3 y 4 requieren una suscripción Premium.",
  },
  {
    q: "¿Quién puede usar la plataforma?",
    a: "Cualquier persona desde los 6 años. Tenemos contenido adaptado para niños, jóvenes y adultos.",
  },
  {
    q: "¿Cómo obtengo mi certificado?",
    a: "Completa todos los niveles de todos los módulos con al menos 70% en tu primer intento y el certificado se habilitará automáticamente en tu Perfil de Guardián.",
  },
  {
    q: "¿Qué es el Premium?",
    a: "El acceso Premium desbloquea los niveles 2, 3 y 4 de todos los módulos, te permite completar tu Perfil de Guardián y obtener tu certificado oficial.",
  },
  {
    q: "¿Puedo usar la plataforma desde el celular?",
    a: "Sí. La plataforma está optimizada para móviles, tablets y computadores.",
  },
];

// Cuenta de 0 al objetivo cuando `run` se activa.
function Contador({
  objetivo,
  sufijo,
  run,
}: {
  objetivo: number;
  sufijo: string;
  run: boolean;
}) {
  const [valor, setValor] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    let inicio: number | null = null;
    const dur = 1600;
    const tick = (now: number) => {
      if (inicio === null) inicio = now;
      const p = Math.min(1, (now - inicio) / dur);
      setValor(Math.round(objetivo * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, objetivo]);
  return (
    <span className="font-[family-name:var(--font-title)] text-4xl sm:text-5xl font-extrabold text-white">
      {valor}
      {sufijo}
    </span>
  );
}

export default function SeccionImpacto() {
  // Dispara los contadores cuando la sección entra en viewport (una vez).
  const refContadores = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = refContadores.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRun(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Acordeón FAQ: solo uno abierto a la vez.
  const [abierto, setAbierto] = useState<number | null>(0);

  return (
    <>
      {/* ===== 1.1 · CONTADORES ===== */}
      <section ref={refContadores} className="bg-[#4D8F6B] px-4 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {contadores.map((c) => (
            <div key={c.etiqueta} className="flex flex-col items-center gap-1">
              <Contador objetivo={c.objetivo} sufijo={c.sufijo} run={run} />
              <span className="font-[family-name:var(--font-body)] text-sm text-emerald-50">
                {c.etiqueta}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 1.2 · TESTIMONIOS ===== */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Lo que dicen nuestros usuarios
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonios.map((t) => (
              <div
                key={t.nombre}
                className="flex flex-col rounded-3xl border-2 border-[#4D8F6B]/30 bg-white p-7 shadow-sm transition-all hover:shadow-lg"
              >
                <Quote
                  className="mb-3 h-9 w-9 flex-shrink-0 text-[#C99A3A]"
                  aria-hidden="true"
                />
                <p className="flex-grow font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-700">
                  {t.texto}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4D8F6B] to-[#3a7355] font-[family-name:var(--font-title)] text-sm font-bold text-white">
                    {t.iniciales}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-title)] text-sm font-bold text-gray-900">
                      {t.nombre}
                    </p>
                    <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">
                      {t.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 1.3 · FAQ ===== */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Preguntas frecuentes
          </h2>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = abierto === i;
              return (
                <div
                  key={f.q}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setAbierto(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-[family-name:var(--font-title)] text-base font-semibold text-gray-900">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 flex-shrink-0 text-[#4D8F6B] transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-600">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
