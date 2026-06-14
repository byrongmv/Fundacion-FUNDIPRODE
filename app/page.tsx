import Link from "next/link";
import Image from "next/image";
import s from "./home.module.css";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const proyectos = [
  {
    nombre: "Derechos en Línea (MOOCs)",
    imagen: `${IMG}/Logo%20proyecto%20derechos%20en%20linea.jpeg`,
    descripcion: "Cursos online interactivos sobre derechos ciudadanos.",
    href: "/proyectos/derechos-en-linea",
    proximo: false,
  },
  {
    nombre: "Escuela Itinerante",
    imagen: `${IMG}/Logo%20Proyecto%20Escuela%20Itinerante%20de%20Derechos.jpeg`,
    descripcion: "Formación jurídica presencial en comunidades rurales.",
    href: "/proyectos/escuela-itinerante",
    proximo: false,
  },
  {
    nombre: "Mueve y Emprende 360°",
    imagen: `${IMG}/Logo%20Proyecto%20Mueve.jpeg`,
    descripcion: "Emprendimiento, derechos laborales y cultura de paz.",
    href: "/proyectos/mueve-emprende",
    proximo: false,
  },
  {
    nombre: "Yanapay Digital",
    imagen: `${IMG}/Logo%20Proyecto%20Yanapay%20Digital.jpeg`,
    descripcion: "Apoyo digital y acceso a justicia para comunidades vulnerables.",
    href: "/proyectos/yanapay-digital",
    proximo: false,
  },
  {
    nombre: "Centro de Mediación",
    imagen: `${IMG}/Logo%20Proyecto%20Centro%20de%20Mediacion%20FUNDIPRODE.jpeg`,
    descripcion: "Resolución alternativa de conflictos con enfoque comunitario.",
    href: "/proyectos/centro-mediacion",
    proximo: true,
  },
  {
    nombre: "Guardianes",
    imagen: `${IMG}/Logo%20Proyecto%20Guardianes.jpeg`,
    descripcion: "Red de defensa de derechos en zonas rurales y periurbanas.",
    href: "/proyectos/guardianes",
    proximo: true,
  },
];

export default function HomePage() {
  return (
    <div className={s.home}>
      {/* ===================================================
          HERO (diseño tech/HUD)
      =================================================== */}
      <section className={s.hero}>
        <div className={s.heroInner}>
          <h1 className={s.heroTitulo}>FUNDIPRODE</h1>

          <div className={s.heroLogo}>
            <Image
              src="/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png"
              alt="Logo FUNDIPRODE"
              width={120}
              height={120}
              priority
            />
          </div>

          <p className={s.heroEti}>Fundación de Difusión y Promulgación de Derechos</p>

          <h2 className={s.heroSub}>
            Aprende tus Derechos.&nbsp;Online.&nbsp;Interactivo.
          </h2>

          <p className={s.heroDesc}>
            Sabes que tienes derechos, pero ¿sabes cómo aplicarlos? Esta brecha
            frena la consolidación de una verdadera cultura de respeto.
          </p>

          <div className={s.heroBotones}>
            <Link href="/sign-in" className={s.btnPrimario}>
              Acceso Gratuito
            </Link>
            <Link href="/pago" className={s.btnOro}>
              Acceso Premium ★
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================
          PLATAFORMA (diseño tech/HUD)
      =================================================== */}
      <section className={s.seccion}>
        <div className={s.contenedor}>
          <div className={s.head}>
            <h2>
              Innovación para el <b>Aprendizaje</b>
            </h2>
            <p>
              La plataforma <span className={s.resalte}>Derechos en Línea</span>{" "}
              combina tecnología, pedagogía y gamificación para hacer accesible el
              aprendizaje jurídico.
            </p>
          </div>

          <div className={s.tresCol}>
            <div className={`${s.panel} ${s.featureCard}`}>
              <div className={s.featureIcono}>🎮</div>
              <h3>Interactividad y Gamificación</h3>
              <p>
                Ejercicios prácticos, retos y recompensas que hacen el estudio
                del derecho dinámico y entretenido.
              </p>
            </div>
            <div className={`${s.panel} ${s.featureCard}`}>
              <div className={s.featureIcono}>🌐</div>
              <h3>Accesibilidad Total</h3>
              <p>
                Desde cualquier dispositivo, en cualquier lugar. Pensado para
                personas con y sin experiencia previa en tecnología.
              </p>
            </div>
            <div className={`${s.panel} ${s.featureCard}`}>
              <div className={s.featureIcono}>📈</div>
              <h3>Enfoque Progresivo</h3>
              <p>
                Módulos de menor a mayor complejidad. Avanza a tu propio ritmo
                con contenido estructurado y graduado.
              </p>
            </div>
          </div>

          <h3 className={s.subHead}>Tus Guías de Aprendizaje</h3>
          <div className={s.tresCol} style={{ marginBottom: 0 }}>
            <div className={`${s.panel} ${s.guiaCard}`}>
              <div className={s.guiaImg}>
                <Image
                  src={`${IMG}/Pax.png`}
                  alt="Pax — el ave de la justicia"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h4>Pax</h4>
              <p>
                El ave de la justicia. Tu compañero en el viaje hacia el
                conocimiento de los derechos. Pax te guía con sabiduría y
                valentía por cada módulo.
              </p>
            </div>
            <div className={`${s.panel} ${s.guiaCard}`}>
              <div className={s.guiaImg}>
                <Image
                  src={`${IMG}/Themis.png`}
                  alt="Themis — diosa de la ley"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h4>Themis</h4>
              <p>
                La diosa de la ley y la justicia. Themis te enseña los principios
                fundamentales del derecho con rigor, claridad y vocación
                pedagógica.
              </p>
            </div>
            <div className={`${s.panel} ${s.guiaCard}`}>
              <div className={s.guiaImg}>
                <Image
                  src={`${IMG}/Thot.png`}
                  alt="Thot — dios del conocimiento"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h4>Thot</h4>
              <p>
                El dios del conocimiento y la escritura. Thot transforma
                conceptos complejos en aprendizaje claro, práctico y memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          PROYECTOS (diseño tech/HUD)
      =================================================== */}
      <section id="proyectos" className={s.proyectos}>
        <div className={s.wrap}>
          <div className={`${s.head} ${s.reveal} ${s.d1}`}>
            <h2>
              Nuestros <b>Proyectos</b>
            </h2>
            <p>
              Seis iniciativas diseñadas para transformar la educación en
              derechos en el Ecuador.
            </p>
          </div>

          <div className={s.grid}>
            {proyectos.map((p, i) => {
              const delay = [s.d1, s.d2, s.d3, s.d4, s.d5, s.d6][i] ?? s.d6;
              return (
                <Link
                  key={p.nombre}
                  href={p.href}
                  className={`${s.card} ${s.reveal} ${delay}`}
                  aria-label={`Ver proyecto ${p.nombre}`}
                >
                  {p.proximo && (
                    <span className={s.proximoFila}>
                      <span className={s.badgeProximo}>Próximamente</span>
                    </span>
                  )}
                  <span className={s.logoBox}>
                    <Image
                      src={p.imagen}
                      alt={p.nombre}
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  </span>
                  <h3 className={s.nombre}>{p.nombre}</h3>
                  <p className={s.desc}>{p.descripcion}</p>
                  <span className={s.ver}>
                    Ver proyecto <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================
          QUIÉNES SOMOS (diseño tech/HUD)
      =================================================== */}
      <section id="quienes-somos" className={`${s.seccion} ${s.seccionAlt}`}>
        <div className={s.contenedor} style={{ maxWidth: "56rem" }}>
          <div className={s.head}>
            <h2>
              Quiénes <b>Somos</b>
            </h2>
          </div>

          <blockquote className={`${s.panel} ${s.cita}`}>
            <p>
              &ldquo;Nacimos de un sueño compartido el{" "}
              <strong>26 de mayo de 2024</strong> en la ciudad de Cuenca.
              FUNDIPRODE fue creada por un grupo de jóvenes abogados que decidimos
              que ya no bastaba con mirar; era momento de actuar frente a la
              desigualdad y el profundo desconocimiento en los rincones rurales y
              urbanos de nuestro país.&rdquo;
            </p>
          </blockquote>

          <div className={`${s.panel} ${s.presidente}`}>
            <div className={s.presidenteAvatar}>BM</div>
            <div>
              <h3>Mgtr. Byron Molina Vera</h3>
              <p className={s.presidenteCargo}>Presidente — FUNDIPRODE</p>
              <div className={s.presidenteContacto}>
                <a href="mailto:byrongmv@gmail.com">✉️ byrongmv@gmail.com</a>
                <span>📞 099 515 8295</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          FOOTER (diseño tech/HUD)
      =================================================== */}
      <footer className={s.footer}>
        <div className={s.footerInner}>
          <div className={s.footerTop}>
            <Link href="/" className={s.footerLogo}>
              <Image
                src={`${IMG}/Logo%20Fundiprode.jpeg`}
                alt="FUNDIPRODE"
                width={160}
                height={48}
                style={{ height: "44px", width: "auto" }}
              />
            </Link>

            <nav className={s.footerNav}>
              <Link href="/">Inicio</Link>
              <Link href="/#proyectos">Proyectos</Link>
              <Link href="/contacto">Contacto</Link>
            </nav>
          </div>

          <div className={s.footerCopy}>
            © 2025 FUNDIPRODE. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
