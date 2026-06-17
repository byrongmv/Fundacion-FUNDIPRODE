"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import s from "./carruselProyectos.module.css";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

/**
 * Datos de los 6 proyectos, tomados de la cuadrícula actual de
 * "Nuestros Proyectos" (app/page.tsx). Se añade el color de fondo/acento
 * de la marca por proyecto (mapeo aprobado).
 *
 * slug: identifica la imagen de fondo gigante de cada proyecto. Cuando
 * exista un archivo con ese nombre en /public/.../fondos-carrusel/, la
 * portada (server component) lo detecta y lo pasa por la prop `fondos`.
 * Mientras no exista, se usa el texto tipográfico gigante.
 */
type Proyecto = {
  /** Identificador para la imagen de fondo (nombre del archivo) */
  slug: string;
  nombre: string;
  /** Nombre corto para el texto gigante de fondo */
  fondoTexto: string;
  descripcion: string;
  href: string;
  imagen: string;
  proximo: boolean;
  /** Color de fondo de la escena (transición 650ms) */
  bg: string;
  /** Color de acento (botón, badge, línea) */
  acento: string;
  /** Color del texto sobre el fondo */
  texto: string;
};

const proyectos: Proyecto[] = [
  {
    slug: "derechos",
    nombre: "Derechos en Línea (MOOCs)",
    fondoTexto: "Derechos",
    descripcion: "Cursos online interactivos sobre derechos ciudadanos.",
    href: "/proyectos/derechos-en-linea",
    imagen: `${IMG}/Logo%20proyecto%20derechos%20en%20linea.jpeg`,
    proximo: false,
    bg: "#06283D", // azul HUD
    acento: "#C99A3A", // dorado
    texto: "#FFFFFF",
  },
  {
    slug: "escuela",
    nombre: "Escuela Itinerante",
    fondoTexto: "Escuela",
    descripcion: "Formación jurídica presencial en comunidades rurales.",
    href: "/proyectos/escuela-itinerante",
    imagen: `${IMG}/Logo%20Proyecto%20Escuela%20Itinerante%20de%20Derechos.jpeg`,
    proximo: false,
    bg: "#4D8F6B", // verde FUNDIPRODE
    acento: "#C99A3A",
    texto: "#FFFFFF",
  },
  {
    slug: "mueve",
    nombre: "Mueve y Emprende 360°",
    fondoTexto: "Mueve",
    descripcion: "Emprendimiento, derechos laborales y cultura de paz.",
    href: "/proyectos/mueve-emprende",
    imagen: `${IMG}/Logo%20Proyecto%20Mueve.jpeg`,
    proximo: false,
    bg: "#C99A3A", // dorado
    acento: "#143626", // verde oscuro como acento sobre dorado
    texto: "#1A1206",
  },
  {
    slug: "yanapay",
    nombre: "Yanapay Digital",
    fondoTexto: "Yanapay",
    descripcion:
      "Apoyo digital y acceso a justicia para comunidades vulnerables.",
    href: "/proyectos/yanapay-digital",
    imagen: `${IMG}/Logo%20Proyecto%20Yanapay%20Digital.jpeg`,
    proximo: false,
    bg: "#0089FE", // azul digital
    acento: "#FFFFFF",
    texto: "#FFFFFF",
  },
  {
    slug: "mediacion",
    nombre: "Centro de Mediación",
    fondoTexto: "Mediación",
    descripcion: "Resolución alternativa de conflictos con enfoque comunitario.",
    href: "/proyectos/centro-mediacion",
    imagen: `${IMG}/Logo%20Proyecto%20Centro%20de%20Mediacion%20FUNDIPRODE.jpeg`,
    proximo: true,
    bg: "#2E6B4F", // verde oscuro derivado
    acento: "#C99A3A",
    texto: "#FFFFFF",
  },
  {
    slug: "guardianes",
    nombre: "Guardianes",
    fondoTexto: "Guardianes",
    descripcion: "Red de defensa de derechos en zonas rurales y periurbanas.",
    href: "/proyectos/guardianes",
    imagen: `${IMG}/Logo%20Proyecto%20Guardianes.jpeg`,
    proximo: true,
    bg: "#0B3D5C", // azul profundo derivado
    acento: "#C99A3A",
    texto: "#FFFFFF",
  },
];

const TOTAL = proyectos.length;

/** Devuelve el offset circular más corto entre i y el índice activo. */
function offsetCircular(i: number, activo: number, total: number): number {
  let off = i - activo;
  if (off > total / 2) off -= total;
  if (off < -total / 2) off += total;
  return off;
}

/** Estilo 3D de cada tarjeta según su distancia (offset) a la central. */
function estiloTarjeta(off: number): React.CSSProperties {
  const abs = Math.abs(off);
  const dir = Math.sign(off);

  // Posición central: grande, nítida, al frente.
  if (off === 0) {
    return {
      transform: "translateX(0) translateZ(120px) rotateY(0deg) scale(1.05)",
      filter: "blur(0px)",
      opacity: 1,
      zIndex: 30,
    };
  }

  // Laterales inmediatas: a los lados, rotadas y desenfocadas.
  if (abs === 1) {
    return {
      transform: `translateX(${dir * 300}px) translateZ(-40px) rotateY(${
        dir * -38
      }deg) scale(0.82)`,
      filter: "blur(2px) brightness(0.8)",
      opacity: 0.85,
      zIndex: 20,
    };
  }

  // Segundo anillo: más lejos, más pequeño y más desenfocado.
  if (abs === 2) {
    return {
      transform: `translateX(${dir * 470}px) translateZ(-220px) rotateY(${
        dir * -50
      }deg) scale(0.6)`,
      filter: "blur(5px) brightness(0.6)",
      opacity: 0.45,
      zIndex: 10,
    };
  }

  // El de más atrás (offset 3 / -3): casi oculto, centrado al fondo.
  return {
    transform: "translateX(0) translateZ(-420px) rotateY(0deg) scale(0.45)",
    filter: "blur(8px) brightness(0.45)",
    opacity: 0.15,
    zIndex: 1,
  };
}

/**
 * fondos: mapa slug -> ruta de imagen de fondo. Lo construye la portada
 * (server component) detectando qué archivos existen en
 * /public/Imagenes Fase 1 WEB FUNDIPRODE/fondos-carrusel/. Si un slug no
 * tiene imagen, ese proyecto muestra el texto gigante en su lugar.
 */
export default function CarruselProyectos({
  fondos = {},
}: {
  fondos?: Record<string, string>;
}) {
  const [activo, setActivo] = useState(0);

  // Pausa del autoplay: por hover del mouse o por foco del teclado.
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  // Respeto a la preferencia del sistema "reducir movimiento".
  const [reducirMovimiento, setReducirMovimiento] = useState(false);

  const rotar = useCallback((delta: number) => {
    setActivo((prev) => (prev + delta + TOTAL) % TOTAL);
  }, []);

  // Swipe táctil para móvil: arrastrar el dedo navega entre proyectos.
  // Se guarda el X inicial y, al soltar, se compara con un umbral. El gesto
  // pausa el autoplay (vía `foco`) y se reanuda al terminar. No interfiere
  // con el scroll vertical (solo reacciona a desplazamientos horizontales).
  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
    setFoco(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    const UMBRAL = 40; // px mínimos para contar como swipe
    if (dx <= -UMBRAL) rotar(1); // arrastrar hacia la izquierda → siguiente
    else if (dx >= UMBRAL) rotar(-1); // hacia la derecha → anterior
    touchX.current = null;
    setFoco(false);
  };

  // Navegación con teclado (flechas izquierda/derecha).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") rotar(-1);
      if (e.key === "ArrowRight") rotar(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rotar]);

  // Detecta (y sigue en vivo) la preferencia "prefers-reduced-motion".
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sincronizar = () => setReducirMovimiento(mq.matches);
    sincronizar();
    mq.addEventListener("change", sincronizar);
    return () => mq.removeEventListener("change", sincronizar);
  }, []);

  // AUTOPLAY: avanza solo al siguiente proyecto cada 2s.
  // Se PAUSA si el usuario interactúa (hover/foco) y se DETIENE por completo
  // si el sistema pide reducir movimiento (accesibilidad).
  // Depende de `activo`: cualquier cambio (manual o automático) reinicia el
  // contador, así un clic da 2s completos antes del siguiente avance.
  const pausado = hover || foco;
  useEffect(() => {
    if (pausado || reducirMovimiento) return;
    const id = setInterval(() => {
      setActivo((prev) => (prev + 1) % TOTAL);
    }, 2000);
    return () => clearInterval(id);
  }, [pausado, reducirMovimiento, activo]);

  const actual = proyectos[activo];

  // Variables CSS de color para el fondo/acento de la escena actual.
  const styleVars = {
    "--bg": actual.bg,
    "--acento": actual.acento,
    "--texto": actual.texto,
  } as React.CSSProperties;

  return (
    <section
      id="proyectos"
      className={s.wrapper}
      style={styleVars}
      aria-roledescription="carrusel"
      aria-label="Nuestros Proyectos"
      // Pausa el autoplay mientras el usuario mira con calma:
      // hover del mouse (escritorio) o foco del teclado (accesibilidad/móvil).
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFoco(true)}
      onBlur={() => setFoco(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Capa(s) de imagen de fondo gigante — opcional, una por proyecto.
          Solo se renderiza si existe el archivo correspondiente. */}
      {proyectos.map((p, i) => {
        const fondo = fondos[p.slug];
        return fondo ? (
          <div
            key={`bg-${p.slug}`}
            className={s.bgImagen}
            data-activa={i === activo}
            aria-hidden="true"
          >
            <Image src={fondo} alt="" fill sizes="100vw" priority={i === 0} />
          </div>
        ) : null;
      })}

      {/* Texto gigante de fondo (nombre del proyecto activo) */}
      <span className={s.textoFondo} aria-hidden="true">
        {actual.fondoTexto}
      </span>
      <div className={s.velo} aria-hidden="true" />

      {/* Encabezado */}
      <div className={s.encabezado}>
        <h2 className={s.titulo}>Nuestros Proyectos</h2>
        <p className={s.subtitulo}>
          Seis iniciativas diseñadas para transformar la educación en derechos
          en el Ecuador.
        </p>
      </div>

      {/* Flecha izquierda */}
      <button
        type="button"
        className={`${s.flechaNav} ${s.flechaIzq}`}
        onClick={() => rotar(-1)}
        aria-label="Proyecto anterior"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 18l-6-6 6-6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Escenario 3D */}
      <div className={s.escenario}>
        <div className={s.pista}>
          {proyectos.map((p, i) => {
            const off = offsetCircular(i, activo, TOTAL);
            const esCentral = off === 0;
            const estilo = estiloTarjeta(off);

            const contenido = (
              <>
                {p.proximo && <span className={s.badge}>Próximamente</span>}
                <div className={s.logoBox}>
                  <Image
                    src={p.imagen}
                    alt={p.nombre}
                    fill
                    sizes="110px"
                  />
                </div>
                <div className={s.acentoLinea} />
                <h3 className={s.nombre}>{p.nombre}</h3>
                <p className={s.desc}>{p.descripcion}</p>
                {esCentral && (
                  <Link href={p.href} className={s.cta}>
                    Ver proyecto <span className={s.flecha} aria-hidden="true">→</span>
                  </Link>
                )}
              </>
            );

            return (
              <div
                key={p.nombre}
                className={s.tarjeta}
                style={estilo}
                aria-hidden={!esCentral}
              >
                {esCentral ? (
                  // La central muestra contenido y su CTA enlaza al proyecto.
                  <div className={s.cuerpo}>{contenido}</div>
                ) : (
                  // Las laterales son un botón: al pulsarlas, rotan al centro.
                  <button
                    type="button"
                    className={s.cuerpo}
                    onClick={() => setActivo(i)}
                    aria-label={`Ver ${p.nombre}`}
                    tabIndex={-1}
                  >
                    {contenido}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Flecha derecha */}
      <button
        type="button"
        className={`${s.flechaNav} ${s.flechaDer}`}
        onClick={() => rotar(1)}
        aria-label="Proyecto siguiente"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 18l6-6-6-6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Puntos indicadores */}
      <div className={s.dots} role="tablist" aria-label="Seleccionar proyecto">
        {proyectos.map((p, i) => (
          <button
            key={p.nombre}
            type="button"
            className={s.dot}
            data-activo={i === activo}
            onClick={() => setActivo(i)}
            role="tab"
            aria-selected={i === activo}
            aria-label={p.nombre}
          />
        ))}
      </div>
    </section>
  );
}
