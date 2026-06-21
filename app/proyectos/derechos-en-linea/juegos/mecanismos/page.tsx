"use client";

// =============================================================================
// "Ruta de la Justicia" — Categoría Mecanismos de protección
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// MISMO motor tech/HUD "Tribunal digital" de los juegos hermanos, REUTILIZANDO
// la doble decisión del juego ambiental, con el SEGUNDO TOQUE AMPLIADO a N cartas
// (2 a 4 instituciones, una correcta):
//
//   Acto 1: Thot ENSEÑA (pista plegable).
//   Acto 2: Themis RETA con DOBLE DECISIÓN:
//       TOQUE 1) ¿Qué MECANISMO / acción corresponde?  (botones-opción)
//       TOQUE 2) ¿A qué INSTITUCIÓN acudo?             (N cartas, 2 a 4)
//     El acierto exige ACERTAR LAS DOS.
//   Acto 3: THEMIS (no Pax) cierra y dicta la RUTA: por qué ese mecanismo y por
//     qué esa institución (rol de Themis: reta / sentencia).
//
// Graduación por nivel (ver data/mecanismos.ts):
//   - N1 Niñez: SOLO el toque de INSTITUCIÓN/ayudante ("¿a quién pido ayuda?");
//     el toque de mecanismo se apaga (`soloInstitucion`). Con `cierreNarrativo`
//     dorado. Sin leyes en pantalla.
//   - N2 Adolescencia: ambos toques; mecanismo natural (3 opciones); 2-3 cartas.
//   - N3 Adultos jóvenes: ambos toques; 4 opciones; 4 cartas vecinas; ley visible.
//   - N4 Liderazgo: dilemas (balanza en tensión); casos límite; norma fina.
//
// BLOQUEO PREMIUM (mismo patrón useRole de los juegos hermanos): Nivel 1 LIBRE;
// niveles 2-4 PREMIUM (candado + chip + paywall HUD → /pago).
//
// Reglas no negociables conservadas:
//   - El bloque legal SOLO se renderiza si nivel.muestraLey (N3/N4).
//   - Contraste: paneles oscuros con texto claro; acierto/error con relleno claro
//     y texto OSCURO (en ambos toques). Veredicto con icono + texto.
//   - Accesibilidad: opciones y cartas son <button>, foco visible, ≥44px,
//     aria-live en la retro, teclado. prefers-reduced-motion respetado vía CSS.
//
// Progreso de sesión en estado de React. Al completar un nivel: POST a
// /api/progreso con modulo "mecanismos_juego".
//
// PENDIENTES JURÍDICOS (ver data/mecanismos.ts): numeración COIP de delitos
// digitales; rangos exactos de subsecciones LOGJCC; estructura orgánica vigente
// de DINAPEN/ECU911. Reconfirmar en el Registro Oficial antes de publicar.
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
  Lock,
  Landmark,
  Building2,
  Search,
  Phone,
  School,
  Stethoscope,
  MessageCircle,
  Compass,
} from "lucide-react";
import {
  type Nivel,
  type Caso,
} from "@/data/mecanismos"; // solo tipos → datos NO entran al bundle
import s from "./juego.module.css";

const THOT = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Thot.png";
const THEMIS = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Themis.png";

const LETRAS = ["A", "B", "C", "D"];

/** Resuelve el nombre del ícono de carta de institución a su componente lucide. */
function IconoInstitucion({
  nombre,
  size = 20,
}: {
  nombre: string;
  size?: number;
}) {
  switch (nombre) {
    case "Scale":
      return <Scale size={size} aria-hidden />;
    case "Gavel":
      return <Gavel size={size} aria-hidden />;
    case "Landmark":
      return <Landmark size={size} aria-hidden />;
    case "Building2":
      return <Building2 size={size} aria-hidden />;
    case "Search":
      return <Search size={size} aria-hidden />;
    case "ShieldCheck":
      return <ShieldCheck size={size} aria-hidden />;
    case "Phone":
      return <Phone size={size} aria-hidden />;
    case "School":
      return <School size={size} aria-hidden />;
    case "Stethoscope":
      return <Stethoscope size={size} aria-hidden />;
    case "MessageCircle":
      return <MessageCircle size={size} aria-hidden />;
    case "XCircle":
      return <XCircle size={size} aria-hidden />;
    default:
      return <Compass size={size} aria-hidden />;
  }
}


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

/* ---------- Balanza (SVG animado, paleta dorado justicia) ----------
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

// Estado del caso. La doble decisión se modela en dos pasos:
//   - mecanismoIdx: opción de mecanismo elegida (null = aún no). En N1
//     (soloInstitucion) NO se usa.
//   - institucionIdx: índice de la carta de institución elegida (null = aún no).
// Un caso está "resuelto" cuando:
//   - N1 (soloInstitucion): tras elegir la institución/ayudante.
//   - N2-N4: tras elegir el mecanismo Y la institución.
type Estado = {
  mecanismoIdx: number | null;
  institucionIdx: number | null;
};

const ESTADO_INICIAL: Estado = { mecanismoIdx: null, institucionIdx: null };

/** ¿El caso ya está resuelto (listo para mostrar el Acto 3)? */
function casoResuelto(caso: Caso, e: Estado): boolean {
  if (caso.soloInstitucion) return e.institucionIdx !== null; // N1: basta institución
  return e.mecanismoIdx !== null && e.institucionIdx !== null; // N2-N4: ambos toques
}

/** ¿Se acertó TODO lo exigido por el caso? */
function casoAcertado(caso: Caso, e: Estado): boolean {
  const instOk = e.institucionIdx === caso.institucionCorrecta;
  if (caso.soloInstitucion) return instOk;
  return e.mecanismoIdx === caso.correcta && instOk;
}

// Nivel tal como llega de la API: meta siempre; casos null si está bloqueado.
type NivelConMeta = Omit<Nivel, "casos"> & {
  casos: Nivel["casos"] | null;
  premium: boolean;
  numCasos: number;
  tieneDilema: boolean;
};

export default function JuegoMecanismos() {
  // niveles = null mientras carga la API
  const [niveles, setNiveles] = useState<NivelConMeta[] | null>(null);
  const [categoria, setCategoria] = useState("");
  // null = pantalla de selección de nivel
  const [nivelIdx, setNivelIdx] = useState<number | null>(null);
  const [casoIdx, setCasoIdx] = useState(0);
  const [estado, setEstado] = useState<Estado>(ESTADO_INICIAL);
  // completados[nivelIdx] = nº de casos resueltos en ese nivel (para el selector)
  const [completados, setCompletados] = useState<number[]>([]);
  const [tiembla, setTiembla] = useState<"mecanismo" | "institucion" | null>(
    null
  );
  const [nivelTerminado, setNivelTerminado] = useState(false);
  // Cuando se intenta abrir un nivel Premium sin acceso, guardamos su índice
  // para mostrar el paywall en lugar del juego.
  const [paywallIdx, setPaywallIdx] = useState<number | null>(null);
  const tituloRef = useRef<HTMLHeadingElement>(null);

  // Carga niveles desde la API: el contenido premium (casos 2-4) no llega si no
  // tienes acceso; queda como null y se muestra el paywall.
  useEffect(() => {
    fetch("/api/juegos/mecanismos")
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

  function intentarAbrirNivel(i: number) {
    const nv = niveles?.[i];
    if (!nv) return;
    // Bloqueo Premium: el servidor retuvo los casos (null) → paywall, no se abre.
    if (nv.casos === null) {
      setPaywallIdx(i);
      setNivelIdx(null);
      setNivelTerminado(false);
      return;
    }
    abrirNivel(i);
  }

  function abrirNivel(i: number) {
    setPaywallIdx(null);
    setNivelIdx(i);
    setCasoIdx(0);
    setEstado(ESTADO_INICIAL);
    setNivelTerminado(false);
  }

  function volverInicio() {
    setNivelIdx(null);
    setNivelTerminado(false);
    setPaywallIdx(null);
  }

  function sacude(cual: "mecanismo" | "institucion") {
    setTiembla(cual);
    setTimeout(() => setTiembla(null), 420);
  }

  // --- Primer toque: ¿qué mecanismo? (N2-N4) ---
  function elegirMecanismo(i: number) {
    if (!caso || caso.soloInstitucion || estado.mecanismoIdx !== null) return;
    const next: Estado = { ...estado, mecanismoIdx: i };
    setEstado(next);
    if (i !== caso.correcta) sacude("mecanismo");
  }

  // --- Segundo toque: ¿a qué institución? (todos los niveles; único en N1) ---
  function elegirInstitucion(i: number) {
    if (!caso || estado.institucionIdx !== null) return;
    // En N2-N4 el mecanismo debe elegirse antes que la institución.
    if (!caso.soloInstitucion && estado.mecanismoIdx === null) return;
    const next: Estado = { ...estado, institucionIdx: i };
    setEstado(next);
    if (i !== caso.institucionCorrecta) sacude("institucion");
    finalizarSiResuelto(caso, next);
  }

  // Si el caso queda resuelto y se acertó TODO, lo cuenta como completado.
  function finalizarSiResuelto(c: Caso, e: Estado) {
    if (!casoResuelto(c, e)) return;
    if (casoAcertado(c, e)) {
      setCompletados((prev) => {
        const nextArr = [...prev];
        if (nivelIdx !== null && casoIdx + 1 > nextArr[nivelIdx]) {
          nextArr[nivelIdx] = casoIdx + 1;
        }
        return nextArr;
      });
    }
  }

  function reintentar() {
    setEstado(ESTADO_INICIAL);
  }

  // Guarda el progreso al completar un nivel (100%). El usuario se identifica
  // en el servidor por la sesión de Clerk; si no hay sesión, el POST responde
  // 401 y se ignora silenciosamente.
  function guardarProgresoNivel(indiceNivel: number) {
    const total = niveles?.[indiceNivel]?.numCasos ?? 0;
    fetch("/api/progreso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modulo: "mecanismos_juego",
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
      setEstado(ESTADO_INICIAL);
    }
  }

  const resuelto = caso ? casoResuelto(caso, estado) : false;
  const acertado = caso ? casoAcertado(caso, estado) : false;
  // ¿Toca mostrar el toque de institución? En N1 es el único toque (siempre).
  // En N2-N4, una vez elegido el mecanismo.
  const mostrarInstitucion =
    !!caso &&
    (caso.soloInstitucion || estado.mecanismoIdx !== null);

  // Estado de la balanza.
  const estadoBalanza: "eq" | "izq" | "der" | "tenso" = !resuelto
    ? "eq"
    : acertado
      ? caso?.dilema
        ? "tenso"
        : "der"
      : "izq";

  // -------------------------------------------------------------------------
  // VISTA PAYWALL · Bloqueo Premium
  // -------------------------------------------------------------------------
  // Spinner mientras la API carga los niveles.
  if (!niveles) {
    return (
      <div className="fixed inset-0 z-50 bg-[#06283D] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#0089FE] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (paywallIdx !== null) {
    const nvBloqueado = niveles[paywallIdx];
    return (
      <div className={s.scope}>
        <div className={s.wrap}>
          <div className={`${s.topbar} ${s.reveal} ${s.d1}`}>
            <Link href="/proyectos/derechos-en-linea" className={s.btnGhost}>
              <ArrowLeft size={18} aria-hidden /> Volver a Derechos en Línea
            </Link>
          </div>
          <div
            className={`${s.panel} ${s.marco} ${s.reveal} ${s.d2}`}
            role="region"
            aria-label="Contenido Premium"
          >
            <Brackets />
            <div className={s.paywall}>
              <span className={s.paywallIcono}>
                <Lock size={42} aria-hidden />
              </span>
              <span className={s.paywallSello}>
                <Sparkles size={14} aria-hidden /> Contenido Premium
              </span>
              <h2>
                Nivel {nvBloqueado.id} · {nvBloqueado.nombre}
              </h2>
              <p className={s.paywallTexto}>
                El Nivel 1 es gratuito para todos. Para jugar este y los demás
                niveles avanzados de “Ruta de la Justicia”, activa Premium.
              </p>
              <p className={s.paywallNivel}>
                {nvBloqueado.tema} · {nvBloqueado.edad}
              </p>
              <div className={s.paywallAcciones}>
                <Link href="/pago" className={s.btnPremium}>
                  <Sparkles size={18} aria-hidden /> Ver planes Premium
                </Link>
                <button className={s.btnGhost} onClick={volverInicio}>
                  <ArrowLeft size={18} aria-hidden /> Elegir otra misión
                </button>
              </div>
            </div>
          </div>
        </div>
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
      3: { src: THEMIS, alt: "Themis, la defensora" },
      4: { src: THEMIS, alt: "Themis, la defensora" },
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
              Ruta de la <span className={s.glow}>Justicia</span>
            </h1>
            <p className={`${s.hudLabel} ${s.bajada}`}>
              Mecanismos de protección: qué acción tomar y a qué puerta tocar
            </p>
            <p className={s.intro}>
              {categoria}. Una aventura en tres actos: Thot te enseña una pista,
              Themis te plantea el caso con doble decisión —qué mecanismo y a qué
              institución acudir— y dicta la ruta con su balanza. El Nivel 1 es
              libre para todos; los niveles avanzados son Premium. Selecciona tu
              misión para comenzar.
            </p>
            <div className={s.actos}>
              <span className={s.acto}>
                <b style={{ background: "#3fa8c8" }} /> Thot enseña
              </span>
              <span className={s.acto}>
                <b style={{ background: "#c2407a" }} /> Themis reta
              </span>
              <span className={s.acto}>
                <b style={{ background: "#c99a3a" }} /> Themis dicta la ruta
              </span>
            </div>
          </header>

          <p className={`${s.hudLabel} ${s.selTitulo} ${s.reveal} ${s.d2}`}>
            Selección de misión
          </p>

          <div className={s.grid}>
            {niveles.map((nv, i) => {
              const total = nv.numCasos;
              const hechos = completados[i] ?? 0;
              const pct = total ? Math.round((100 * hechos) / total) : 0;
              const av = avatarNivel[nv.id];
              const delay = [s.d2, s.d3, s.d4, s.d5][i] ?? s.d5;
              const bloqueado = nv.casos === null;
              return (
                <button
                  key={nv.slug}
                  className={`${s.cardNivel} ${bloqueado ? s.bloqueado : ""} ${s.reveal} ${delay}`}
                  style={{ ["--acento" as string]: nv.acento }}
                  onClick={() => intentarAbrirNivel(i)}
                  aria-label={
                    bloqueado
                      ? `Nivel ${nv.id}, ${nv.nombre}, ${nv.edad}. Tema: ${nv.tema}. Contenido Premium: bloqueado, requiere activar Premium para jugar.`
                      : `Nivel ${nv.id}, ${nv.nombre}, ${nv.edad}. Tema: ${nv.tema}. Progreso ${hechos} de ${total} casos.`
                  }
                >
                  <span className={s.cardNivelHead}>
                    <span className={`${s.hudLabel} ${s.eti}`}>
                      Nivel {nv.id} · {nv.nombre}
                    </span>
                    {bloqueado ? (
                      <span className={s.chipPremium}>
                        <Lock size={11} aria-hidden /> Premium
                      </span>
                    ) : (
                      <span className={s.codigo}>
                        {String(nv.id).padStart(2, "0")} / 04
                      </span>
                    )}
                  </span>
                  <span className={s.cardNivelBody}>
                    <span className={s.avatarNivelWrap}>
                      <span className={s.avatarNivel}>
                        <Image
                          src={av.src}
                          alt={av.alt}
                          width={46}
                          height={46}
                          style={{ height: "auto" }}
                        />
                      </span>
                      {bloqueado && (
                        <span className={s.lockNivel} aria-hidden>
                          <Lock size={14} />
                        </span>
                      )}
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
                      {bloqueado
                        ? "Premium"
                        : nv.id === 1
                          ? "Gratis"
                          : nv.muestraLey
                            ? "Con fundamento legal"
                            : "Sin tecnicismos"}
                    </span>
                    <span className={`${s.chip} ${s.chipDilema}`}>
                      {nv.id === 1
                        ? "¿A quién pido ayuda?"
                        : "Mecanismo + institución"}
                    </span>
                    {nv.tieneDilema && (
                      <span className={`${s.chip} ${s.chipDilema}`}>
                        Incluye dilemas
                      </span>
                    )}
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

  // -------------------------------------------------------------------------
  // VISTA 3 · Cierre de nivel (sello de Themis)
  // -------------------------------------------------------------------------
  // Seguridad + narrowing: los bloqueados van por paywallIdx → aquí casos no es null.
  if (nivel.casos === null) return null;

  if (nivelTerminado) {
    return (
      <div className={s.scope} style={{ ["--acento" as string]: nivel.acento }}>
        <div className={s.wrap}>
          <div className={`${s.panel} ${s.marco} ${s.reveal} ${s.d1}`}>
            <Brackets />
            <div className={s.final}>
              <div className={s.finalAvatar}>
                <Image
                  src={THEMIS}
                  alt="Themis, la defensora, con su balanza de la justicia"
                  width={104}
                  height={104}
                  style={{ height: "auto" }}
                />
              </div>
              <span className={s.sello}>
                <Sparkles size={15} aria-hidden /> Sentencia de Themis · Nivel{" "}
                {nivel.id} completado
              </span>
              <h2>{nivel.tema}</h2>
              <p className={s.cierreTexto}>{nivel.cierreThemis}</p>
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
  // VISTA 2 · Caso en 3 actos (con doble decisión en el Acto 2)
  // -------------------------------------------------------------------------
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

          {/* ---------- ACTO 2 · Themis RETA ---------- */}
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

          {/* ---------- TOQUE 1 · ¿qué mecanismo? (solo N2-N4) ---------- */}
          {!caso!.soloInstitucion && (
            <div
              className={s.opciones}
              role="group"
              aria-label="Primer toque: ¿qué mecanismo o acción corresponde?"
            >
              {caso!.opciones.map((op, i) => {
                const esElegida = estado.mecanismoIdx === i;
                const esCorrecta = i === caso!.correcta;
                const yaElegido = estado.mecanismoIdx !== null;
                let clase = s.opcion;
                if (yaElegido && esCorrecta) clase = `${s.opcion} ${s.correcta}`;
                else if (yaElegido && esElegida && !esCorrecta)
                  clase = `${s.opcion} ${s.errada}`;
                if (tiembla === "mecanismo" && esElegida)
                  clase += ` ${s.tiembla}`;
                return (
                  <button
                    key={i}
                    className={clase}
                    onClick={() => elegirMecanismo(i)}
                    disabled={yaElegido}
                    aria-pressed={esElegida}
                  >
                    <span className={s.letra}>{LETRAS[i]}</span>
                    <span className={s.opcionTexto}>{op}</span>
                    {yaElegido && esCorrecta && (
                      <CheckCircle2
                        className={s.iconoEstado}
                        size={22}
                        aria-hidden
                      />
                    )}
                    {yaElegido && esElegida && !esCorrecta && (
                      <XCircle className={s.iconoEstado} size={22} aria-hidden />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* ---------- TOQUE 2 · ¿a qué institución? (N cartas, 2 a 4) ---------- */}
          {mostrarInstitucion && (
            <div className={s.titularBloque}>
              <p className={s.titularPregunta}>
                <Landmark size={18} aria-hidden />{" "}
                {caso!.soloInstitucion
                  ? "¿A quién pido ayuda?"
                  : "¿A qué institución acudo?"}
              </p>
              <p className={s.titularAyuda}>
                {caso!.soloInstitucion
                  ? "Elige a quién acudir para pedir ayuda."
                  : "Elige la institución correcta para esta ruta."}
              </p>
              <div
                className={s.titularCartas}
                role="group"
                aria-label={
                  caso!.soloInstitucion
                    ? "¿A quién pido ayuda?"
                    : "Segundo toque: ¿a qué institución acudo?"
                }
              >
                {caso!.institucionCartas.map((carta, i) => {
                  const esElegida = estado.institucionIdx === i;
                  const esCorrecta = i === caso!.institucionCorrecta;
                  const yaElegido = estado.institucionIdx !== null;
                  let clase = s.cartaTitular;
                  if (yaElegido && esCorrecta)
                    clase = `${s.cartaTitular} ${s.cartaOk}`;
                  else if (yaElegido && esElegida && !esCorrecta)
                    clase = `${s.cartaTitular} ${s.cartaMal}`;
                  if (tiembla === "institucion" && esElegida)
                    clase += ` ${s.tiembla}`;
                  return (
                    <button
                      key={i}
                      className={clase}
                      onClick={() => elegirInstitucion(i)}
                      disabled={yaElegido}
                      aria-pressed={esElegida}
                      aria-label={`${carta.titulo}. ${carta.subtitulo}`}
                    >
                      <span className={s.cartaIcono}>
                        <IconoInstitucion nombre={carta.icono} />
                      </span>
                      <span className={s.cartaTituloT}>{carta.titulo}</span>
                      <span className={s.cartaSub}>{carta.subtitulo}</span>
                      {yaElegido && esCorrecta && (
                        <CheckCircle2
                          className={s.cartaCheck}
                          size={20}
                          aria-hidden
                        />
                      )}
                      {yaElegido && esElegida && !esCorrecta && (
                        <XCircle
                          className={s.cartaCheck}
                          size={20}
                          aria-hidden
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------- ACTO 3 · Themis: balanza + veredicto + retro ---------- */}
          {resuelto && (
            <>
              <div className={s.veredicto}>
                <div className={s.balanzaCol}>
                  <span className={`${s.avatarRol} ${s.avatarPax}`}>
                    <Image
                      src={THEMIS}
                      alt="Themis con su balanza dicta el veredicto"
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

              {/* Explicación de Themis: la RUTA (por qué esa institución). Solo
                  en casos con toque de mecanismo + institución (N2-N4). En N1 se
                  omite del render. */}
              {!caso!.soloInstitucion && (
                <div className={s.titularExplica} aria-live="polite">
                  <Sparkles
                    size={20}
                    aria-hidden
                    style={{ color: "#e0b73e", flex: "0 0 auto", marginTop: 2 }}
                  />
                  <div>
                    <p className={s.titularExplicaTit}>
                      <Landmark size={14} aria-hidden /> Themis · la ruta
                    </p>
                    <p className={s.titularExplicaCuerpo}>
                      {caso!.institucionExplica}
                    </p>
                  </div>
                </div>
              )}

              {/* Sello narrativo (solo casos de Niñez con cierreNarrativo, y solo
                  cuando se acertó). */}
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
                    <dt>Mecanismo</dt>
                    <dd>{caso!.legal.mecanismo}</dd>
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
                      Sentencia de Themis <Sparkles size={18} aria-hidden />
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
