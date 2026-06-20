// Lógica de progreso de juegos/MOOCs. Solo servidor; la importan la API route,
// la página "Mi Perfil de Guardián" y el bloque de la sección. NO importar desde
// el cliente. Los datos viven en Postgres (Neon), tabla `progress`.
import { sql } from "@/lib/db";

export type RegistroProgreso = {
  userId: string;
  modulo: string;
  tipo: string; // "juego" | "mooc"
  nivel: number;
  intento: number;
  puntaje: number; // 0–100
  totalPreguntas: number;
  respuestasCorrectas: number;
  completado: boolean;
  fecha: string; // ISO
};

// Lee los registros de UN usuario (filtrado en la BD, no en memoria).
export async function leerProgresoUsuario(
  userId: string,
): Promise<RegistroProgreso[]> {
  return (await sql`
    select user_id as "userId", modulo, tipo, nivel, intento, puntaje,
           total_preguntas      as "totalPreguntas",
           respuestas_correctas as "respuestasCorrectas",
           completado,
           to_char(fecha at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as fecha
    from progress
    where user_id = ${userId}
  `) as RegistroProgreso[];
}

// Inserta un intento nuevo; el número de intento se calcula ATÓMICAMENTE en la
// BD (max(intento)+1 para ese usuario+módulo+nivel). El índice único
// (user_id, modulo, nivel, intento) lo protege contra carreras.
export async function insertarProgreso(r: {
  userId: string;
  modulo: string;
  tipo: string;
  nivel: number;
  puntaje: number;
  totalPreguntas: number;
  respuestasCorrectas: number;
  completado: boolean;
}): Promise<RegistroProgreso> {
  const filas = await sql`
    insert into progress
      (user_id, modulo, tipo, nivel, intento, puntaje, total_preguntas, respuestas_correctas, completado)
    select ${r.userId}, ${r.modulo}, ${r.tipo}, ${r.nivel},
           coalesce(max(intento), 0) + 1,
           ${r.puntaje}, ${r.totalPreguntas}, ${r.respuestasCorrectas}, ${r.completado}
    from progress
    where user_id = ${r.userId} and modulo = ${r.modulo} and nivel = ${r.nivel}
    returning user_id as "userId", modulo, tipo, nivel, intento, puntaje,
              total_preguntas      as "totalPreguntas",
              respuestas_correctas as "respuestasCorrectas",
              completado,
              to_char(fecha at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as fecha
  `;
  return filas[0] as RegistroProgreso;
}

// ─── Catálogo real de módulos (10) ──────────────────────────────────────────
// `tipo`: mooc (HTML) o juego (React). `activo`: si ya está construido y cuenta
// para el total. Los 2 juegos pendientes quedan listos pero no cuentan aún.
// `icono`: nombre del ícono lucide-react (el cliente lo resuelve a componente).
export type TipoModulo = "mooc" | "juego";

export type Modulo = {
  slug: string;
  nombre: string;
  tipo: TipoModulo;
  activo: boolean;
  icono: string;
};

export const NIVELES_POR_MODULO = 4;
export const PUNTAJE_MINIMO_CERTIFICADO = 70;

export const MODULOS: Modulo[] = [
  // MOOCs (HTML)
  { slug: "ambiental_mooc", nombre: "Derechos Ambientales", tipo: "mooc", activo: true, icono: "Leaf" },
  { slug: "ciberseguridad_mooc", nombre: "Ciberseguridad y Derechos Digitales", tipo: "mooc", activo: true, icono: "Monitor" },
  { slug: "genero_laboral_mooc", nombre: "Derechos de Género y Laborales", tipo: "mooc", activo: true, icono: "Scale" },
  { slug: "mecanismos_mooc", nombre: "Mecanismos de Protección", tipo: "mooc", activo: true, icono: "Shield" },
  { slug: "nna_mooc", nombre: "Derechos de Niños, Niñas y Adolescentes", tipo: "mooc", activo: true, icono: "Baby" },
  // Juegos React
  { slug: "ciberseguridad", nombre: "El Juicio de Themis", tipo: "juego", activo: true, icono: "Monitor" },
  { slug: "nna", nombre: "Guardianes NNA", tipo: "juego", activo: true, icono: "Baby" },
  { slug: "genero_laboral", nombre: "Igualdad en juego", tipo: "juego", activo: true, icono: "Scale" },
  { slug: "ambiental_juego", nombre: "Defensores del Agua", tipo: "juego", activo: true, icono: "Leaf" },
  { slug: "mecanismos_juego", nombre: "Ruta de la Justicia", tipo: "juego", activo: true, icono: "Shield" },
];

export const MODULOS_ACTIVOS = MODULOS.filter((m) => m.activo);
// Niveles activos disponibles en toda la plataforma (10 módulos activos × 4).
export const NIVELES_ACTIVOS = MODULOS_ACTIVOS.length * NIVELES_POR_MODULO; // 40

export function nombreModulo(slug: string): string {
  return MODULOS.find((m) => m.slug === slug)?.nombre ?? slug;
}

// ─── Tipos del resumen (datos serializables para el cliente) ────────────────
export type InsigniaNivel = {
  id: string; // `${slug}-nivel-${n}`
  nombre: string; // `${nombreModulo} — Nivel ${n}`
  nivel: number;
  obtenida: boolean;
  requisito: string; // tooltip cuando está pendiente
};

export type GrupoInsignias = {
  slug: string;
  moduloNombre: string;
  tipo: TipoModulo;
  icono: string;
  activo: boolean;
  niveles: InsigniaNivel[];
};

export type InsigniaEspecial = {
  id: string;
  nombre: string;
  icono: string;
  obtenida: boolean;
  requisito: string;
};

export type FilaHistorial = {
  modulo: string;
  moduloNombre: string;
  nivel: number;
  puntaje: number;
  intento: number;
  fecha: string;
};

export type ResumenPerfil = {
  nivelesActivos: number; // 40
  nivelesCompletados: number;
  porcentaje: number;
  insigniasObtenidas: number; // niveles + especiales obtenidas
  gruposInsignias: GrupoInsignias[];
  insigniasEspeciales: InsigniaEspecial[];
  historial: FilaHistorial[];
  certificadoHabilitado: boolean;
};

// ─── Cálculo del resumen ─────────────────────────────────────────────────────
export function calcularResumen(registros: RegistroProgreso[]): ResumenPerfil {
  // ¿Existe ≥1 registro completado de este módulo+nivel? (cualquier intento)
  const nivelCompletado = (slug: string, n: number) =>
    registros.some((r) => r.modulo === slug && r.nivel === n && r.completado);

  // ¿Existe un PRIMER intento (intento 1) con puntaje ≥70 en ese módulo+nivel?
  const nivelPrimerIntentoOk = (slug: string, n: number) =>
    registros.some(
      (r) =>
        r.modulo === slug &&
        r.nivel === n &&
        r.intento === 1 &&
        r.puntaje >= PUNTAJE_MINIMO_CERTIFICADO &&
        r.completado,
    );

  const niveles = [1, 2, 3, 4];

  // Niveles activos completados (sobre 40).
  let nivelesCompletados = 0;
  for (const m of MODULOS_ACTIVOS) {
    for (const n of niveles) if (nivelCompletado(m.slug, n)) nivelesCompletados++;
  }
  const porcentaje = Math.round((100 * nivelesCompletados) / NIVELES_ACTIVOS);

  // CERTIFICADO ÚNICO: los 40 niveles activos completados en PRIMER intento
  // con puntaje ≥70 cada uno.
  const certificadoHabilitado = MODULOS_ACTIVOS.every((m) =>
    niveles.every((n) => nivelPrimerIntentoOk(m.slug, n)),
  );

  // Insignias por nivel (40 = 10 módulos × 4), agrupadas por módulo.
  const gruposInsignias: GrupoInsignias[] = MODULOS.map((m) => ({
    slug: m.slug,
    moduloNombre: m.nombre,
    tipo: m.tipo,
    icono: m.icono,
    activo: m.activo,
    niveles: niveles.map((n) => ({
      id: `${m.slug}-nivel-${n}`,
      nombre: `${m.nombre} — Nivel ${n}`,
      nivel: n,
      obtenida: nivelCompletado(m.slug, n),
      requisito: `Completa ${m.nombre} Nivel ${n} para desbloquear`,
    })),
  }));

  // Helpers para insignias especiales.
  const moduloCompleto = (slug: string) =>
    niveles.every((n) => nivelCompletado(slug, n));
  const moocsCompletos = MODULOS.filter((m) => m.tipo === "mooc").every((m) =>
    moduloCompleto(m.slug),
  );
  const juegosActivos = MODULOS.filter((m) => m.tipo === "juego" && m.activo);
  const juegosCompletos = juegosActivos.every((m) => moduloCompleto(m.slug));
  const eliteCompleto = MODULOS_ACTIVOS.every((m) => moduloCompleto(m.slug));

  const insigniasEspeciales: InsigniaEspecial[] = [
    {
      id: "guardian-certificado",
      nombre: "Guardián Certificado",
      icono: "Award",
      obtenida: certificadoHabilitado,
      requisito:
        "Completa los 40 niveles con ≥70% en tu primer intento para desbloquear",
    },
    {
      id: "guardian-moocs",
      nombre: "Guardián de MOOCs",
      icono: "BookOpen",
      obtenida: moocsCompletos,
      requisito: "Completa todos los niveles de los 5 MOOCs para desbloquear",
    },
    {
      id: "guardian-juegos",
      nombre: "Guardián de Juegos",
      icono: "Gamepad2",
      obtenida: juegosCompletos,
      requisito:
        "Completa todos los niveles de los 5 juegos disponibles para desbloquear",
    },
    {
      id: "guardian-elite",
      nombre: "Guardián Elite",
      icono: "Star",
      obtenida: eliteCompleto,
      requisito:
        "Completa todos los niveles de todos los módulos disponibles para desbloquear",
    },
  ];

  const insigniasObtenidas =
    gruposInsignias.reduce(
      (acc, g) => acc + g.niveles.filter((x) => x.obtenida).length,
      0,
    ) + insigniasEspeciales.filter((x) => x.obtenida).length;

  const historial: FilaHistorial[] = [...registros]
    .sort((a, b) => (a.fecha < b.fecha ? 1 : -1))
    .map((r) => ({
      modulo: r.modulo,
      moduloNombre: nombreModulo(r.modulo),
      nivel: r.nivel,
      puntaje: r.puntaje,
      intento: r.intento,
      fecha: r.fecha,
    }));

  return {
    nivelesActivos: NIVELES_ACTIVOS,
    nivelesCompletados,
    porcentaje,
    insigniasObtenidas,
    gruposInsignias,
    insigniasEspeciales,
    historial,
    certificadoHabilitado,
  };
}
