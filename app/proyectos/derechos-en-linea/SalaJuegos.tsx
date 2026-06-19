// =============================================================================
// Sala de Juicios — sección de juegos interactivos de "Derechos en Línea".
// Cuadrícula de tarjetas con estética tech/HUD (coherente con el juego).
// Pensada para CRECER: añadir un juego = añadir un objeto a JUEGOS.
// Componente de servidor (solo enlaces e imágenes, sin interactividad).
// =============================================================================

import Link from "next/link";
import Image from "next/image";
import { Scale, ArrowRight, Lock, Gamepad2 } from "lucide-react";
import s from "./salaJuegos.module.css";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

type Juego = {
  slug: string;
  categoria: string;
  titulo: string;
  descripcion: string;
  chips: string[];
  href?: string; // presente solo si está disponible
  imagen?: string;
  alt?: string;
  disponible: boolean;
  /** Señal de bloqueo Premium parcial (Nivel 1 gratis; niveles 2-4 Premium) */
  premium?: boolean;
};

// Para añadir un juego nuevo, agrega un objeto aquí (la cuadrícula se ajusta sola).
const JUEGOS: Juego[] = [
  {
    slug: "ciberseguridad",
    categoria: "Ciberseguridad y datos",
    titulo: "El Juicio de Themis",
    descripcion:
      "Protege tus datos en el mundo digital: apps, redes, consentimiento y datos sensibles. De la niñez al liderazgo.",
    chips: ["4 niveles", "20 casos", "6 a +18 años"],
    href: "/proyectos/derechos-en-linea/juegos/ciberseguridad",
    imagen: `${IMG}/Themis.png`,
    alt: "Themis, la defensora, personaje del juego",
    disponible: true,
  },
  {
    slug: "nna",
    categoria: "Niñez y adolescencia",
    titulo: "Guardianes NNA",
    descripcion:
      "Los derechos de niñas, niños y adolescentes, explicados para jugarse y defenderse. De la niñez al liderazgo.",
    chips: ["4 niveles", "20 casos", "6 a +18 años"],
    href: "/proyectos/derechos-en-linea/juegos/nna",
    imagen: `${IMG}/Pax.png`,
    alt: "Pax, el mensajero de la paz, personaje del juego",
    disponible: true,
  },
  {
    slug: "genero-laboral",
    categoria: "Género y trabajo",
    titulo: "Igualdad en juego",
    descripcion:
      "Derechos de género en el entorno laboral: igualdad, acoso, maternidad y no discriminación. Nivel 1 gratis; niveles avanzados Premium.",
    chips: ["4 niveles", "20 casos", "Nivel 1 gratis"],
    href: "/proyectos/derechos-en-linea/juegos/genero-laboral",
    imagen: `${IMG}/Themis.png`,
    alt: "Themis, la defensora, personaje del juego",
    disponible: true,
    premium: true,
  },
  {
    slug: "ambiental",
    categoria: "Derecho ambiental",
    titulo: "Defensores del Agua",
    descripcion:
      "Agua, ambiente sano y derechos de la naturaleza: en cada caso decides qué derecho está en juego y de quién es. Nivel 1 gratis; niveles avanzados Premium.",
    chips: ["4 niveles", "20 casos", "Nivel 1 gratis"],
    href: "/proyectos/derechos-en-linea/juegos/ambiental",
    imagen: `${IMG}/Pax.png`,
    alt: "Pax, el mensajero de la paz, personaje del juego",
    disponible: true,
    premium: true,
  },
  {
    slug: "mecanismos",
    categoria: "Mecanismos de protección",
    titulo: "Ruta de la Justicia",
    descripcion:
      "Acciones constitucionales y vías reales para exigir y proteger tus derechos: en cada caso decides qué mecanismo corresponde y a qué institución acudir. Nivel 1 gratis; niveles avanzados Premium.",
    chips: ["4 niveles", "20 casos", "Nivel 1 gratis"],
    href: "/proyectos/derechos-en-linea/juegos/mecanismos",
    imagen: `${IMG}/Themis.png`,
    alt: "Themis, la defensora, personaje del juego",
    disponible: true,
    premium: true,
  },
];

const DELAYS = [s.d1, s.d2, s.d3, s.d4, s.d5];

export default function SalaJuegos() {
  return (
    <section className={s.seccion} aria-labelledby="sala-juegos-titulo">
      <div className={s.wrap}>
        <div className={`${s.head} ${s.reveal} ${s.d1}`}>
          <span className={s.eti}>
            <Gamepad2 size={14} aria-hidden /> Sala de Juicios
          </span>
          <h2 id="sala-juegos-titulo">
            Aprende <b>jugando</b>
          </h2>
          <p>
            Juegos interactivos donde cada caso te enseña un derecho. Pon a prueba
            tu criterio y conviértete en guardián de tus derechos en línea.
          </p>
        </div>

        <div className={s.grid}>
          {JUEGOS.map((j, i) => {
            const delay = DELAYS[Math.min(i + 1, DELAYS.length - 1)];

            // --- Tarjeta disponible (enlace al juego) ---
            if (j.disponible && j.href) {
              return (
                <Link
                  key={j.slug}
                  href={j.href}
                  className={`${s.card} ${s.reveal} ${delay}`}
                  aria-label={`Jugar ${j.titulo}. Categoría ${j.categoria}.${
                    j.premium ? " Nivel 1 gratis; niveles 2 a 4 Premium." : ""
                  }`}
                >
                  <span className={s.thumb}>
                    <span className={s.halo} aria-hidden />
                    {j.premium && (
                      <span className={s.premiumBadge}>
                        <Lock size={11} aria-hidden /> Niveles 2-4 Premium
                      </span>
                    )}
                    {j.imagen && (
                      <Image
                        src={j.imagen}
                        alt={j.alt ?? j.titulo}
                        width={88}
                        height={88}
                        style={{ height: "auto", position: "relative" }}
                      />
                    )}
                  </span>
                  <span className={s.cat}>
                    <Scale size={13} aria-hidden /> {j.categoria}
                  </span>
                  <h3 className={s.titulo}>{j.titulo}</h3>
                  <p className={s.desc}>{j.descripcion}</p>
                  <span className={s.chips}>
                    {j.chips.map((c) => (
                      <span key={c} className={s.chip}>
                        {c}
                      </span>
                    ))}
                  </span>
                  <span className={s.cta}>
                    Entrar a jugar <ArrowRight size={18} aria-hidden />
                  </span>
                </Link>
              );
            }

            // --- Tarjeta "Próximamente" (no enlazable) ---
            return (
              <div
                key={j.slug}
                className={`${s.card} ${s.cardSoon} ${s.reveal} ${delay}`}
                aria-label={`${j.titulo}. ${j.categoria}. Próximamente.`}
              >
                <span className={s.thumb}>
                  <Lock className={s.lock} size={34} aria-hidden />
                </span>
                <span className={s.cat}>
                  <Scale size={13} aria-hidden /> {j.categoria}
                </span>
                <h3 className={s.titulo}>{j.titulo}</h3>
                <p className={s.desc}>{j.descripcion}</p>
                <span className={s.ctaSoon}>Próximamente</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
