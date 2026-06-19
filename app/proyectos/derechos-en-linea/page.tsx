import Link from "next/link";
import Image from "next/image";
import { auth } from "@clerk/nextjs/server";
import { leerTodoProgreso, calcularResumen } from "@/lib/progreso";
import ModulosMooc from "./ModulosMooc";
import SalaJuegos from "./SalaJuegos";
import BloqueProgresoSeccion from "./BloqueProgresoSeccion";
import VideoProyecto from "@/app/components/VideoProyecto";
import ImpactoProposito from "@/app/components/ImpactoProposito";
import s from "./derechosEnLinea.module.css";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

export default async function DerechosEnLineaPage() {
  const { userId } = await auth();

  // Resumen de progreso para el bloque de la sección (solo si hay sesión).
  let resumen = null;
  if (userId) {
    const todo = await leerTodoProgreso();
    resumen = calcularResumen(todo.filter((r) => r.userId === userId));
  }

  return (
    <div className={s.pagina}>

      {/* ===== HERO / cabecera ===== */}
      <section className={s.hero}>
        <div className={s.wrap}>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/#proyectos" className={s.volver}>
              <span aria-hidden="true">←</span> Todos los proyectos
            </Link>
            {/* "Mis Logros": solo para usuarios autenticados */}
            {userId && (
              <Link
                href="/proyectos/derechos-en-linea/mi-perfil"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C99A3A] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110"
              >
                🏆 Mis Logros
              </Link>
            )}
          </div>
          <div className={`${s.panel} ${s.heroCard} ${s.reveal} ${s.d1}`}>
            <div className={s.logoBox}>
              <Image
                src={`${IMG}/Logo%20proyecto%20derechos%20en%20linea.jpeg`}
                alt="Derechos en Línea"
                fill
                sizes="112px"
                className="object-contain p-2"
                priority
              />
            </div>
            <div>
              <p className={s.eti}>Proyecto</p>
              <h1 className={s.heroTitulo}>
                Derechos en <span>Línea</span>
              </h1>
              <p className={s.heroLema}>Conoce tus derechos, exígelos con confianza.</p>
              <p className={s.heroDesc}>
                Una plataforma MOOC gratuita e interactiva que convierte el aprendizaje
                del derecho ecuatoriano en una experiencia accesible, dinámica y
                transformadora para toda la ciudadanía.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO DEL PROYECTO ===== */}
      <VideoProyecto
        proyecto="Derechos en Línea"
        videoUrl="https://www.youtube.com/embed/3uz1VDaGzXg"
      />

      {/* ===== PROGRESO DEL USUARIO (al inicio de la sección; solo autenticados) ===== */}
      {resumen && (
        <>
          {/* Thot da la bienvenida al usuario autenticado */}
          <div className="flex items-center justify-center gap-3 px-4 pt-12">
            <Image
              src={`${IMG}/Thot.png`}
              alt="Thot"
              width={96}
              height={96}
              className="h-20 w-auto avatar-float sm:h-24"
            />
            <p className="font-[family-name:var(--font-title)] text-lg sm:text-xl font-bold text-gray-900">
              ¡Hola! Continúa tu aventura
            </p>
          </div>
          <BloqueProgresoSeccion
            porcentaje={resumen.porcentaje}
            nivelesCompletados={resumen.nivelesCompletados}
            nivelesActivos={resumen.nivelesActivos}
            insigniasObtenidas={resumen.insigniasObtenidas}
          />
        </>
      )}

      {/* ===== REDES SOCIALES ===== */}
      <section className={s.redes}>
        <div className={s.redesInner}>
          <span className={s.redesTitulo}>Síguenos:</span>
          <a
            href="https://www.instagram.com/fundiprode"
            target="_blank"
            rel="noopener noreferrer"
            className={s.red}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Instagram
          </a>
          <a
            href="https://www.facebook.com/share/1B6DrMG4Tg/"
            target="_blank"
            rel="noopener noreferrer"
            className={s.red}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Facebook
          </a>
          <a
            href="https://www.tiktok.com/@fundacion.fundiprode"
            target="_blank"
            rel="noopener noreferrer"
            className={s.red}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
            TikTok
          </a>
        </div>
      </section>

      {/* ===== MÓDULOS MOOC (cursos integrados) ===== */}
      <ModulosMooc />

      {/* ===== SALA DE JUICIOS (juegos interactivos) ===== */}
      <SalaJuegos />

      {/* ===== CTA "¿Listo para comenzar?" ===== */}
      <section className={s.cta}>
        <div className={s.wrap}>
          <div className={`${s.panel} ${s.ctaCard}`}>
            <h2>¿Listo para comenzar?</h2>
            <p>
              Accede a los 5 módulos disponibles de forma totalmente gratuita.
              Aprende, practica y certifica tu conocimiento.
            </p>
            <div className={s.ctaBotones}>
              <Link href="/agenda?proyecto=derechos-en-linea" className={s.btnPrimario}>
                📅 Agendar Consulta
              </Link>
              <Link href="/sign-in" className={s.btnGhost}>
                Crear cuenta gratuita
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className={s.contacto}>
        <div className={s.contactoInner}>
          <p className={s.contactoTexto}>¿Tienes preguntas sobre el programa?</p>
          <a href="mailto:fundiprode@outlook.com" className={s.btnContacto}>
            ✉️ Escríbenos
          </a>
        </div>
      </section>

      {/* ===== IMPACTO Y PROPÓSITO ===== */}
      <ImpactoProposito
        proyecto="Derechos en Línea"
        icono="Gamepad2"
        acento="dorado"
        tema="hud"
        beneficia="Niñas, niños, adolescentes y personas adultas del Ecuador que quieren conocer y ejercer sus derechos, especialmente quienes tienen menos acceso a formación jurídica formal."
        impacta="Convierte el aprendizaje de los derechos en una experiencia digital, interactiva y accesible con juegos, MOOCs y los guías Thot, Themis y Pax, gratuita en su primer nivel, cerrando la brecha entre tener un derecho y saber ejercerlo."
        contexto={{
          texto:
            "La mayoría de las personas sabe que tiene derechos, pero desconoce cómo se aplican en su vida diaria, laboral o social. Esa brecha de conocimiento impide construir una verdadera cultura de respeto y corresponsabilidad.",
        }}
        odsPrincipales={[
          "ODS 4 · Educación de Calidad",
          "ODS 16 · Paz, Justicia e Instituciones Sólidas",
          "ODS 10 · Reducción de las Desigualdades",
        ]}
        odsTransversales={["ODS 5 · Igualdad de Género", "ODS 17 · Alianzas"]}
        cta="Empieza gratis y descubre tus derechos jugando"
        ctaHref="/sign-up"
      />

      {/* ===== Pie informativo legal ===== */}
      <div className={s.pie}>
        <p>El contenido de esta página es informativo y no constituye asesoría legal.</p>
      </div>
    </div>
  );
}
