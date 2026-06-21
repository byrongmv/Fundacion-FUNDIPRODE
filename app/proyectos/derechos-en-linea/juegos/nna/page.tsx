"use client";

// =============================================================================
// "El Sendero de Pax" — Categoría Niñez y Adolescencia (Guardianes NNA)
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// CLON del motor tech/HUD "Tribunal digital" del juego hermano (Ciberseguridad).
// Mismo motor, mismo diseño; cambia el contenido (apunta a @/data/nna).
//
// Acto 1: Thot ENSEÑA (pista plegable). Acto 2: Themis RETA (caso + opciones).
// Acto 3: Pax PREMIA (balanza animada + veredicto + retro [+ ley en N3/N4]).
//
// NOVEDAD "El Sendero de Pax" (solo Niñez): si el caso tiene `cierreNarrativo`,
// se muestra en el Acto 3 como sello narrativo dorado que hace crecer el escudo.
// Es una capa LIGERA: no toca aciertos, dilemas ni accesibilidad.
//
// Reglas no negociables conservadas:
//  - El bloque de fundamento legal SOLO se renderiza si nivel.muestraLey (N3/N4).
//  - Contraste: paneles oscuros con texto claro; estados de acierto/error usan
//    relleno claro con texto OSCURO. Veredicto siempre con icono + texto.
//  - Accesibilidad: opciones <button>, foco visible, ≥44px, aria-live, teclado.
//  - prefers-reduced-motion respetado vía CSS (balanza al estado final).
//
// Progreso de sesión en estado de React (sin localStorage, por requisito).
// =============================================================================

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Scale,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Gavel,
  Sparkles,
  RotateCcw,
  Crosshair,
} from "lucide-react";
import type { Nivel } from "@/data/nna"; // solo tipo → datos NO entran al bundle
import s from "./juego.module.css";

const THOT = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Thot.png";
const THEMIS = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Themis.png";
const PAX = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Pax.png";

const LETRAS = ["A", "B", "C", "D"];

/* Corner-brackets HUD (las 4 esquinas angulares de un panel) */
function Brackets() {
  return (
    <>
      <span className={`${s.bracket} ${s.tl}`} aria-hidden="true" />
      <span className={`${s.bracket} ${s.tr}`} aria-hidden="true" />
      <span className={`${s.bracket} ${s.bl}`} aria-hidden="true" />
      <span className={`${s.bracket} ${s.br}`} aria-hidden="true" />
    </>
  );
}

/* ---------- Balanza de Pax (SVG animado, paleta dorado justicia) ----------
   "eq" equilibrio · "der" acierto (se asienta) · "izq" fallo (se desnivela)
   "tenso" dilema (oscila en desequilibrio tenso). */
function Balanza({
  estado,
  size = 132,
}: {
  estado: "eq" | "izq" | "der" | "tenso";
  size?: number;
}) {
  return (
    <span className={`${s.balanzaSvg} ${s[estado]}`} aria-hidden="true">
      <svg
        width={size}
        height={Math.round(size * 0.75)}
        viewBox="0 0 120 90"
        fill="none"
        role="presentation"
      >
        <rect x="57" y="22" width="6" height="50" rx="3" fill="#2e6b4f" />
        <rect x="38" y="72" width="44" height="7" rx="3.5" fill="#2e6b4f" />
        <g className={s.brazo}>
          <rect x="14" y="19" width="92" height="6" rx="3" fill="#c99a3a" />
          <line x1="22" y1="25" x2="14" y2="44" stroke="#c99a3a" strokeWidth="2.5" />
          <line x1="22" y1="25" x2="30" y2="44" stroke="#c99a3a" strokeWidth="2.5" />
          <path d="M10 44 H34 A12 12 0 0 1 10 44 Z" fill="#e0b73e" />
          <line x1="98" y1="25" x2="90" y2="44" stroke="#c99a3a" strokeWidth="2.5" />
          <line x1="98" y1="25" x2="106" y2="44" stroke="#c99a3a" strokeWidth="2.5" />
          <path d="M86 44 H110 A12 12 0 0 1 86 44 Z" fill="#e0b73e" />
        </g>
        <circle cx="60" cy="22" r="5.5" fill="#8a6e14" />
      </svg>
    </span>
  );
}

type Estado = { elegida: number | null; acertado: boolean | null };

// Nivel tal como llega de la API: meta siempre; casos null si está bloqueado.
type NivelConMeta = Omit<Nivel, "casos"> & {
  casos: Nivel["casos"] | null;
  premium: boolean;
  numCasos: number;
  tieneDilema: boolean;
};

export default function JuegoNNA() {
  // niveles = null mientras carga la API
  const [niveles, setNiveles] = useState<NivelConMeta[] | null>(null);
  const [categoria, setCategoria] = useState("");
  // null = pantalla de selección de nivel
  const [nivelIdx, setNivelIdx] = useState<number | null>(null);
  const [casoIdx, setCasoIdx] = useState(0);
  const [estado, setEstado] = useState<Estado>({ elegida: null, acertado: null });
  // completados[nivelIdx] = nº de casos resueltos en ese nivel (para el selector)
  const [completados, setCompletados] = useState<number[]>([]);
  const [tiembla, setTiembla] = useState(false);
  const [nivelTerminado, setNivelTerminado] = useState(false);
  const tituloRef = useRef<HTMLHeadingElement>(null);

  // Carga niveles desde la API: el contenido premium (casos 2-4) no llega si no
  // tienes acceso; queda como null y se muestra el paywall.
  useEffect(() => {
    fetch("/api/juegos/nna")
      .then((r) => r.json())
      .then((data) => {
        setNiveles(data.niveles);
        setCategoria(data.categoria);
        setCompletados(data.niveles.map(() => 0));
      })
      .catch(() => setNiveles([]));
  }, []);

  const nivel: NivelConMeta | null =
    nivelIdx === null || !niveles ? null : niveles[nivelIdx];
  const caso = nivel && nivel.casos ? nivel.casos[casoIdx] : null;

  // Lleva el foco al título al cambiar de caso (navegación por teclado)
  useEffect(() => {
    if (nivel && !nivelTerminado) tituloRef.current?.focus();
  }, [casoIdx, nivelIdx, nivelTerminado, nivel]);

  function abrirNivel(i: number) {
    setNivelIdx(i);
    setCasoIdx(0);
    setEstado({ elegida: null, acertado: null });
    setNivelTerminado(false);
  }

  function volverInicio() {
    setNivelIdx(null);
    setNivelTerminado(false);
  }

  function elegir(i: number) {
    if (!caso || estado.elegida !== null) return;
    const acertado = i === caso.correcta;
    setEstado({ elegida: i, acertado });
    if (acertado) {
      // Registrar como completado (sin duplicar conteo del mismo caso)
      setCompletados((prev) => {
        const next = [...prev];
        if (nivelIdx !== null && casoIdx + 1 > next[nivelIdx]) {
          next[nivelIdx] = casoIdx + 1;
        }
        return next;
      });
    } else {
      setTiembla(true);
      setTimeout(() => setTiembla(false), 420);
    }
  }

  function reintentar() {
    setEstado({ elegida: null, acertado: null });
  }

  // Guarda el progreso al completar un nivel (100%). El usuario se identifica
  // en el servidor por la sesión de Clerk; si no hay sesión (p. ej. Nivel 1
  // sin login), el POST responde 401 y se ignora silenciosamente.
  function guardarProgresoNivel(indiceNivel: number) {
    const total = niveles?.[indiceNivel]?.numCasos ?? 0;
    fetch("/api/progreso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modulo: "nna",
        tipo: "juego",
        nivel: indiceNivel + 1,
        puntaje: 100,
        totalPreguntas: total,
        respuestasCorrectas: total,
        completado: true,
      }),
    }).catch((err) => console.error("No se pudo guardar el progreso", err));
  }

  function avanzar() {
    if (!nivel || !nivel.casos) return;
    if (casoIdx + 1 >= nivel.casos.length) {
      setNivelTerminado(true);
      if (nivelIdx !== null) guardarProgresoNivel(nivelIdx);
    } else {
      setCasoIdx((c) => c + 1);
      setEstado({ elegida: null, acertado: null });
    }
  }

  // Estado de la balanza: equilibrada al inicio; acierto la asienta hacia la
  // justicia (derecha, dorado); fallo la desnivela (izquierda). En un DILEMA
  // acertado, expresa TENSIÓN (oscila en desequilibrio) en vez de equilibrarse.
  const estadoBalanza: "eq" | "izq" | "der" | "tenso" =
    estado.elegida === null
      ? "eq"
      : estado.acertado
        ? caso?.dilema
          ? "tenso"
          : "der"
        : "izq";

  // Spinner mientras la API carga los niveles.
  if (!niveles) {
    return (
      <div className="fixed inset-0 z-50 bg-[#06283D] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#0089FE] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // VISTA 1 · Selector de niveles ("selección de misión")
  // -------------------------------------------------------------------------
  if (nivel === null) {
    const avatarNivel: Record<number, { src: string; alt: string }> = {
      1: { src: THOT, alt: "Thot, el guía estudiante" },
      2: { src: THEMIS, alt: "Themis, la defensora" },
      3: { src: PAX, alt: "Pax, el mensajero de la paz" },
      4: { src: PAX, alt: "Pax, el mensajero de la paz" },
    };
    return (
      <div className={s.scope}>
        <div className={s.wrap}>
          <div className={`${s.topbar} ${s.reveal} ${s.d1}`}>
            <Link href="/proyectos/derechos-en-linea" className={s.btnGhost}>
              <ArrowLeft size={18} aria-hidden /> Volver a Derechos en Línea
            </Link>
          </div>
          <header className={`${s.panel} ${s.hero} ${s.reveal} ${s.d1}`}>
            <Brackets />
            <p className={`${s.hudLabel} ${s.lema}`}>
              Derechos en Línea · FUNDIPRODE
            </p>
            <h1>
              El Sendero de <span className={s.glow}>Pax</span>
            </h1>
            <p className={`${s.hudLabel} ${s.bajada}`}>
              Guardianes de la Niñez y la Adolescencia
            </p>
            <p className={s.intro}>
              {categoria}. Una aventura en tres actos: Thot te enseña una pista,
              Themis te plantea el caso y Pax inclina su balanza con el
              veredicto. En la senda de la Niñez, cada acierto hace crecer tu
              escudo. Selecciona tu misión para comenzar.
            </p>
            <div className={s.actos}>
              <span className={s.acto}>
                <b style={{ background: "#3fa8c8" }} /> Thot enseña
              </span>
              <span className={s.acto}>
                <b style={{ background: "#c2407a" }} /> Themis reta
              </span>
              <span className={s.acto}>
                <b style={{ background: "#c99a3a" }} /> Pax premia
              </span>
            </div>
          </header>

          <p className={`${s.hudLabel} ${s.selTitulo} ${s.reveal} ${s.d2}`}>
            Selección de misión
          </p>

          <div className={s.grid}>
            {niveles.map((nv, i) => {
              const total = nv.numCasos;
              const bloqueado = nv.casos === null;
              const hechos = completados[i] ?? 0;
              const pct = total ? Math.round((100 * hechos) / total) : 0;
              const av = avatarNivel[nv.id];
              const delay = [s.d2, s.d3, s.d4, s.d5][i] ?? s.d5;
              return (
                <button
                  key={nv.slug}
                  className={`${s.cardNivel} ${s.reveal} ${delay}`}
                  style={{ ["--acento" as string]: nv.acento }}
                  onClick={() => abrirNivel(i)}
                  aria-label={`Nivel ${nv.id}, ${nv.nombre}, ${nv.edad}. Tema: ${nv.tema}. Progreso ${hechos} de ${total} casos.`}
                >
                  <span className={s.cardNivelHead}>
                    <span className={`${s.hudLabel} ${s.eti}`}>
                      Nivel {nv.id} · {nv.nombre}
                    </span>
                    <span className={s.codigo}>
                      {String(nv.id).padStart(2, "0")} / 04
                    </span>
                  </span>
                  <span className={s.cardNivelBody}>
                    <span className={s.avatarNivel}>
                      <Image
                        src={av.src}
                        alt={av.alt}
                        width={46}
                        height={46}
                        style={{ height: "auto" }}
                      />
                    </span>
                    <span>
                      <span className={s.titulo}>
                        <h2>{nv.tema}</h2>
                      </span>
                      <p className={s.edad}>{nv.edad}</p>
                    </span>
                  </span>
                  <span className={s.tema}>
                    <span className={s.chip}>{total} casos</span>
                    <span className={s.chip}>
                      {nv.muestraLey ? "Con fundamento legal" : "Sin tecnicismos"}
                    </span>
                    {nv.tieneDilema && (
                      <span className={`${s.chip} ${s.chipDilema}`}>
                        Incluye dilemas
                      </span>
                    )}
                    {bloqueado && <span className={s.chip}>🔒 Premium</span>}
                  </span>
                  <span className={s.prog}>
                    <span className={s.pista}>
                      <i style={{ width: `${pct}%` }} />
                    </span>
                    <span>
                      {hechos}/{total}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Nivel premium sin acceso: el servidor retuvo los casos (null) → paywall.
  if (nivel.casos === null) {
    return (
      <div className={s.scope} style={{ ["--acento" as string]: nivel.acento }}>
        <div className={s.wrap}>
          <div
            className={`${s.panel} ${s.marco}`}
            style={{ textAlign: "center", padding: "2rem" }}
          >
            <div style={{ fontSize: "3rem" }}>🔒</div>
            <h2>Contenido Premium</h2>
            <p>
              Activa Premium para jugar el Nivel {nivel.id} — {nivel.tema}.
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
                marginTop: 16,
              }}
            >
              <Link href="/pago" className={s.btnPrimario}>
                Ver planes Premium →
              </Link>
              <button className={s.btnGhost} onClick={volverInicio}>
                ← Elegir otra misión
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // VISTA 3 · Cierre de nivel (sello de Pax)
  // -------------------------------------------------------------------------
  if (nivelTerminado) {
    return (
      <div className={s.scope} style={{ ["--acento" as string]: nivel.acento }}>
        <div className={s.wrap}>
          <div className={`${s.panel} ${s.marco} ${s.reveal} ${s.d1}`}>
            <Brackets />
            <div className={s.final}>
              <div className={s.finalAvatar}>
                <Image
                  src={PAX}
                  alt="Pax, el mensajero de la paz, con su balanza dorada"
                  width={104}
                  height={104}
                  style={{ height: "auto" }}
                />
              </div>
              <span className={s.sello}>
                <Sparkles size={15} aria-hidden /> Sello de Pax · Nivel {nivel.id}{" "}
                completado
              </span>
              <h2>{nivel.tema}</h2>
              <p className={s.cierreTexto}>{nivel.cierrePax}</p>
              <div className={s.finalAcciones}>
                <button
                  className={s.btnPrimario}
                  onClick={() => abrirNivel(nivelIdx!)}
                >
                  <RotateCcw size={18} aria-hidden /> Repetir nivel
                </button>
                <button className={s.btnGhost} onClick={volverInicio}>
                  <ArrowLeft size={18} aria-hidden /> Elegir otra misión
                </button>
                <Link href="/proyectos/derechos-en-linea" className={s.btnGhost}>
                  Salir a Derechos en Línea
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // VISTA 2 · Caso en 3 actos
  // -------------------------------------------------------------------------
  const resuelto = estado.elegida !== null;
  const acertado = estado.acertado === true;

  return (
    <div className={s.scope} style={{ ["--acento" as string]: nivel.acento }}>
      <div className={s.wrap}>
        {/* Barra superior: volver + progreso 1..5 */}
        <div className={`${s.topbar} ${s.reveal} ${s.d1}`}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Link href="/proyectos/derechos-en-linea" className={s.btnGhost}>
              <ArrowLeft size={18} aria-hidden /> Derechos en Línea
            </Link>
            <button className={s.btnGhost} onClick={volverInicio}>
              Misiones
            </button>
          </div>
          <div
            className={s.pasos}
            role="img"
            aria-label={`Caso ${casoIdx + 1} de ${nivel.casos.length}`}
          >
            {nivel.casos.map((_, i) => (
              <b
                key={i}
                className={
                  i < casoIdx ? s.ok : i === casoIdx ? s.act : undefined
                }
              />
            ))}
          </div>
        </div>

        <div
          className={`${s.panel} ${s.marco} ${s.reveal} ${s.d2}`}
          key={`${nivelIdx}-${casoIdx}`}
        >
          <Brackets />
          <div className={s.meta}>
            <span className={`${s.hudLabel} ${s.mig}`}>
              <Crosshair size={14} aria-hidden /> Caso{" "}
              <span className={s.casoNum}>
                {String(casoIdx + 1).padStart(2, "0")}
              </span>{" "}
              / {String(nivel.casos.length).padStart(2, "0")} · {caso!.aspecto}
            </span>
            {caso!.dilema && (
              <span className={s.badgeDilema}>
                <Scale size={13} aria-hidden /> Dilema
              </span>
            )}
          </div>

          {/* ---------- ACTO 1 · Thot ENSEÑA (plegable) ---------- */}
          <details className={s.thotPista}>
            <span className={`${s.avatarRol} ${s.avatarThot}`}>
              <Image
                src={THOT}
                alt="Thot, el guía estudiante, que enseña"
                width={42}
                height={42}
                style={{ height: "auto" }}
              />
            </span>
            <div style={{ flex: 1 }}>
              <summary className={s.pistaLabel}>
                <Lightbulb size={15} aria-hidden /> Briefing de Thot (toca para
                abrir)
              </summary>
              <p className={s.pistaCuerpo}>{caso!.pistaThot}</p>
            </div>
          </details>

          {/* ---------- ACTO 2 · Themis RETA con el caso ---------- */}
          <div className={s.themisFila}>
            <span className={`${s.avatarRol} ${s.avatarThemis}`}>
              <Image
                src={THEMIS}
                alt="Themis, la defensora, que reta"
                width={52}
                height={52}
                style={{ height: "auto" }}
              />
            </span>
            <div>
              <p className={s.quien}>Themis te reta</p>
              <h1 className={s.enunciado} tabIndex={-1} ref={tituloRef}>
                {caso!.enunciado}
              </h1>
            </div>
          </div>

          <div
            className={s.opciones}
            role="group"
            aria-label="Opciones de respuesta"
          >
            {caso!.opciones.map((op, i) => {
              const esElegida = estado.elegida === i;
              const esCorrecta = i === caso!.correcta;
              let clase = s.opcion;
              if (resuelto && esCorrecta) clase = `${s.opcion} ${s.correcta}`;
              else if (resuelto && esElegida && !esCorrecta)
                clase = `${s.opcion} ${s.errada}`;
              if (tiembla && esElegida) clase += ` ${s.tiembla}`;
              return (
                <button
                  key={i}
                  className={clase}
                  onClick={() => elegir(i)}
                  disabled={resuelto}
                  aria-pressed={esElegida}
                >
                  <span className={s.letra}>{LETRAS[i]}</span>
                  <span className={s.opcionTexto}>{op}</span>
                  {resuelto && esCorrecta && (
                    <CheckCircle2 className={s.iconoEstado} size={22} aria-hidden />
                  )}
                  {resuelto && esElegida && !esCorrecta && (
                    <XCircle className={s.iconoEstado} size={22} aria-hidden />
                  )}
                </button>
              );
            })}
          </div>

          {/* ---------- ACTO 3 · Pax: balanza + veredicto + retro ---------- */}
          {resuelto && (
            <>
              <div className={s.veredicto}>
                <div className={s.balanzaCol}>
                  <span className={`${s.avatarRol} ${s.avatarPax}`}>
                    <Image
                      src={PAX}
                      alt="Pax con su balanza emite el veredicto"
                      width={62}
                      height={62}
                      style={{ height: "auto" }}
                    />
                  </span>
                  <Balanza estado={estadoBalanza} />
                  <span className={`${s.hudLabel} ${s.balanzaPie}`}>
                    {caso!.dilema && acertado ? "En tensión" : "Veredicto"}
                  </span>
                </div>
                <div
                  className={`${s.retro} ${acertado ? s.bien : s.mal}`}
                  aria-live="assertive"
                >
                  <p className={s.retroTitulo}>
                    {acertado ? (
                      <>
                        <ShieldCheck size={20} aria-hidden /> Veredicto: acertaste
                      </>
                    ) : (
                      <>
                        <Gavel size={20} aria-hidden /> Veredicto: revisa de nuevo
                      </>
                    )}
                  </p>
                  <p>{acertado ? caso!.retroAcierto : caso!.retroFallo}</p>
                </div>
              </div>

              {/* "El Sendero de Pax": sello narrativo (solo casos de Niñez con
                  cierreNarrativo, y solo cuando se acertó: el escudo crece). */}
              {acertado && caso!.cierreNarrativo && (
                <div className={s.selloNarrativo} aria-live="polite">
                  <Sparkles className={s.estrella} size={20} aria-hidden />
                  <p>
                    <span aria-hidden="true">✦ </span>
                    {caso!.cierreNarrativo}
                  </p>
                </div>
              )}

              {/* Bloque de fundamento legal: SOLO niveles 3 y 4 */}
              {nivel.muestraLey && (
                <div className={s.bloqueLegal}>
                  <p className={s.titf}>
                    <Scale size={14} aria-hidden /> Fundamento legal
                  </p>
                  <dl>
                    <dt>Derecho</dt>
                    <dd>{caso!.legal.derecho}</dd>
                    <dt>Norma</dt>
                    <dd>{caso!.legal.ley}</dd>
                    <dt>Referencia</dt>
                    <dd>{caso!.legal.articulo}</dd>
                  </dl>
                </div>
              )}

              <div className={s.pieJuego}>
                {!acertado && (
                  <button className={s.btnGhost} onClick={reintentar}>
                    <RotateCcw size={18} aria-hidden /> Intentar de nuevo
                  </button>
                )}
                <button className={s.btnPrimario} onClick={avanzar}>
                  {casoIdx + 1 >= nivel.casos.length ? (
                    <>
                      Cerrar con Pax <Sparkles size={18} aria-hidden />
                    </>
                  ) : (
                    <>
                      Siguiente caso <ArrowRight size={18} aria-hidden />
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
