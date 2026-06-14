"use client";

// =============================================================================
// Módulos MOOC — sección integrada en la página de "Derechos en Línea".
// Muestra los 5 módulos y sus 4 niveles directamente (sin paso extra a /moocs).
// Estética tech/HUD coherente con la Sala de Juicios.
//
// La restricción Premium REAL se aplica en el visor del curso
// (/moocs/[modulo]/[nivel]): pide inicio de sesión y muestra el paywall en los
// niveles 2-4. Aquí solo se refleja visualmente el estado de acceso.
// Los enlaces de nivel apuntan a esa misma ruta (no se rompe nada).
// =============================================================================

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { Lock, GraduationCap, Crown, ArrowRight } from "lucide-react";
import { useRole } from "../../hooks/useRole";
import s from "./modulosMooc.module.css";

type Nivel = {
  numero: number;
  etiqueta: string;
  audiencia: string;
  libre: boolean;
};

type Modulo = {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  niveles: Nivel[];
};

const niveles: Nivel[] = [
  { numero: 1, etiqueta: "Nivel 1", audiencia: "Niñas/os 6–11 años", libre: true },
  { numero: 2, etiqueta: "Nivel 2", audiencia: "Jóvenes 12–17 años", libre: false },
  { numero: 3, etiqueta: "Nivel 3", audiencia: "Adultos", libre: false },
  { numero: 4, etiqueta: "Nivel 4", audiencia: "Avanzado", libre: false },
];

const modulos: Modulo[] = [
  {
    id: "ambiental",
    nombre: "Derechos Ambientales",
    descripcion:
      "Conoce los derechos de la naturaleza y cómo proteger el medio ambiente desde el marco jurídico ecuatoriano.",
    icono: "🌿",
    niveles,
  },
  {
    id: "ciberseguridad",
    nombre: "Ciberseguridad y Derechos Digitales",
    descripcion:
      "Aprende sobre tus derechos en el entorno digital, privacidad en línea y cómo protegerte de amenazas cibernéticas.",
    icono: "🔐",
    niveles,
  },
  {
    id: "genero-laboral",
    nombre: "Derechos de Género y Laborales",
    descripcion:
      "Herramientas para la defensa de derechos en el trabajo, igualdad de género y no discriminación.",
    icono: "⚖️",
    niveles,
  },
  {
    id: "mecanismos",
    nombre: "Mecanismos de Protección",
    descripcion:
      "Descubre las acciones constitucionales y recursos legales disponibles para defender tus derechos fundamentales.",
    icono: "🛡️",
    niveles,
  },
  {
    id: "nna",
    nombre: "Derechos de Niños, Niñas y Adolescentes",
    descripcion:
      "Marco legal especial y mecanismos de protección para niños, niñas y adolescentes en Ecuador.",
    icono: "👶",
    niveles,
  },
];

const DELAYS = [s.d1, s.d2, s.d3, s.d4, s.d5, s.d6];

export default function ModulosMooc() {
  const { isLoaded } = useUser();
  const role = useRole();
  // Premium solo se da por cierto cuando Clerk terminó de cargar (evita parpadeo).
  const isPremium = isLoaded && (role === "premium" || role === "admin");

  return (
    <section className={s.seccion} aria-labelledby="modulos-mooc-titulo">
      <div className={s.wrap}>
        <div className={`${s.head} ${s.reveal} ${s.d1}`}>
          <span className={s.eti}>
            <GraduationCap size={15} aria-hidden /> Módulos MOOC
          </span>
          <h2 id="modulos-mooc-titulo">
            Cursos para <b>cada edad</b>
          </h2>
          <p>
            Cinco rutas temáticas, cada una con cuatro niveles que crecen contigo:
            de la niñez al dominio avanzado del derecho ecuatoriano.
          </p>
        </div>

        {/* Leyenda de acceso */}
        <div className={`${s.leyenda} ${s.reveal} ${s.d2}`}>
          <span className={`${s.badge} ${s.badgeLibre}`}>
            <GraduationCap size={13} aria-hidden /> Nivel 1 — Libre para todos
          </span>
          <span className={`${s.badge} ${s.badgePremium}`}>
            {isPremium ? (
              <>
                <Crown size={13} aria-hidden /> Premium activo — Acceso completo
              </>
            ) : (
              <>
                <Lock size={13} aria-hidden /> Niveles 2, 3 y 4 — Premium
              </>
            )}
          </span>
        </div>

        {/* Lista de módulos */}
        <div className={s.lista}>
          {modulos.map((modulo, i) => {
            const delay = DELAYS[Math.min(i + 1, DELAYS.length - 1)];
            return (
              <div key={modulo.id} className={`${s.modulo} ${s.reveal} ${delay}`}>
                <div className={s.modHead}>
                  <span className={s.modIndex}>{i + 1}</span>
                  <span className={s.modIcono} aria-hidden>
                    {modulo.icono}
                  </span>
                  <div>
                    <h3 className={s.modNombre}>{modulo.nombre}</h3>
                    <p className={s.modDesc}>{modulo.descripcion}</p>
                  </div>
                </div>

                <div className={s.niveles}>
                  {modulo.niveles.map((nivel) => {
                    const accesible = nivel.libre || isPremium;
                    return (
                      <Link
                        key={nivel.numero}
                        href={`/proyectos/derechos-en-linea/moocs/${modulo.id}/${nivel.numero}`}
                        className={`${s.nivel} ${accesible ? s.nivelLibre : s.nivelLock}`}
                        aria-label={
                          accesible
                            ? `${modulo.nombre}, ${nivel.etiqueta}, ${nivel.audiencia}. Acceder.`
                            : `${modulo.nombre}, ${nivel.etiqueta}, ${nivel.audiencia}. Contenido Premium.`
                        }
                      >
                        {!accesible && <span className={s.miniPremium}>Premium</span>}
                        <span className={s.nivelNum}>
                          {!accesible && (
                            <Lock className={s.candado} size={13} aria-hidden />
                          )}
                          {nivel.etiqueta}
                        </span>
                        <span className={s.nivelAud}>{nivel.audiencia}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pie: CTA Premium solo si aún no es premium */}
        {!isPremium && (
          <div className={`${s.pie} ${s.reveal} ${s.d6}`}>
            <Link href="/pago" className={s.piePremium}>
              <Crown size={18} aria-hidden /> Desbloquear todos los niveles
              <ArrowRight size={16} aria-hidden />
            </Link>
            <p className={s.pieNota}>
              El Nivel 1 de cada módulo es gratuito. Activa Premium para los
              niveles 2, 3 y 4.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
